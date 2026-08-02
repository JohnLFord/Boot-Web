import os
import secrets
import base64
import json
from urllib import error as url_error
from urllib import parse as url_parse
from urllib import request as url_request
from urllib.parse import urlencode

from dotenv import load_dotenv
from fastapi import APIRouter, HTTPException
from fastapi.responses import RedirectResponse
from pydantic import BaseModel

from database import (
    get_latest_x_access_token,
    get_latest_x_oauth_metadata,
    init_db,
    save_x_oauth_token,
)
from state_store import issue_state, validate_and_consume_state

load_dotenv()

router = APIRouter()
init_db()


class XCallbackPayload(BaseModel):
    code: str
    state: str
    code_verifier: str


class XPostPayload(BaseModel):
    text: str


@router.get("/status")
def x_status():
    metadata = get_latest_x_oauth_metadata()
    if metadata is None:
        return {
            "connected": False,
            "message": "No X token record found yet.",
        }

    return {
        "connected": True,
        "token": metadata,
    }


@router.post("/post")
def x_post(payload: XPostPayload):
    message_text = payload.text.strip()
    if not message_text:
        raise HTTPException(status_code=400, detail="Message text is required.")

    access_token = get_latest_x_access_token()
    if not access_token:
        raise HTTPException(
            status_code=400,
            detail="X is not connected yet. Connect X before posting.",
        )

    tweet_request = url_request.Request(
        url="https://api.twitter.com/2/tweets",
        data=json.dumps({"text": message_text}).encode("utf-8"),
        headers={
            "Authorization": f"Bearer {access_token}",
            "Content-Type": "application/json",
        },
        method="POST",
    )

    try:
        with url_request.urlopen(tweet_request, timeout=15) as response:
            result = json.loads(response.read().decode("utf-8"))
    except url_error.HTTPError as exc:
        body = exc.read().decode("utf-8", errors="replace")
        provider_message = "X post failed. Please reconnect X and try again."

        try:
            error_payload = json.loads(body)
            title = error_payload.get("title") or ""
            if "Unauthorized" in title:
                provider_message = "X token is unauthorized or expired. Reconnect X and try again."
        except json.JSONDecodeError:
            pass

        raise HTTPException(status_code=exc.code, detail=provider_message) from exc
    except url_error.URLError as exc:
        raise HTTPException(
            status_code=502,
            detail=f"X post request failed: {exc.reason}",
        ) from exc

    tweet_data = result.get("data", {})
    return {
        "posted": True,
        "platform": "x",
        "tweet_id": tweet_data.get("id"),
        "text": tweet_data.get("text"),
    }


@router.get("/login")
def x_login(state: str | None = None, code_challenge: str | None = None):
    client_id = os.getenv("X_CLIENT_ID")
    redirect_uri = os.getenv("X_REDIRECT_URI")
    scopes = os.getenv("X_SCOPES", "tweet.read tweet.write users.read offline.access")

    if not client_id or not redirect_uri:
        raise HTTPException(
            status_code=500,
            detail="Missing X OAuth config. Set X_CLIENT_ID and X_REDIRECT_URI in backend/.env.",
        )

    # Generate temporary fallback values so the login redirect works before
    # frontend PKCE/state wiring is completed in the next phase.
    oauth_state = issue_state(state)
    pkce_challenge = code_challenge or secrets.token_urlsafe(48)

    params = {
        "response_type": "code",
        "client_id": client_id,
        "redirect_uri": redirect_uri,
        "scope": scopes,
        "state": oauth_state,
        "code_challenge": pkce_challenge,
        "code_challenge_method": "S256",
    }

    auth_url = f"https://twitter.com/i/oauth2/authorize?{urlencode(params)}"
    return RedirectResponse(auth_url)


@router.post("/callback")
def x_callback(payload: XCallbackPayload):
    if not validate_and_consume_state(payload.state):
        raise HTTPException(
            status_code=400,
            detail="Invalid or expired OAuth state. Please reconnect X and try again.",
        )

    client_id = os.getenv("X_CLIENT_ID")
    client_secret = os.getenv("X_CLIENT_SECRET")
    redirect_uri = os.getenv("X_REDIRECT_URI")

    if not client_id or not client_secret or not redirect_uri:
        raise HTTPException(
            status_code=500,
            detail="Missing X OAuth config. Set X_CLIENT_ID, X_CLIENT_SECRET, and X_REDIRECT_URI in backend/.env.",
        )

    token_payload = {
        "grant_type": "authorization_code",
        "code": payload.code,
        "redirect_uri": redirect_uri,
        "code_verifier": payload.code_verifier,
    }

    encoded_payload = url_parse.urlencode(token_payload).encode("utf-8")
    basic_auth = base64.b64encode(f"{client_id}:{client_secret}".encode("utf-8")).decode("utf-8")

    token_request = url_request.Request(
        url="https://api.twitter.com/2/oauth2/token",
        data=encoded_payload,
        headers={
            "Authorization": f"Basic {basic_auth}",
            "Content-Type": "application/x-www-form-urlencoded",
        },
        method="POST",
    )

    try:
        with url_request.urlopen(token_request, timeout=15) as response:
            token_result = json.loads(response.read().decode("utf-8"))
    except url_error.HTTPError as exc:
        body = exc.read().decode("utf-8", errors="replace")
        provider_message = "Token exchange failed with X. Check client credentials, callback URL, and one-time code."
        try:
            error_payload = json.loads(body)
            error_code = error_payload.get("error")
            if error_code == "invalid_client":
                provider_message = "X client credentials are invalid. Check X_CLIENT_ID and X_CLIENT_SECRET."
            elif error_code in {"invalid_grant", "invalid_request"}:
                provider_message = "Authorization code is invalid or expired. Please reconnect X and try again."
        except json.JSONDecodeError:
            pass

        raise HTTPException(
            status_code=exc.code,
            detail=provider_message,
        ) from exc
    except url_error.URLError as exc:
        raise HTTPException(
            status_code=502,
            detail=f"X token exchange request failed: {exc.reason}",
        ) from exc

    access_token = token_result.get("access_token")
    if not access_token:
        raise HTTPException(
            status_code=502,
            detail="X token exchange did not return an access_token.",
        )

    user_profile = None
    user_request = url_request.Request(
        url="https://api.twitter.com/2/users/me?user.fields=id,name,username",
        headers={"Authorization": f"Bearer {access_token}"},
        method="GET",
    )

    try:
        with url_request.urlopen(user_request, timeout=15) as response:
            user_result = json.loads(response.read().decode("utf-8"))
            user_profile = user_result.get("data")
    except (url_error.HTTPError, url_error.URLError):
        # Keep OAuth success even if profile fetch fails.
        user_profile = None

    save_x_oauth_token(token_result, user_profile)

    return {
        "message": "X connected successfully.",
        "connected": True,
        "token_type": token_result.get("token_type"),
        "expires_in": token_result.get("expires_in"),
        "scope": token_result.get("scope"),
        "user": user_profile,
    }

import os
import sqlite3
from datetime import datetime, timezone
from pathlib import Path
from typing import Any

_DB_PATH = Path(os.getenv("SOCIAL_MCC_DB_PATH", Path(__file__).resolve().parent / "social_mcc.db"))


def _get_connection() -> sqlite3.Connection:
    connection = sqlite3.connect(_DB_PATH)
    connection.row_factory = sqlite3.Row
    return connection


def init_db() -> None:
    with _get_connection() as connection:
        connection.execute(
            """
            CREATE TABLE IF NOT EXISTS x_oauth_tokens (
                subject TEXT PRIMARY KEY,
                platform TEXT NOT NULL,
                user_id TEXT,
                username TEXT,
                name TEXT,
                access_token TEXT NOT NULL,
                refresh_token TEXT,
                token_type TEXT,
                scope TEXT,
                expires_in INTEGER,
                created_at TEXT NOT NULL,
                updated_at TEXT NOT NULL
            )
            """
        )


def save_x_oauth_token(token_result: dict[str, Any], user_profile: dict[str, Any] | None) -> None:
    now = datetime.now(timezone.utc).isoformat()
    user_id = user_profile.get("id") if user_profile else None
    username = user_profile.get("username") if user_profile else None
    name = user_profile.get("name") if user_profile else None

    # For local/dev usage, keep one row when user identity is unavailable.
    subject = user_id or "local-user"

    with _get_connection() as connection:
        connection.execute(
            """
            INSERT INTO x_oauth_tokens (
                subject,
                platform,
                user_id,
                username,
                name,
                access_token,
                refresh_token,
                token_type,
                scope,
                expires_in,
                created_at,
                updated_at
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            ON CONFLICT(subject) DO UPDATE SET
                platform = excluded.platform,
                user_id = excluded.user_id,
                username = excluded.username,
                name = excluded.name,
                access_token = excluded.access_token,
                refresh_token = excluded.refresh_token,
                token_type = excluded.token_type,
                scope = excluded.scope,
                expires_in = excluded.expires_in,
                updated_at = excluded.updated_at
            """,
            (
                subject,
                "x",
                user_id,
                username,
                name,
                token_result.get("access_token"),
                token_result.get("refresh_token"),
                token_result.get("token_type"),
                token_result.get("scope"),
                token_result.get("expires_in"),
                now,
                now,
            ),
        )


def get_latest_x_oauth_metadata() -> dict[str, Any] | None:
    with _get_connection() as connection:
        row = connection.execute(
            """
            SELECT
                subject,
                platform,
                user_id,
                username,
                name,
                token_type,
                scope,
                expires_in,
                created_at,
                updated_at
            FROM x_oauth_tokens
            ORDER BY updated_at DESC
            LIMIT 1
            """
        ).fetchone()

    if row is None:
        return None

    return dict(row)


def get_latest_x_access_token() -> str | None:
    with _get_connection() as connection:
        row = connection.execute(
            """
            SELECT access_token
            FROM x_oauth_tokens
            ORDER BY updated_at DESC
            LIMIT 1
            """
        ).fetchone()

    if row is None:
        return None

    return row["access_token"]

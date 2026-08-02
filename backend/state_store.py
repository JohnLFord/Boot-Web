import secrets
import time

STATE_TTL_SECONDS = 600
_issued_states: dict[str, float] = {}


def _cleanup_expired_states() -> None:
    now = time.time()
    expired_states = [state for state, expiry in _issued_states.items() if expiry <= now]
    for state in expired_states:
        _issued_states.pop(state, None)


def issue_state(provided_state: str | None = None) -> str:
    _cleanup_expired_states()
    state = provided_state or secrets.token_urlsafe(24)
    _issued_states[state] = time.time() + STATE_TTL_SECONDS
    return state


def validate_and_consume_state(state: str) -> bool:
    _cleanup_expired_states()
    expiry = _issued_states.pop(state, None)
    if expiry is None:
        return False
    return expiry > time.time()

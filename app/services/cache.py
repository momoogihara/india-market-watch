# app/services/cache.py

import time
import hashlib

_CACHE = {}
_TTL = 60 * 60  # 1時間

def _make_key(text: str) -> str:
    return hashlib.md5(text.encode()).hexdigest()


def get_cache(text: str):
    key = _make_key(text)

    if key not in _CACHE:
        return None

    value, timestamp = _CACHE[key]

    if time.time() - timestamp > _TTL:
        del _CACHE[key]
        return None

    return value


def set_cache(text: str, value):
    key = _make_key(text)
    _CACHE[key] = (value, time.time())

# app/services/cache.py

_EMBEDDING_CACHE = {}
_EMBEDDING_TTL = 60 * 60 * 24  # 24時間


def get_embedding_cache(text: str):
    key = _make_key(text)

    if key not in _EMBEDDING_CACHE:
        return None

    value, timestamp = _EMBEDDING_CACHE[key]

    if time.time() - timestamp > _EMBEDDING_TTL:
        del _EMBEDDING_CACHE[key]
        return None

    return value


def set_embedding_cache(text: str, value):
    key = _make_key(text)
    _EMBEDDING_CACHE[key] = (value, time.time())
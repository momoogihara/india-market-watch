import redis
import json

r = redis.Redis(
    host="redis",
    port=6379,
    decode_responses=True
)

# TTL（1時間）
TTL = 60 * 60


def set_cache(key: str, value: dict):
    r.setex(key, TTL, json.dumps(value))


def get_cache(key: str):
    data = r.get(key)
    if data:
        return json.loads(data)
    return None


def set_embedding_cache(key: str, value):
    r.setex(f"emb:{key}", 60 * 60 * 24, json.dumps(value))


def get_embedding_cache(key: str):
    data = r.get(f"emb:{key}")
    if data:
        return json.loads(data)
    return None

def get_redis_info():
    return r.info()
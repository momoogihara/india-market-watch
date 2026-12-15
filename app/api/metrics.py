from fastapi import APIRouter

from app.monitoring.metrics import metrics
from app.services.redis_client import get_redis_info

router = APIRouter()


@router.get("/metrics")
async def get_metrics():

    redis_info = get_redis_info()

    return {
        "requests": metrics.total_requests,

        "response_cache": {
            "hit": metrics.response_cache_hit,
            "miss": metrics.response_cache_miss,
            "hit_rate": round(metrics.get_response_cache_hit_rate(), 2),
        },
        "embedding_cache": {
            "hit": metrics.embedding_cache_hit,
            "miss": metrics.embedding_cache_miss,
            "hit_rate": round(metrics.get_embedding_cache_hit_rate(), 2),
        },

        "search": {
            "count": metrics.search_count,
            "total_seconds": round(metrics.search_time_total, 3),
            "average_ms": round(metrics.get_average_search_time(), 2),
        },

        "llm": {
            "count": metrics.llm_count,
            "total_seconds": round(metrics.llm_time_total, 3),
            "average_ms": round(metrics.get_average_llm_time(), 2),
        },

        "vector": {
            "count": metrics.vector_count,
            "total_seconds": round(metrics.vector_time_total, 3),
            "average_ms": round(metrics.get_average_vector_time(), 2),
        },

        "redis": {
        "used_memory": redis_info["used_memory_human"],
        "connected_clients": redis_info["connected_clients"],
        "uptime_seconds": redis_info["uptime_in_seconds"],
        },
        
    }
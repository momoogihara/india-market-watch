from fastapi import APIRouter
from pydantic import BaseModel

from app.rag.embedding import get_embedding
from app.rag.vectorstore import search as vector_search
from app.rag.rerank import rerank
from app.rag.context_builder import build_context
from app.rag.scoring import apply_hybrid_score
from app.services.ai_service import AIService
from app.services.expansion import expand_query


from app.services.redis_client import (
    get_cache,
    set_cache,
    get_embedding_cache,
    set_embedding_cache,
)
from sqlalchemy import text
from app.db import engine
from app.core.logging_config import logger
from app.core.timer import Timer
from app.monitoring.metrics import metrics

router = APIRouter()


class SearchRequest(BaseModel):
    query: str
    # test_fail: bool = False   #★ ←追加

#logger = logging.getLogger(__name__)

@router.post("/search")
async def search(req: SearchRequest):
    # #★
    # print("=== DEBUG START ===")
    # print("query:", req.query)
    # print("test_fail:", req.test_fail)
    # print("=== DEBUG END ===")
    metrics.increment_requests()
    
    try:
     with Timer("Search Total"):
        query = req.query

        cache_key = query.lower().strip()
        #Cache HIT / MISS
        cached = get_cache(cache_key)

        print("CACHE CHECK")

        if cached:
            metrics.increment_response_cache_hit()
            logger.info("[CACHE] HIT")
            return cached
        
        metrics.increment_response_cache_miss()
        logger.info("[CACHE] MISS")

        with Timer("Query Expansion"):
           expanded_queries = expand_query(query)

        vector_results = []
        keyword_results = []

        for q in expanded_queries:

            try:
               with Timer(f"Embedding: {q}"):
                cached_embedding = get_embedding_cache(q)

                if cached_embedding:
                    logger.info(f"[EMBEDDING CACHE] HIT: {q}")
                    metrics.increment_embedding_cache_hit()
                    embedding = cached_embedding
                else:
                    logger.info(f"[EMBEDDING CACHE] MISS: {q}")
                    metrics.increment_embedding_cache_miss()
                    embedding = get_embedding(q)
                    set_embedding_cache(q, embedding)

               with Timer(f"Vector Search: {q}"):
                v = vector_search(embedding, top_k=10)
               
               vector_results.extend(v)

            except Exception as e:
                logger.error(f"Vector search error: {e}")

            try:
               with Timer(f"Keyword Search: {q}"):
                 k = keyword_search(q, limit=30)

               keyword_results.extend(k)

            except Exception as e:
                logger.error(f"Keyword search error: {e}")

        results = vector_results + keyword_results

        try:
            with Timer("Hybrid Score"):
                results = apply_hybrid_score(results)

            with Timer("Deduplication"):
                results = deduplicate(results)

            with Timer("Rerank"):
                results = rerank(query, results)

        except Exception as e:
            logger.error(f"Ranking error: {e}")
        
        with Timer("Context Build"):
         context = build_context(results)
        
        # # ★ここが「LLMの前」
        # if req.test_fail:
        #     print("!!! FORCE ERROR !!!")
        #     raise Exception("Forced test error")
        
        try:
         with Timer("LLM"):
            answer = AIService.generate_answer(
                query=query,
                context=context
            )
        except Exception as e:
            logger.error(f"LLM error: {e}")
            answer = "Sorry, I could not generate a response."

        response = {
            "answer": answer,
            "sources": results
        }

        set_cache(cache_key, response)
        logger.info("[CACHE] SAVED")

        return response

    except Exception as e:
        logger.error(f"Critical error in /search: {e}")
        #raise e   # ★← 一旦これに変更
        return {
            "answer": "Internal error occurred.",
            "sources": []
        }

# def keyword_search(query: str, limit: int = 10):
#     sql = text("""
#         SELECT id, content
#         FROM articles
#         WHERE content ILIKE :q
#         LIMIT :limit
#     """)

#     with engine.connect() as conn:
#         result = conn.execute(sql, {
#             "q": f"%{query}%",
#             "limit": limit
#         })

#         rows = result.fetchall()

#     return [
#         {
#             "text": r.content,
#             "metadata": {
#                 "article_id": r.id
#             }
#         }
#         for r in rows
#     ]
def keyword_search(query: str, limit: int = 10):
    sql = text("""
        SELECT
            id,
            title,
            content,
            published_at,
            ts_rank(
                to_tsvector(
                    'english',
                    title || ' ' || coalesce(ai_summary, '') || ' ' || content
                ),
                plainto_tsquery('english', :query)
            ) AS rank
        FROM articles
        WHERE to_tsvector(
                'english',
                title || ' ' || coalesce(ai_summary, '') || ' ' || content
              )
              @@ plainto_tsquery('english', :query)
          AND published_at >= NOW() - INTERVAL '30 days'
        ORDER BY rank DESC
        LIMIT :limit
    """)

    with engine.connect() as conn:
        result = conn.execute(
            sql,
            {
                "query": query,
                "limit": limit
            }
        )

        rows = result.fetchall()

    return [
        {
            "text": row.content,
            "metadata": {
                "article_id": row.id,
                "title": row.title,
                "published_at": row.published_at,
                "keyword_rank": float(row.rank)
            }
        }
        for row in rows
    ]

def deduplicate(results):
    seen = set()
    unique = []

    for r in results:
        key = r.get("metadata", {}).get("article_id")

        if key in seen:
            continue

        seen.add(key)
        unique.append(r)

    return unique


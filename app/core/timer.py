import time

from app.core.logging_config import logger
from app.monitoring.metrics import metrics


class Timer:
    """
    処理時間を自動でログ出力するコンテキストマネージャ

    使用例:
        with Timer("Vector Search"):
            ...
    """

    def __init__(self, name: str):
        self.name = name
        self.start = None

    def __enter__(self):
        self.start = time.perf_counter()
        logger.info(f"[START] {self.name}")
        return self

    def __exit__(self, exc_type, exc_val, exc_tb):
        elapsed = time.perf_counter() - self.start

        if exc_type:
            logger.error(f"[FAILED] {self.name} ({elapsed:.3f}s)")
        else:
            logger.info(f"[END] {self.name} ({elapsed:.3f}s)")
            
        if self.name == "Search Total":
            metrics.add_search_time(elapsed)

        elif self.name == "LLM":
            metrics.add_llm_time(elapsed)

        elif self.name.startswith("Vector Search"):
            metrics.add_vector_time(elapsed)
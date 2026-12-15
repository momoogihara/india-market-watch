from threading import Lock


class Metrics:

    def __init__(self):
        self.lock = Lock()

        self.total_requests = 0

        self.response_cache_hit = 0
        self.response_cache_miss = 0

        self.embedding_cache_hit = 0
        self.embedding_cache_miss = 0

        self.search_time_total = 0.0
        self.search_count = 0

        self.llm_time_total = 0.0
        self.llm_count = 0

        self.vector_time_total = 0.0
        self.vector_count = 0

    def increment_requests(self):
        with self.lock:
            self.total_requests += 1
            print(f"Requests: {self.total_requests}")
    
    def increment_response_cache_hit(self):
        with self.lock:
            self.response_cache_hit += 1


    def increment_response_cache_miss(self):
        with self.lock:
            self.response_cache_miss += 1

    def increment_embedding_cache_hit(self):
        with self.lock:
            self.embedding_cache_hit += 1


    def increment_embedding_cache_miss(self):
        with self.lock:
            self.embedding_cache_miss += 1
    
    def add_search_time(self, elapsed):
        with self.lock:
            self.search_time_total += elapsed
            self.search_count += 1


    def add_llm_time(self, elapsed):
        with self.lock:
            self.llm_time_total += elapsed
            self.llm_count += 1
            # print(
            #     f"LLM total={self.llm_time_total:.3f}s count={self.llm_count}"
            # )
                

    def add_vector_time(self, elapsed):
        with self.lock:
            self.vector_time_total += elapsed
            self.vector_count += 1
        # print(
        #     f"Vector total={self.vector_time_total:.3f}s count={self.vector_count}"
        # )

    #平均を計算するメソッド
    def get_average_search_time(self):
        if self.search_count == 0:
            return 0
        return (self.search_time_total / self.search_count) * 1000

    def get_average_llm_time(self):
        if self.llm_count == 0:
            return 0
        return (self.llm_time_total / self.llm_count) * 1000

    def get_average_vector_time(self):
        if self.vector_count == 0:
            return 0
        return (self.vector_time_total / self.vector_count) * 1000
    #Hit率を追加
    def get_response_cache_hit_rate(self):
        total = self.response_cache_hit + self.response_cache_miss
        if total == 0:
            return 0
        return (self.response_cache_hit / total) * 100
    def get_embedding_cache_hit_rate(self):
        total = self.embedding_cache_hit + self.embedding_cache_miss
        if total == 0:
            return 0
        return (self.embedding_cache_hit / total) * 100
    

metrics = Metrics()
export interface SearchRequest {
  query: string;
}

export interface SearchResponse {
  answer: string;
  sources: string[];
}
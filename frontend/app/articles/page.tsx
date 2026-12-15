"use client";

import { useEffect, useState } from "react";

import FilterBar from "@/components/articles/FilterBar";
import ArticleList from "@/components/articles/ArticleList";
import Pagination from "@/components/common/Pagination";

import { getArticles, type Article } from "@/services/api";



export default function ArticlesPage() {
  // Filter
  const [keyword, setKeyword] = useState("");
  const [category, setCategory] = useState("All Categories");
  const [source, setSource] = useState("All Sources");

  // Articles
  const [articles, setArticles] = useState<Article[]>([]);

  // Loading
  const [loading, setLoading] = useState(true);

  //error
  const [error, setError] = useState("");
  
  useEffect(() => {
    async function fetchArticles() {
      try {
        const data = await getArticles();
        setArticles(data);
      } catch {
        setError("Failed to fetch articles.");
      } finally {
        setLoading(false);
      }
    }

    fetchArticles();
  }, []);

  if (error) {
    return (
        <main className="p-8">
            <p className="text-red-500">{error}</p>
        </main>
    );
}

  return (
    <main className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Articles</h1>

        <p className="mt-4 text-gray-600">
          Browse the latest India market news.
        </p>
      </div>

      <FilterBar
        keyword={keyword}
        category={category}
        source={source}
        onKeywordChange={setKeyword}
        onCategoryChange={setCategory}
        onSourceChange={setSource}
      />

      {/* 読み込み中はLoadingを表示 */}
      {loading ? (
        <div className="text-center py-20 text-gray-500">
          Loading articles...
        </div>
      ) : (
        <ArticleList
          articles={articles}
          keyword={keyword}
          category={category}
          source={source}
        />
      )}

      <Pagination
        currentPage={1}
        totalPages={1}
      />
    </main>
  );
}


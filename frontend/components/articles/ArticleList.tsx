import ArticleCard from "./ArticleCard";
import type { Article } from "@/lib/api";

type ArticleListProps = {
  articles: Article[];
  keyword: string;
  category: string;
  source: string;
};

export default function ArticleList({
  articles,
  keyword,
  category,
  source,
}: ArticleListProps) {
  // 絞り込み
  const filteredArticles = articles.filter((article) => {
    const matchKeyword =
      keyword === "" ||
      article.title.toLowerCase().includes(keyword.toLowerCase()) ||
      article.ai_summary.toLowerCase().includes(keyword.toLowerCase());

    const matchCategory =
      category === "All Categories" ||
      article.sector === category;

    const matchSource =
      source === "All Sources" ||
      article.source === source;

    return matchKeyword && matchCategory && matchSource;
  });

  return (
    <div className="space-y-6">
      {filteredArticles.map((article) => (
        <ArticleCard
          key={article.id}
          title={article.title}
          category={article.sector}
          source={article.source}
          publishedAt={article.published_at}
          summary={article.ai_summary}
        />
      ))}
    </div>
  );
}
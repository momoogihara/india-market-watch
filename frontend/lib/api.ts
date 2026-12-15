

 export type Article = {
  id: number;
  title: string;
  content: string;
  source: string;
  source_url: string;
  published_at: string;
  ai_summary: string;
  sentiment: string;
  sector: string;
};

// ブラウザからは公開URL、サーバー側（SSR）からはDocker内部のURLで呼ぶ。
// EC2ではサーバー自身から公開IPへのアクセスがセキュリティグループで遮断されるため。
const API_BASE_URL =
  typeof window === "undefined"
    ? process.env.API_INTERNAL_URL ||
      process.env.NEXT_PUBLIC_API_URL ||
      "http://localhost:8001"
    : process.env.NEXT_PUBLIC_API_URL || "http://localhost:8001";

export async function getArticles(): Promise<Article[]> {
  const res = await fetch(`${API_BASE_URL}/articles`, {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Failed to fetch articles");
  }

  return res.json();
}
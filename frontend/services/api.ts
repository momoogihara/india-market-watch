import { SearchRequest, SearchResponse } from "@/types/chat";

// ブラウザからは公開URL、サーバー側（SSR）からはDocker内部のURLで呼ぶ。
// EC2ではサーバー自身から公開IPへのアクセスがセキュリティグループで遮断されるため。
const API_BASE_URL =
  typeof window === "undefined"
    ? process.env.API_INTERNAL_URL ||
      process.env.NEXT_PUBLIC_API_URL ||
      "http://localhost:8001"
    : process.env.NEXT_PUBLIC_API_URL || "http://localhost:8001";

// =========================
// Chat
// =========================

export async function search(
  request: SearchRequest
): Promise<SearchResponse> {
  const response = await fetch(`${API_BASE_URL}/search`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(request),
  });

  if (!response.ok) {
    throw new Error("Failed to fetch search results.");
  }

  return response.json();
}

// =========================
// Articles
// =========================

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

export async function getArticles(): Promise<Article[]> {
  const res = await fetch(`${API_BASE_URL}/articles`, {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Failed to fetch articles");
  }

  return res.json();
}

// =========================
// Dashboard
// =========================

export async function getMarketSnapshot() {
  const res = await fetch(`${API_BASE_URL}/articles/market-snapshot`, {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Failed to fetch market snapshot");
  }

  return res.json();
}

export async function getTopSectors() {
  const res = await fetch(`${API_BASE_URL}/articles/top-sectors`, {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Failed to fetch top sectors");
  }

  return res.json();
}

export async function getMarketTrends() {
  const res = await fetch(`${API_BASE_URL}/articles/market-trends`, {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Failed to fetch market trends");
  }

  return res.json();
}

// =========================
// Market Reports
// =========================

export type MarketReport = {
  id: number;
  report_text: {
    summary: string;
    snapshot: {
      total_articles: number;
      bullish: number;
      bearish: number;
      neutral: number;
    };
  };
  created_at: string;
};

export async function getMarketReports(): Promise<MarketReport[]> {
  const res = await fetch(`${API_BASE_URL}/market-report/history`, {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Failed to fetch reports");
  }

  return res.json();
}


export async function getDailyReport() {

  const res = await fetch(`${API_BASE_URL}/articles/daily-report`);

  if (!res.ok) {
    throw new Error("Failed to fetch daily report");
  }

  return res.json();
}
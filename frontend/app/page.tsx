import DashboardKPI from "@/components/dashboard/DashboardKPI";
import DashboardSectorRanking from "@/components/dashboard/DashboardSectorRanking";
import MarketOverview from "@/components/dashboard/MarketOverview";
import SentimentChart from "@/components/dashboard/charts/SentimentChart";
import {
  getMarketSnapshot,
  getTopSectors,
  getMarketTrends,
} from "@/services/api";

export default async function DashboardPage() {

  const [snapshot, sectors, trends] = await Promise.all([
    getMarketSnapshot(),
    getTopSectors(),
    getMarketTrends(),
  ]);
  const kpis = [
  {
    title: "Market Coverage",
    value: snapshot.total_articles,
    description: "Tracked articles",
  },
  {
    title: "Bullish",
    value: snapshot.bullish,
    description: "Positive sentiment",
  },
  {
    title: "Bearish",
    value: snapshot.bearish,
    description: "Negative sentiment",
  },
  {
    title: "Neutral",
    value: snapshot.neutral,
    description: "Neutral sentiment",
  },
];

const sentimentData = [
  {
    name: "Bullish",
    value: snapshot.bullish,
  },
  {
    name: "Bearish",
    value: snapshot.bearish,
  },
  {
    name: "Neutral",
    value: snapshot.neutral,
  },
];


  console.log(snapshot);
  console.log(sectors);
  console.log(trends);
  return (
    <main className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">
          Dashboard
        </h1>

        <p className="mt-4 text-gray-600">
          Welcome to India Market Watch.
        </p>
      </div>

      <DashboardKPI kpis={kpis} />

      <div className="grid gap-6 lg:grid-cols-2">
        <DashboardSectorRanking sectors={sectors} />
        <MarketOverview trends={trends} />
      </div>

      <SentimentChart data={sentimentData} />
    </main>
  );
}
type Trend = {
  trend: string;
  bullish: number;
  bearish: number;
  neutral: number;
};

type MarketOverviewProps = {
  trends: Record<string, Trend>;
};

export default function MarketOverview({
  trends,
}: MarketOverviewProps) {
  return (
    <section className="rounded-xl border bg-white p-6 shadow-sm">
      <h2 className="mb-4 text-xl font-semibold">
        Market Overview
      </h2>

      <div className="space-y-3">
        {Object.entries(trends)
          .filter(([sector]) => sector !== "null")
          .map(([sector, data]) => (
            <div
              key={sector}
              className="flex items-center justify-between border-b pb-2"
            >
              <span>{sector}</span>

              <span
                className={
                  data.trend === "Bullish"
                    ? "font-semibold text-green-600"
                    : data.trend === "Bearish"
                    ? "font-semibold text-red-600"
                    : "font-semibold text-yellow-600"
                }
              >
                {data.trend}
              </span>
            </div>
          ))}
      </div>
    </section>
  );
}
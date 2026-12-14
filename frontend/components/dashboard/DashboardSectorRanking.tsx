import SectorRankingItem from "./SectorRankingItem";

type Sector = {
  sector: string;
  bullish_score: number;
  bullish: number;
  bearish: number;
};

type DashboardSectorRankingProps = {
  sectors: Sector[];
};

export default function DashboardSectorRanking({
  sectors,
}: DashboardSectorRankingProps) {
  return (
    <section className="rounded-xl border bg-white p-6 shadow-sm">
      <h2 className="mb-6 text-xl font-semibold">
        Sector Ranking
      </h2>

      <div className="space-y-3">
        {sectors.map((item) => (
          <SectorRankingItem
            key={item.sector}
            sector={item.sector ?? "Unknown"}
            percentage={item.bullish_score}
          />
        ))}
      </div>
    </section>
  );
}
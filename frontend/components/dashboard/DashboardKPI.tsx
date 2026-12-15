import KPICard from "./KPICard";

type KPI = {
  title: string;
  value: string | number;
  description: string;
};

type DashboardKPIProps = {
  kpis: KPI[];
};

export default function DashboardKPI({
  kpis,
}: DashboardKPIProps) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
      {kpis.map((kpi) => (
        <KPICard
          key={kpi.title}
          title={kpi.title}
          value={kpi.value}
          description={kpi.description}
        />
      ))}
    </div>
  );
}
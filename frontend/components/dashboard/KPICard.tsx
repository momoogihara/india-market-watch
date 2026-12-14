type KPICardProps = {
  title: string;
  value: string | number;
  description: string;
};

export default function KPICard({
  title,
  value,
  description,
}: KPICardProps) {
  return (
    <div className="rounded-xl border bg-white p-6 shadow-sm">
      <p className="text-sm text-gray-500">
        {title}
      </p>

      <h2 className="mt-2 text-3xl font-bold">
        {value}
      </h2>

      <p className="mt-2 text-sm text-gray-400">
        {description}
      </p>
    </div>
  );
}
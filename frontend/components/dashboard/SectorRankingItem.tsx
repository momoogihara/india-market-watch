type SectorRankingItemProps = {
  sector: string;
  percentage: number;
};

export default function SectorRankingItem({
  sector,
  percentage,
}: SectorRankingItemProps) {
  return (
    <div className="space-y-2 rounded-lg border p-4">
      <div className="flex items-center justify-between">
        <span className="font-medium">{sector}</span>

        <span className="text-sm text-gray-500">
          {percentage}%
        </span>
      </div>

      <div className="h-2 w-full rounded-full bg-gray-200">
        <div
          className="h-2 rounded-full bg-blue-600"
          style={{ width: `${percentage}%` }} /*style={{ ... }}でJavaScriptの値をそのままCSSに渡せます。*/
        />
      </div>
    </div>
  );
}
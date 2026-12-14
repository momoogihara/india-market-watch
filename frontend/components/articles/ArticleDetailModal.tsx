"use client";

type ReportDetailModalProps = {
  open: boolean;
  onClose: () => void;

  title: string;
  sector: string;
  sentiment: string;
  summary: string;
  insights: string[];
  createdAt: string;
};

export default function ReportDetailModal({
  open,
  onClose,
  title,
  sector,
  sentiment,
  summary,
  insights,
  createdAt,
}: ReportDetailModalProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <div className="w-full max-w-3xl rounded-xl bg-white p-8 shadow-xl">
        {/* Header */}
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold">
            {title}
          </h2>

          <button
            onClick={onClose}
            className="text-2xl"
          >
            ×
          </button>
        </div>

        {/* Metadata */}
        <div className="mt-4 flex flex-wrap gap-4 text-gray-500 text-sm">
          <span>
            <strong>Sector:</strong> {sector}
          </span>

          <span>
            <strong>Sentiment:</strong> {sentiment}
          </span>

          <span>
            <strong>Generated:</strong> {createdAt}
          </span>
        </div>

        {/* Summary */}
        <div className="mt-8">
          <h3 className="mb-2 text-lg font-semibold">
            Executive Summary
          </h3>

          <p className="leading-8 text-gray-700">
            {summary}
          </p>
        </div>

        {/* Insights */}
        <div className="mt-8">
          <h3 className="mb-2 text-lg font-semibold">
            Key Insights
          </h3>

          <ul className="list-disc pl-6 space-y-2 text-gray-700">
            {insights.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </div>

        {/* Footer */}
        <div className="mt-8 flex justify-end">
          <button
            onClick={onClose}
            className="rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
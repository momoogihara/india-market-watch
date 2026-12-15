"use client";

type Snapshot = {
  total_articles: number;
  bullish: number;
  bearish: number;
  neutral: number;
};

type ReportDetailModalProps = {
  open: boolean;
  onClose: () => void;
  summary: string;
  snapshot: Snapshot;
  createdAt: string;
};

export default function ReportDetailModal({
  open,
  onClose,
  summary,
  snapshot,
  createdAt,
}: ReportDetailModalProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <div className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-xl bg-white p-8 shadow-xl">

        {/* Header */}
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold">
            AI Market Report
          </h2>

          <button
            onClick={onClose}
            className="rounded bg-gray-200 px-3 py-2 hover:bg-gray-300"
          >
            ✕
          </button>
        </div>

        <p className="mt-2 text-sm text-gray-500">
          Generated: {new Date(createdAt).toLocaleString()}
        </p>

        {/* Snapshot */}
        <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">

          <div className="rounded-lg border p-4 text-center">
            <p className="text-sm text-gray-500">
              Articles
            </p>

            <p className="text-xl font-bold">
              {snapshot.total_articles}
            </p>
          </div>

          <div className="rounded-lg border p-4 text-center">
            <p className="text-sm text-green-600">
              Bullish
            </p>

            <p className="text-xl font-bold">
              {snapshot.bullish}
            </p>
          </div>

          <div className="rounded-lg border p-4 text-center">
            <p className="text-sm text-red-600">
              Bearish
            </p>

            <p className="text-xl font-bold">
              {snapshot.bearish}
            </p>
          </div>

          <div className="rounded-lg border p-4 text-center">
            <p className="text-sm text-yellow-600">
              Neutral
            </p>

            <p className="text-xl font-bold">
              {snapshot.neutral}
            </p>
          </div>

        </div>

        {/* Summary */}
        <div className="mt-8">

          <h3 className="mb-3 text-lg font-semibold">
            AI Summary
          </h3>

          <p className="leading-7 text-gray-700 whitespace-pre-wrap">
            {summary}
          </p>

        </div>

      </div>
    </div>
  );
}
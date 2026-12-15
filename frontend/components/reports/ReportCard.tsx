"use client";

import { useState } from "react";
import ReportDetailModal from "./ReportDetailModal";

type Snapshot = {
  total_articles: number;
  bullish: number;
  bearish: number;
  neutral: number;
};

type ReportCardProps = {
  summary: string;
  snapshot: Snapshot;
  createdAt: string;
};

export default function ReportCard({
  summary,
  snapshot,
  createdAt,
}: ReportCardProps) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div
        onClick={() => setOpen(true)}
        className="cursor-pointer rounded-xl border bg-white p-6 shadow-sm transition hover:shadow-lg"
      >
        <h3 className="text-lg font-semibold">
          AI Market Report
        </h3>

        <p className="mt-1 text-sm text-gray-500">
          {new Date(createdAt).toLocaleString()}
        </p>

        <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
          <div>
            <span className="font-semibold">
              Articles
            </span>

            <p>{snapshot.total_articles}</p>
          </div>

          <div>
            <span className="font-semibold text-green-600">
              Bullish
            </span>

            <p>{snapshot.bullish}</p>
          </div>

          <div>
            <span className="font-semibold text-red-600">
              Bearish
            </span>

            <p>{snapshot.bearish}</p>
          </div>

          <div>
            <span className="font-semibold text-yellow-600">
              Neutral
            </span>

            <p>{snapshot.neutral}</p>
          </div>
        </div>

        <p className="mt-5 line-clamp-4 text-sm text-gray-700">
          {summary}
        </p>
      </div>

      <ReportDetailModal
        open={open}
        onClose={() => setOpen(false)}
        summary={summary}
        snapshot={snapshot}
        createdAt={createdAt}
      />
    </>
  );
}
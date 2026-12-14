"use client";

import { useEffect, useState } from "react";

import ReportCard from "@/components/reports/ReportCard";

import {
  getMarketReports,
  type MarketReport,
} from "@/services/api";

export default function MarketReportsPage() {
  const [reports, setReports] = useState<MarketReport[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchReports() {
      try {
        const data = await getMarketReports();
        setReports(data);
      } catch (err) {
        setError("Failed to fetch reports.");
      } finally {
        setLoading(false);
      }
    }

    fetchReports();
  }, []);

  return (
    <main className="max-w-7xl mx-auto px-8 py-8">
      {/* Header */}
      <div className="mb-10 flex items-start justify-between">
        <div>
          <h1 className="text-3xl font-bold">📊 Market Reports</h1>
          <p className="mt-2 text-gray-500">
            AI-generated market intelligence and strategic insights based on
            India market news.
          </p>
        </div>

        <button className="rounded-lg bg-blue-600 px-5 py-3 text-white transition hover:bg-blue-700">
          + Generate Report
        </button>
      </div>

      {/* Section */}
      <h2 className="mb-6 text-xl font-semibold">Latest Reports</h2>

      {/* Report Cards */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
        {loading ? (
            <p className="text-gray-500">Loading...</p>
          ) : error ? (
            <p className="text-red-500">{error}</p>
          ) : (
            reports.map((report) => (
          <ReportCard
              key={report.id}
              summary={report.report_text.summary}
              snapshot={report.report_text.snapshot}
              createdAt={report.created_at}
            />
          ))
        )}
      </div>
    </main>
  );
}
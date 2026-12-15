"use client";

import { useState } from "react";
import ArticleDetailModal from "./ArticleDetailModal";

type ArticleCardProps = {
  title: string;
  category: string;
  source: string;
  publishedAt: string;
  summary: string;
};

export default function ArticleCard({
  title,
  category,
  source,
  publishedAt,
  summary,
}: ArticleCardProps) {
  const [open, setOpen] = useState(false);

  return (
    <>
    <article className="rounded-xl border bg-white p-6 shadow-sm transition-shadow hover:shadow-lg">
      {/* Header */}
      <div className="flex items-start justify-between">
        <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-medium text-blue-700">
          {category}
        </span>

        <span className="text-sm text-gray-500">
          {publishedAt}
        </span>
      </div>

      {/* Title */}
      <h2 className="mt-4 text-xl font-bold text-gray-900">
        {title}
      </h2>

      {/* Source */}
      <p className="mt-2 text-sm text-gray-500">
        Source: {source}
      </p>

      {/* Summary */}
      <p className="mt-4 text-gray-700 leading-7">
        {summary}
      </p>

      {/* Footer */}
      <div className="mt-6 flex justify-end">
        <button
          onClick={() => setOpen(true)}
          className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700"
        >
          Read More
        </button>
      </div>
    </article>

   
    <ArticleDetailModal
      open={open}
      onClose={() => setOpen(false)}
      title={title}
      category={category}
      source={source}
      publishedAt={publishedAt}
      summary={summary}
    />

   </>
  );
}
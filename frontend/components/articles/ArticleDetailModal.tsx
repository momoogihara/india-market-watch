"use client";

// 記事の詳細表示。以前はレポート用モーダルの複製で props が合わず、本番ビルドが型エラーで失敗していた
type ArticleDetailModalProps = {
  open: boolean;
  onClose: () => void;

  title: string;
  category: string;
  source: string;
  publishedAt: string;
  summary: string;
};

export default function ArticleDetailModal({
  open,
  onClose,
  title,
  category,
  source,
  publishedAt,
  summary,
}: ArticleDetailModalProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <div className="w-full max-w-3xl rounded-xl bg-white p-8 shadow-xl">
        {/* Header */}
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold">{title}</h2>

          <button onClick={onClose} className="text-2xl" aria-label="Close">
            ×
          </button>
        </div>

        {/* Metadata */}
        <div className="mt-4 flex flex-wrap gap-4 text-sm text-gray-500">
          <span>
            <strong>Sector:</strong> {category}
          </span>
          <span>
            <strong>Source:</strong> {source}
          </span>
          <span>
            <strong>Published:</strong> {publishedAt}
          </span>
        </div>

        {/* Summary */}
        <div className="mt-8">
          <h3 className="mb-2 text-lg font-semibold">Summary</h3>
          <p className="leading-8 text-gray-700">{summary}</p>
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

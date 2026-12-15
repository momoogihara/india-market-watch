export default function FilterBar({
  keyword,
  category,
  source,
  onKeywordChange,
  onCategoryChange,
  onSourceChange,
}: FilterBarProps) {
  return (
    <div className="rounded-xl border bg-white p-4 shadow-sm">
      <div className="grid gap-4 md:grid-cols-3">
        {/* Category */}
        <select
            value={category}
            onChange={(e) => onCategoryChange(e.target.value)}
            className="rounded-lg border p-2"
          >
          <option>All Categories</option>
          <option>Technology</option>
          <option>Automobile</option>
          <option>Energy</option>
        </select>

        {/* Source */}
        <select className="rounded-lg border p-2">
          <option>All Sources</option>
          <option>Reuters</option>
          <option>Bloomberg</option>
          <option>CNBC</option>
        </select>

        {/* Search */}
        <input
          type="text"
          value={keyword}
          onChange={(e) => onKeywordChange(e.target.value)}
          placeholder="Search articles..."
          className="rounded-lg border p-2"
        />
      </div>
    </div>
  );
}

type FilterBarProps = {
  keyword: string;
  category: string;
  source: string;

  onKeywordChange: (value: string) => void;
  onCategoryChange: (value: string) => void;
  onSourceChange: (value: string) => void;
};
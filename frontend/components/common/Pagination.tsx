type PaginationProps = {
  currentPage: number;
  totalPages: number;
};

export default function Pagination({
  currentPage,
  totalPages,
}: PaginationProps) {
  return (
    <div className="flex items-center justify-center gap-2">
      <button className="rounded-md border px-3 py-2 hover:bg-gray-100">
        ←
      </button>

      {Array.from({ length: totalPages }, (_, index) => (/*[1,2,3]をつくるための書き方totalPages = 5なら要素5つのボタンを自動生成しています。*/
        <button
          key={index}
          className={`rounded-md px-4 py-2 ${
            currentPage === index + 1
              ? "bg-blue-600 text-white"
              : "border hover:bg-gray-100"
          }`}
        >
          {index + 1}
        </button>
      ))}

      <button className="rounded-md border px-3 py-2 hover:bg-gray-100">
        →
      </button>
    </div>
  );
}
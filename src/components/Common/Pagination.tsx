import Link from "next/link";

interface PaginationProps {
  total: number;
  currentPage: number;
  pageSize: number;
  searchParams: Record<string, string | undefined>;
}

export default function Pagination({
  total,
  currentPage,
  pageSize,
  searchParams,
}: PaginationProps) {
  const totalPages = Math.ceil(total / pageSize);

  // ✅ Safe clone of searchParams — remove undefined, null, or symbol values
  const safeParams: Record<string, string> = {};
  Object.entries(searchParams || {}).forEach(([key, value]) => {
    if (
      typeof key === "string" &&
      typeof value === "string" &&
      value.trim() !== ""
    ) {
      safeParams[key] = value;
    }
  });

  const createLink = (page: number) => {
    const params = new URLSearchParams(safeParams);
    params.set("pageIndex", String(page));
    return `/search?${params.toString()}`;
  };

  if (totalPages <= 1) return null;

  // Optional: limit number of visible pages (for large catalogs)
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1).slice(
    0,
    10
  );

  return (
    <div className="flex justify-center flex-wrap gap-2 mt-10">
      {currentPage > 1 && (
        <Link
          href={createLink(currentPage - 1)}
          className="px-3 py-2 rounded-md bg-gray-800 text-white hover:bg-gray-700"
        >
          ‹ Prev
        </Link>
      )}

      {pages.map((p) => (
        <Link
          key={p}
          href={createLink(p)}
          className={`px-3 py-2 rounded-md transition-all ${
            p === currentPage
              ? "bg-yellow-500 text-black font-semibold"
              : "bg-gray-800 text-white hover:bg-gray-700"
          }`}
        >
          {p}
        </Link>
      ))}

      {currentPage < totalPages && (
        <Link
          href={createLink(currentPage + 1)}
          className="px-3 py-2 rounded-md bg-gray-800 text-white hover:bg-gray-700"
        >
          Next ›
        </Link>
      )}
    </div>
  );
}

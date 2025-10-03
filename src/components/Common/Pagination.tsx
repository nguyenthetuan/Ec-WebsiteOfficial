"use client";

import { useRouter, useSearchParams } from "next/navigation";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
}

const Pagination: React.FC<PaginationProps> = ({ currentPage, totalPages }) => {
  const router = useRouter();
  const searchParams = useSearchParams();

  const onPageChange = (page: number) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("page", String(page));
    router.push(`?${params.toString()}`);
  };

  const maxVisible = 5;
  const pages: (number | string)[] = [];

  if (totalPages <= maxVisible) {
    for (let i = 1; i <= totalPages; i++) pages.push(i);
  } else {
    if (currentPage <= 3) {
      pages.push(1, 2, 3, 4, "...", totalPages);
    } else if (currentPage >= totalPages - 2) {
      pages.push(
        1,
        "...",
        totalPages - 3,
        totalPages - 2,
        totalPages - 1,
        totalPages
      );
    } else {
      pages.push(
        1,
        "...",
        currentPage - 1,
        currentPage,
        currentPage + 1,
        "...",
        totalPages
      );
    }
  }

  return (
    <div className="flex justify-center mt-6">
      <div className="bg-white dark:bg-gray-900 shadow rounded-md p-2">
        <ul className="flex items-center space-x-1">
          {/* Prev */}
          <li>
            <button
              onClick={() => onPageChange(currentPage - 1)}
              disabled={currentPage === 1}
              className="flex items-center justify-center w-8 h-9 duration-200 rounded-[3px] hover:text-white hover:bg-blue-600 disabled:text-gray-400 disabled:cursor-not-allowed"
            >
              ◀
            </button>
          </li>

          {pages.map((p, idx) => (
            <li key={idx}>
              {p === "..." ? (
                <span className="flex py-1.5 px-3.5 text-gray-500">...</span>
              ) : (
                <button
                  onClick={() => onPageChange(p as number)}
                  className={`flex py-1.5 px-3.5 duration-200 rounded-[3px] ${
                    currentPage === p
                      ? "bg-blue-600 text-white"
                      : "hover:bg-blue-600 hover:text-white"
                  }`}
                >
                  {p?.toLocaleString()}
                </button>
              )}
            </li>
          ))}

          {/* Next */}
          <li>
            <button
              onClick={() => onPageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
              className="flex items-center justify-center w-8 h-9 duration-200 rounded-[3px] hover:text-white hover:bg-blue-600 disabled:text-gray-400 disabled:cursor-not-allowed"
            >
              ▶
            </button>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Pagination;

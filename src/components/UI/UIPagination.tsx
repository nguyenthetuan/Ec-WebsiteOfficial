"use client";

import { useState } from "react";

interface PaginationProps {
  total: number;
  currentPage: number;
  pageSize: number;
  onPageChange?: (page: number) => void;
}

export default function UIPagination({
  total,
  currentPage,
  pageSize,
  onPageChange,
}: PaginationProps) {
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const clampedCurrent = Math.min(Math.max(1, currentPage), totalPages);
  const [jump, setJump] = useState("");

  if (totalPages <= 1) return null;

  const goTo = (page: number) => {
    const target = Math.min(Math.max(1, page), totalPages);
    onPageChange?.(target);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // pagination logic (same as your original)
  const getItems = (
    totalPages: number,
    page: number,
    siblingCount = 1,
    boundaryCount = 1
  ): (number | "…")[] => {
    const range = (start: number, end: number) =>
      Array.from({ length: Math.max(0, end - start + 1) }, (_, i) => start + i);

    const totalNumbers = boundaryCount * 2 + siblingCount * 2 + 3;
    if (totalPages <= totalNumbers) return range(1, totalPages);

    const startPages = range(1, boundaryCount);
    const endPages = range(totalPages - boundaryCount + 1, totalPages);

    const siblingsStart = Math.max(
      Math.min(
        page - siblingCount,
        totalPages - boundaryCount - siblingCount * 2 - 1
      ),
      boundaryCount + 2
    );

    const siblingsEnd = Math.min(
      Math.max(page + siblingCount, boundaryCount + siblingCount * 2 + 2),
      endPages[0] - 2
    );

    const items: (number | "…")[] = [...startPages];

    if (siblingsStart > boundaryCount + 2) {
      items.push("…");
    } else if (siblingsStart === boundaryCount + 2) {
      items.push(boundaryCount + 1);
    }

    items.push(...range(siblingsStart, siblingsEnd));

    if (siblingsEnd < totalPages - boundaryCount - 1) {
      items.push("…");
    } else if (siblingsEnd === totalPages - boundaryCount - 1) {
      items.push(totalPages - boundaryCount);
    }

    items.push(...endPages);
    return items;
  };

  const items = getItems(totalPages, clampedCurrent, 1, 1);

  const submitJump = (e: React.FormEvent) => {
    e.preventDefault();
    const n = Number(jump);
    if (Number.isFinite(n) && n >= 1 && n <= totalPages) {
      goTo(n);
      setJump("");
    }
  };

  return (
    <div className="flex flex-col items-center gap-4 mt-10">
      {/* Pagination buttons */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        {clampedCurrent > 1 && (
          <>
            <button
              onClick={() => goTo(1)}
              className="px-3 py-2 rounded-md bg-gray-800 text-white hover:bg-gray-700"
            >
              « First
            </button>
            <button
              onClick={() => goTo(clampedCurrent - 1)}
              className="px-3 py-2 rounded-md bg-gray-800 text-white hover:bg-gray-700"
            >
              ‹ Prev
            </button>
          </>
        )}

        {items.map((it, idx) =>
          it === "…" ? (
            <span
              key={`dots-${idx}`}
              className="px-3 py-2 text-gray-400 select-none"
            >
              …
            </span>
          ) : (
            <button
              key={`p-${it}`}
              onClick={() => goTo(it)}
              className={`px-3 py-2 rounded-md transition ${
                it === clampedCurrent
                  ? "bg-yellow-500 text-black font-semibold"
                  : "bg-gray-800 text-white hover:bg-gray-700"
              }`}
            >
              {it}
            </button>
          )
        )}

        {clampedCurrent < totalPages && (
          <>
            <button
              onClick={() => goTo(clampedCurrent + 1)}
              className="px-3 py-2 rounded-md bg-gray-800 text-white hover:bg-gray-700"
            >
              Next ›
            </button>
            <button
              onClick={() => goTo(totalPages)}
              className="px-3 py-2 rounded-md bg-gray-800 text-white hover:bg-gray-700"
            >
              Last »
            </button>
          </>
        )}
      </div>

      {/* Jump to page */}
      <form
        onSubmit={submitJump}
        className="flex items-center gap-2 text-sm text-white"
      >
        <label htmlFor="jump" className="text-white/70">
          Go to page:
        </label>
        <input
          id="jump"
          type="number"
          min={1}
          max={totalPages}
          value={jump}
          onChange={(e) => setJump(e.target.value)}
          className="w-16 bg-gray-900 text-center border border-gray-600 rounded-md px-2 py-1 text-white focus:border-cyan-400 focus:outline-none"
        />
        <button
          type="submit"
          className="px-3 py-1 rounded-md bg-cyan-600 hover:bg-cyan-500 text-white"
        >
          Go
        </button>
        <span className="text-white/50">/ {totalPages}</span>
      </form>
    </div>
  );
}

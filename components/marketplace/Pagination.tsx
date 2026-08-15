"use client";

import {
  FiChevronLeft,
  FiChevronRight,
  FiMoreHorizontal,
} from "react-icons/fi";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

const Pagination = ({
  currentPage,
  totalPages,
  onPageChange,
}: PaginationProps) => {
  if (totalPages <= 1) {
    return null;
  }

  const getPages = () => {
    const pages: (number | string)[] = [];

    if (totalPages <= 7) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }

      return pages;
    }

    pages.push(1);

    if (currentPage > 4) {
      pages.push("start-dots");
    }

    const start = Math.max(
      2,
      currentPage - 1,
    );

    const end = Math.min(
      totalPages - 1,
      currentPage + 1,
    );

    for (let i = start; i <= end; i++) {
      pages.push(i);
    }

    if (currentPage < totalPages - 3) {
      pages.push("end-dots");
    }

    pages.push(totalPages);

    return pages;
  };

  const pages = getPages();

  return (
    <div
      className="
        mt-8
        flex
        flex-col
        items-center
        justify-between
        gap-4

        rounded-2xl

        border
        border-slate-200

        bg-white

        px-4
        py-4

        sm:flex-row
      "
    >
      {/* Previous */}

      <button
        type="button"
        disabled={currentPage === 1}
        onClick={() =>
          onPageChange(currentPage - 1)
        }
        className="
          flex
          h-10
          items-center
          gap-2

          rounded-xl

          border
          border-slate-200

          bg-white

          px-4

          text-sm
          font-medium
          text-slate-600

          transition

          hover:border-blue-200
          hover:bg-blue-50
          hover:text-blue-600

          disabled:cursor-not-allowed
          disabled:opacity-40
          disabled:hover:border-slate-200
          disabled:hover:bg-white
          disabled:hover:text-slate-600
        "
      >
        <FiChevronRight size={18} />

        قبلی
      </button>

      {/* Pages */}

      <div className="flex items-center gap-1.5">
        {pages.map((page, index) => {
          if (typeof page === "string") {
            return (
              <span
                key={`${page}-${index}`}
                className="
                  flex
                  h-10
                  w-10
                  items-center
                  justify-center

                  text-slate-400
                "
              >
                <FiMoreHorizontal size={18} />
              </span>
            );
          }

          const active =
            page === currentPage;

          return (
            <button
              key={page}
              type="button"
              onClick={() =>
                onPageChange(page)
              }
              className={`
                flex
                h-10
                min-w-10
                items-center
                justify-center

                rounded-xl

                px-3

                text-sm
                font-medium

                transition-all

                ${
                  active
                    ? `
                      bg-blue-600
                      text-white

                      shadow-lg
                      shadow-blue-600/20
                    `
                    : `
                      border
                      border-slate-200

                      bg-white

                      text-slate-600

                      hover:border-blue-200
                      hover:bg-blue-50
                      hover:text-blue-600
                    `
                }
              `}
            >
              {page.toLocaleString(
                "fa-IR",
              )}
            </button>
          );
        })}
      </div>

      {/* Next */}

      <button
        type="button"
        disabled={
          currentPage === totalPages
        }
        onClick={() =>
          onPageChange(currentPage + 1)
        }
        className="
          flex
          h-10
          items-center
          gap-2

          rounded-xl

          border
          border-slate-200

          bg-white

          px-4

          text-sm
          font-medium
          text-slate-600

          transition

          hover:border-blue-200
          hover:bg-blue-50
          hover:text-blue-600

          disabled:cursor-not-allowed
          disabled:opacity-40
          disabled:hover:border-slate-200
          disabled:hover:bg-white
          disabled:hover:text-slate-600
        "
      >
        بعدی

        <FiChevronLeft size={18} />
      </button>
    </div>
  );
};

export default Pagination;
import React from "react";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";

// The pages to link to: the first and last, and the current page with two either side,
// with null for each gap, e.g. 1 … 4 5 [6] 7 8 … 20.
const pageItems = (page, pageCount) => {
  const pages = [
    ...new Set([1, page - 2, page - 1, page, page + 1, page + 2, pageCount]),
  ]
    .filter((p) => p >= 1 && p <= pageCount)
    .sort((a, b) => a - b);
  return pages.reduce((items, p, index) => {
    if (index > 0 && p - pages[index - 1] > 1) {
      items.push(null);
    }
    items.push(p);
    return items;
  }, []);
};

// Links to the pages of a paged list, under its table (DebouncedSearchIndex's): ‹ 1 … 4
// 5 [6] 7 8 … 20 ›. Nothing when there's only one page.
//   page, pageCount: the current page (from 1) and how many there are
//   disabled: while a page loads
//   onChange(page): a page was clicked
export default function PageLinks({ page, pageCount, disabled, onChange }) {
  if (pageCount <= 1) {
    return null;
  }
  return (
    <nav className="page-links" aria-label="Pages">
      <button
        type="button"
        className="arrow"
        disabled={disabled || page === 1}
        onClick={() => {
          onChange(page - 1);
        }}
        aria-label="Previous page"
      >
        <ChevronLeftIcon sx={{ fontSize: 20, display: "block" }} />
      </button>
      {pageItems(page, pageCount).map((p, index) =>
        p === null ? (
          <span key={`gap-${index}`} className="gap">
            …
          </span>
        ) : (
          <button
            key={p}
            type="button"
            className={p === page ? "current" : undefined}
            disabled={disabled && p !== page}
            onClick={() => {
              if (p !== page) onChange(p);
            }}
            aria-current={p === page ? "page" : undefined}
            aria-label={`Page ${p}`}
          >
            {p}
          </button>
        ),
      )}
      <button
        type="button"
        className="arrow"
        disabled={disabled || page === pageCount}
        onClick={() => {
          onChange(page + 1);
        }}
        aria-label="Next page"
      >
        <ChevronRightIcon sx={{ fontSize: 20, display: "block" }} />
      </button>
      <style jsx>{`
        .page-links {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 4px;
          /* the same as the gap between the header's divider and the first row */
          margin-top: 10px;
          /* puts the page numbers' text as far below this divider as the last row's
             text is above it (23px): 13.5px here, plus 9.5px inside the 32px buttons */
          padding-top: 13.5px;
          border-top: 1px solid #e4e9ed;
          font-size: 12px;
        }
        button {
          min-width: 32px;
          height: 32px;
          padding: 0 6px;
          display: flex;
          align-items: center;
          justify-content: center;
          border: none;
          border-radius: 4px;
          background: transparent;
          color: rgba(0, 0, 0, 0.9);
          cursor: pointer;
          transition: color 150ms;
        }
        button:hover:not(:disabled):not(.current) {
          color: var(--highlight-color, #000);
        }
        button.current {
          color: var(--highlight-color, #000);
          font-family: "TeachableSans-ExtraBold";
          cursor: default;
        }
        button:disabled:not(.current) {
          color: rgba(0, 0, 0, 0.26);
          cursor: default;
        }
        .gap {
          min-width: 20px;
          text-align: center;
          color: #96939b;
        }
      `}</style>
    </nav>
  );
}

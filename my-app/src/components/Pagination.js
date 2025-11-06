// ...new file...
import React from "react";
import "../App.css"; // for .pagination styles (keeps existing CSS)

export default function Pagination({ totalPages, currentPage, onChange }) {
  if (totalPages <= 1) return null;

  const goto = (p) => {
    const page = Math.max(1, Math.min(totalPages, p));
    if (page !== currentPage) onChange(page);
  };

  const pages = [];
  const side = 1;
  for (let i = 1; i <= totalPages; i++) {
    if (
      i === 1 ||
      i === totalPages ||
      (i >= currentPage - side && i <= currentPage + side) ||
      totalPages <= 7
    ) {
      pages.push(i);
    } else if (pages[pages.length - 1] !== "...") {
      pages.push("...");
    }
  }

  return (
    <nav className="pagination" aria-label="Pagination">
      <button className="page" onClick={() => goto(1)} disabled={currentPage === 1}>First page</button>
      <button className="page" onClick={() => goto(currentPage - 1)} disabled={currentPage === 1}>Previous page</button>

      {pages.map((p, idx) =>
        p === "..." ? (
          <span key={`e-${idx}`} className="page ellipsis">…</span>
        ) : (
          <button
            key={p}
            onClick={() => goto(p)}
            className={`page ${p === currentPage ? "active" : ""}`}
            aria-current={p === currentPage ? "page" : undefined}
          >
            {p}
          </button>
        )
      )}

      <button className="page" onClick={() => goto(currentPage + 1)} disabled={currentPage === totalPages}>Next page</button>
      <button className="page" onClick={() => goto(totalPages)} disabled={currentPage === totalPages}>Last page</button>
    </nav>
  );
}
// ...end file...
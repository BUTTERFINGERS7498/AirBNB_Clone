"use client";

import Link from "next/link";

type PaginationProps = {
  page: number;
  totalPages: number;
  makeHref: (page: number) => string;
};

export default function Pagination({ page, totalPages, makeHref }: PaginationProps) {
  if (totalPages <= 1) return null;

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1).slice(
    Math.max(0, page - 3),
    Math.min(totalPages, page + 2),
  );

  return (
    <nav className="pagination" aria-label="Search results pagination">
      {page > 1 ? (
        <Link href={makeHref(page - 1)} className="page-btn">
          Previous
        </Link>
      ) : (
        <span className="page-btn disabled">Previous</span>
      )}
      {pages.map((p) => (
        <Link
          key={p}
          href={makeHref(p)}
          className={`page-num ${p === page ? "active" : ""}`}
          aria-current={p === page ? "page" : undefined}
        >
          {p}
        </Link>
      ))}
      {page < totalPages ? (
        <Link href={makeHref(page + 1)} className="page-btn">
          Next
        </Link>
      ) : (
        <span className="page-btn disabled">Next</span>
      )}
    </nav>
  );
}

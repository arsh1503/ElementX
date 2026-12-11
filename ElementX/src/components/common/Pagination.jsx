import { ChevronLeft, ChevronRight } from "../../icons/index.jsx";

// Reusable pagination bar for long lists.
export default function Pagination({ T, page, totalPages, totalItems, pageSize, onPageChange }) {
  if (totalPages <= 1) return null;

  const start = (page - 1) * pageSize + 1;
  const end = Math.min(page * pageSize, totalItems);
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <nav
      aria-label="Pagination"
      className="flex items-center justify-between gap-3 mt-6 flex-wrap"
    >
      <p style={{ color: T.textLow, fontFamily: "'JetBrains Mono',monospace", fontSize: 12 }}>
        Showing {start}–{end} of {totalItems}
      </p>

      <div className="flex items-center gap-1.5">
        <button
          type="button"
          onClick={() => onPageChange(page - 1)}
          disabled={page <= 1}
          aria-label="Previous page"
          style={{
            border: `1px solid ${T.border}`,
            color: T.textMid,
            opacity: page <= 1 ? 0.4 : 1,
            cursor: page <= 1 ? "not-allowed" : "pointer",
          }}
          className="rounded-lg px-2.5 py-1.5 text-xs flex items-center gap-1"
        >
          <ChevronLeft size={13} /> Prev
        </button>

        {pages.map((p) => {
          const active = p === page;
          return (
            <button
              key={p}
              type="button"
              onClick={() => onPageChange(p)}
              aria-current={active ? "page" : undefined}
              style={{
                border: `1px solid ${active ? T.accent : T.border}`,
                background: active ? `${T.accent}22` : "transparent",
                color: active ? T.accent : T.textMid,
                minWidth: 30,
                cursor: "pointer",
              }}
              className="rounded-lg px-2 py-1.5 text-xs font-medium"
            >
              {p}
            </button>
          );
        })}

        <button
          type="button"
          onClick={() => onPageChange(page + 1)}
          disabled={page >= totalPages}
          aria-label="Next page"
          style={{
            border: `1px solid ${T.border}`,
            color: T.textMid,
            opacity: page >= totalPages ? 0.4 : 1,
            cursor: page >= totalPages ? "not-allowed" : "pointer",
          }}
          className="rounded-lg px-2.5 py-1.5 text-xs flex items-center gap-1"
        >
          Next <ChevronRight size={13} />
        </button>
      </div>
    </nav>
  );
}

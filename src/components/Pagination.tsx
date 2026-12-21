import type { Pagination as PaginationInfo } from "../types/index.ts";

export default function Pagination({ info, onChange }: { info: PaginationInfo; onChange: (page: number) => void }) {
  if (info.totalPages <= 1) return null;
  const btn = "rounded-lg border border-stone-300 bg-white px-3 py-1.5 text-sm hover:bg-stone-100 disabled:opacity-40 disabled:hover:bg-white";
  return (
    <div className="mt-8 flex items-center justify-center gap-3">
      <button className={btn} disabled={info.page <= 1} onClick={() => onChange(info.page - 1)}>
        ← Previous
      </button>
      <span className="text-sm text-stone-600 tabular-nums">
        Page {info.page} of {info.totalPages}
      </span>
      <button className={btn} disabled={info.page >= info.totalPages} onClick={() => onChange(info.page + 1)}>
        Next →
      </button>
    </div>
  );
}

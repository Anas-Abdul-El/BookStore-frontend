import { useSearchParams } from "react-router-dom";
import { booksApi } from "../../api/books.ts";
import ErrorAlert from "../../components/ErrorAlert.tsx";
import Pagination from "../../components/Pagination.tsx";
import Spinner from "../../components/Spinner.tsx";
import { useAsync } from "../../hooks/useAsync.ts";
import BookGrid from "./BookGrid.tsx";
import SearchBar from "./SearchBar.tsx";

export default function BooksPage() {
  const [params, setParams] = useSearchParams();
  const page = Number(params.get("page") ?? 1) || 1;
  const search = params.get("search") ?? "";

  const { data, error, loading } = useAsync(
    () => booksApi.list({ page, limit: 15, search: search || undefined }),
    [page, search],
  );

  function update(next: { page?: number; search?: string }) {
    const p = new URLSearchParams();
    const s = next.search ?? search;
    if (s) p.set("search", s);
    if ((next.page ?? 1) > 1) p.set("page", String(next.page));
    setParams(p);
  }

  return (
    <div>
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-serif text-3xl font-bold">All books</h1>
          {data && <p className="mt-1 text-sm text-stone-500">{data.pagination.total} titles</p>}
        </div>
        <div className="sm:w-96">
          <SearchBar value={search} onSearch={(q) => update({ search: q, page: 1 })} />
        </div>
      </div>

      <ErrorAlert message={error} />
      {loading ? (
        <Spinner />
      ) : (
        data && (
          <>
            <BookGrid books={data.books} />
            <Pagination info={data.pagination} onChange={(p) => update({ page: p })} />
          </>
        )
      )}
    </div>
  );
}

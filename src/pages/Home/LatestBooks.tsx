import { Link } from "react-router-dom";
import { booksApi } from "../../api/books.ts";
import ErrorAlert from "../../components/ErrorAlert.tsx";
import Spinner from "../../components/Spinner.tsx";
import { useAsync } from "../../hooks/useAsync.ts";
import BookGrid from "../Books/BookGrid.tsx";

export default function LatestBooks() {
  const { data, error, loading } = useAsync(() => booksApi.list({ limit: 5 }), []);

  return (
    <section className="mt-12">
      <div className="mb-6 flex items-end justify-between">
        <h2 className="font-serif text-2xl font-bold">From the shelves</h2>
        <Link to="/books" className="text-sm font-medium text-accent hover:underline">
          View all →
        </Link>
      </div>
      <ErrorAlert message={error} />
      {loading ? <Spinner /> : data && <BookGrid books={data.books} />}
    </section>
  );
}

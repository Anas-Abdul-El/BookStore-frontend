import { Link, useParams } from "react-router-dom";
import { booksApi } from "../../api/books.ts";
import ErrorAlert from "../../components/ErrorAlert.tsx";
import Spinner from "../../components/Spinner.tsx";
import { useAsync } from "../../hooks/useAsync.ts";
import BookCover from "../Books/BookCover.tsx";
import BookInfo from "./BookInfo.tsx";

export default function BookDetailsPage() {
  const { id = "" } = useParams();
  const { data, error, loading, reload } = useAsync(() => booksApi.get(id), [id]);

  return (
    <div>
      <Link to="/books" className="text-sm text-stone-600 hover:text-ink">
        ← Back to books
      </Link>
      <div className="mt-6">
        <ErrorAlert message={error} />
        {/* Only show the spinner on first load: a reload (after ordering) keeps the page in place. */}
        {loading && !data ? (
          <Spinner />
        ) : (
          data && (
            <div className="grid gap-10 md:grid-cols-[260px_1fr]">
              <div className="mx-auto w-52 md:w-full">
                <BookCover title={data.book.title} author={data.book.author} size="lg" />
              </div>
              <BookInfo book={data.book} onOrdered={reload} />
            </div>
          )
        )}
      </div>
    </div>
  );
}

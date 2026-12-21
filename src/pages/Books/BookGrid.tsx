import type { Book } from "../../types/index.ts";
import BookCard from "./BookCard.tsx";

export default function BookGrid({ books }: { books: Book[] }) {
  if (books.length === 0) {
    return <p className="py-16 text-center text-stone-500">No books found.</p>;
  }
  return (
    <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-5">
      {books.map((book) => (
        <BookCard key={book.id} book={book} />
      ))}
    </div>
  );
}

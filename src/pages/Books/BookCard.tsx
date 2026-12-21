import { Link } from "react-router-dom";
import type { Book } from "../../types/index.ts";
import { formatPrice } from "../../utils/format.ts";
import BookCover from "./BookCover.tsx";

export default function BookCard({ book }: { book: Book }) {
  return (
    <Link to={`/books/${book.id}`} className="group block">
      <div className="transition-transform duration-200 group-hover:-translate-y-1">
        <BookCover title={book.title} author={book.author} />
      </div>
      <div className="mt-3 space-y-0.5">
        <h3 className="line-clamp-1 font-medium group-hover:text-accent">{book.title}</h3>
        <p className="line-clamp-1 text-sm text-stone-500">{book.author}</p>
        <div className="flex items-center justify-between pt-1 text-sm">
          <span className="font-semibold tabular-nums">{formatPrice(book.price)}</span>
          {book.stock === 0 ? (
            <span className="text-xs text-red-600">Out of stock</span>
          ) : (
            <span className="text-xs text-stone-500">{book.stock} in stock</span>
          )}
        </div>
      </div>
    </Link>
  );
}

import type { Book } from "../../types/index.ts";
import { formatPrice } from "../../utils/format.ts";
import OrderBox from "./OrderBox.tsx";

export default function BookInfo({ book, onOrdered }: { book: Book; onOrdered: () => void }) {
  const details: [string, string | number | null][] = [
    ["Genre", book.genre],
    ["Published", book.published_year],
    ["ISBN", book.isbn],
    ["In stock", book.stock],
  ];

  return (
    <div>
      {book.genre && <p className="text-sm font-semibold uppercase tracking-widest text-accent">{book.genre}</p>}
      <h1 className="mt-2 font-serif text-4xl font-bold leading-tight">{book.title}</h1>
      <p className="mt-2 text-lg text-stone-600">by {book.author}</p>
      <p className="mt-6 text-3xl font-semibold tabular-nums">{formatPrice(book.price)}</p>
      <p className={`mt-1 text-sm ${book.stock > 0 ? "text-green-700" : "text-red-600"}`}>
        {book.stock > 0 ? "Available" : "Currently out of stock"}
      </p>
      <OrderBox book={book} onOrdered={onOrdered} />

      <dl className="mt-8 grid grid-cols-2 gap-4 border-t border-stone-200 pt-6 sm:grid-cols-4">
        {details.map(([label, value]) => (
          <div key={label}>
            <dt className="text-xs uppercase tracking-wide text-stone-500">{label}</dt>
            <dd className="mt-1 font-medium">{value ?? "—"}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

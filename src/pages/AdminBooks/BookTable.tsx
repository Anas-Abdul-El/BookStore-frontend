import type { Book } from "../../types/index.ts";
import { formatPrice } from "../../utils/format.ts";

interface Props {
  books: Book[];
  onEdit: (book: Book) => void;
  onDelete: (book: Book) => void;
}

export default function BookTable({ books, onEdit, onDelete }: Props) {
  if (books.length === 0) return <p className="py-12 text-center text-stone-500">No books yet.</p>;

  return (
    <div className="overflow-x-auto rounded-xl border border-stone-200 bg-white">
      <table className="w-full text-left text-sm">
        <thead className="border-b border-stone-200 bg-stone-50 text-xs uppercase tracking-wide text-stone-500">
          <tr>
            <th className="px-4 py-3">Title</th>
            <th className="px-4 py-3">Author</th>
            <th className="px-4 py-3">Genre</th>
            <th className="px-4 py-3 text-right">Price</th>
            <th className="px-4 py-3 text-right">Stock</th>
            <th className="px-4 py-3" />
          </tr>
        </thead>
        <tbody className="divide-y divide-stone-100">
          {books.map((book) => (
            <tr key={book.id} className="hover:bg-stone-50">
              <td className="px-4 py-3 font-medium">{book.title}</td>
              <td className="px-4 py-3 text-stone-600">{book.author}</td>
              <td className="px-4 py-3 text-stone-600">{book.genre ?? "—"}</td>
              <td className="px-4 py-3 text-right tabular-nums">{formatPrice(book.price)}</td>
              <td className={`px-4 py-3 text-right tabular-nums ${book.stock === 0 ? "text-red-600" : ""}`}>{book.stock}</td>
              <td className="whitespace-nowrap px-4 py-3 text-right">
                <button onClick={() => onEdit(book)} className="rounded px-2 py-1 text-accent hover:bg-accent/10">
                  Edit
                </button>
                <button onClick={() => onDelete(book)} className="ml-1 rounded px-2 py-1 text-red-600 hover:bg-red-50">
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

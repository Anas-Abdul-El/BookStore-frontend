import { useState, type FormEvent } from "react";
import { Link, useLocation } from "react-router-dom";
import { myOrdersApi } from "../../api/orders.ts";
import Button from "../../components/Button.tsx";
import ErrorAlert from "../../components/ErrorAlert.tsx";
import { inputClass } from "../../components/FormField.tsx";
import { useAuth } from "../../context/AuthContext.tsx";
import type { Book, Order } from "../../types/index.ts";
import { formatPrice } from "../../utils/format.ts";

const MAX_PER_ORDER = 100; // matches the backend's limit

interface Props {
  book: Book;
  onOrdered: () => void; // e.g. reload the book so the new stock shows
}

export default function OrderBox({ book, onOrdered }: Props) {
  const { user } = useAuth();
  const location = useLocation();
  const [quantity, setQuantity] = useState(1);
  const [placing, setPlacing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [placed, setPlaced] = useState<Order | null>(null);

  const max = Math.min(book.stock, MAX_PER_ORDER);

  if (book.stock <= 0) return null;

  if (!user) {
    return (
      <p className="mt-6 text-sm text-stone-600">
        <Link to="/login" state={{ from: location.pathname }} className="font-medium text-accent hover:underline">
          Log in
        </Link>{" "}
        to order this book.
      </p>
    );
  }

  if (placed) {
    return (
      <div className="mt-6 rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-800" role="status">
        <p className="font-medium">
          Order #{placed.id} placed: {placed.quantity} × {placed.item_name}, {formatPrice(placed.total_price)}.
        </p>
        <p className="mt-1">
          <Link to="/orders" className="font-medium underline">See my orders</Link>
          {" · "}
          <button onClick={() => { setPlaced(null); setQuantity(1); }} className="font-medium underline">
            Order again
          </button>
        </p>
      </div>
    );
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setPlacing(true);
    setError(null);
    try {
      const res = await myOrdersApi.place(book.id, quantity);
      setPlaced(res.order);
      onOrdered();
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setPlacing(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="mt-6 space-y-3">
      <ErrorAlert message={error} />
      <div className="flex flex-wrap items-end gap-3">
        <div className="w-24 space-y-1">
          <label htmlFor="quantity" className="block text-sm font-medium text-stone-700">Quantity</label>
          <input
            id="quantity"
            type="number"
            min={1}
            max={max}
            step={1}
            value={quantity}
            onChange={(e) => setQuantity(Math.max(1, Math.min(max, Math.floor(Number(e.target.value)) || 1)))}
            className={inputClass}
          />
        </div>
        <Button type="submit" disabled={placing}>
          {placing ? "Placing order…" : `Order · ${formatPrice(book.price * quantity)}`}
        </Button>
      </div>
    </form>
  );
}

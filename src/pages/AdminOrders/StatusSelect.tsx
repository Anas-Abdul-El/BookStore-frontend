import { useState } from "react";
import { ordersApi } from "../../api/orders.ts";
import { ORDER_STATUSES, type Order, type OrderStatus } from "../../types/index.ts";

interface Props {
  order: Order;
  onChanged: (order: Order) => void;
}

// Changes only the status (PATCH /orders/:id with { status }), without opening the full form.
export default function StatusSelect({ order, onChanged }: Props) {
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleChange(status: OrderStatus) {
    if (status === order.status) return;
    setSaving(true);
    setError(null);
    try {
      const res = await ordersApi.update(order.id, { status });
      onChanged(res.order);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <div>
      <select
        aria-label={`Status of order #${order.id}`}
        value={order.status}
        disabled={saving}
        onChange={(e) => handleChange(e.target.value as OrderStatus)}
        className="rounded-md border border-stone-300 bg-white px-2 py-1 text-sm capitalize focus:border-accent focus:outline-none disabled:opacity-60"
      >
        {ORDER_STATUSES.map((s) => (
          <option key={s} value={s}>{s}</option>
        ))}
      </select>
      {error && <p className="mt-1 text-xs text-red-600">{error}</p>}
    </div>
  );
}

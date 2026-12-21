import { Link } from "react-router-dom";
import type { Order } from "../../types/index.ts";
import { formatDate, formatPrice } from "../../utils/format.ts";
import StatusSelect from "./StatusSelect.tsx";

interface Props {
  orders: Order[];
  onEdit: (order: Order) => void;
  onDelete: (order: Order) => void;
  onStatusChanged: (order: Order) => void;
}

export default function OrderTable({ orders, onEdit, onDelete, onStatusChanged }: Props) {
  if (orders.length === 0) return <p className="py-12 text-center text-stone-500">No orders found.</p>;

  return (
    <div className="overflow-x-auto rounded-xl border border-stone-200 bg-white">
      <table className="w-full text-left text-sm">
        <thead className="border-b border-stone-200 bg-stone-50 text-xs uppercase tracking-wide text-stone-500">
          <tr>
            <th className="px-4 py-3">#</th>
            <th className="px-4 py-3">Customer</th>
            <th className="px-4 py-3">Item</th>
            <th className="px-4 py-3 text-right">Qty</th>
            <th className="px-4 py-3 text-right">Total</th>
            <th className="px-4 py-3">Status</th>
            <th className="px-4 py-3">Date</th>
            <th className="px-4 py-3" />
          </tr>
        </thead>
        <tbody className="divide-y divide-stone-100">
          {orders.map((order) => (
            <tr key={order.id} className="hover:bg-stone-50">
              <td className="px-4 py-3 tabular-nums">
                <Link to={`/admin/orders/${order.id}`} className="text-accent hover:underline">
                  #{order.id}
                </Link>
              </td>
              <td className="px-4 py-3">
                <p className="font-medium">{order.customer_name}</p>
                <p className="text-xs text-stone-500">{order.customer_email}</p>
              </td>
              <td className="px-4 py-3">{order.item_name}</td>
              <td className="px-4 py-3 text-right tabular-nums">{order.quantity}</td>
              <td className="px-4 py-3 text-right tabular-nums">{formatPrice(order.total_price)}</td>
              <td className="px-4 py-3"><StatusSelect order={order} onChanged={onStatusChanged} /></td>
              <td className="whitespace-nowrap px-4 py-3 text-stone-500">{formatDate(order.created_at)}</td>
              <td className="whitespace-nowrap px-4 py-3 text-right">
                <button onClick={() => onEdit(order)} className="rounded px-2 py-1 text-accent hover:bg-accent/10">
                  Edit
                </button>
                <button onClick={() => onDelete(order)} className="ml-1 rounded px-2 py-1 text-red-600 hover:bg-red-50">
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

import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ordersApi } from "../../api/orders.ts";
import Button from "../../components/Button.tsx";
import ConfirmDialog from "../../components/ConfirmDialog.tsx";
import ErrorAlert from "../../components/ErrorAlert.tsx";
import Spinner from "../../components/Spinner.tsx";
import { useAsync } from "../../hooks/useAsync.ts";
import type { Order } from "../../types/index.ts";
import { formatDate, formatPrice } from "../../utils/format.ts";
import OrderFormModal from "./OrderFormModal.tsx";
import StatusBadge from "./StatusBadge.tsx";
import StatusSelect from "./StatusSelect.tsx";

export default function OrderDetailsPage() {
  const { id = "" } = useParams();
  const navigate = useNavigate();
  const { data, error, loading, reload } = useAsync(() => ordersApi.get(Number(id)), [id]);
  const [order, setOrder] = useState<Order | null>(null);
  const [editing, setEditing] = useState(false);
  const [deleting, setDeleting] = useState(false);

  // Keep a local copy so a status change shows at once without refetching.
  useEffect(() => setOrder(data?.order ?? null), [data]);

  return (
    <div>
      <Link to="/admin/orders" className="text-sm text-stone-600 hover:text-ink">
        ← Back to orders
      </Link>
      <div className="mt-6">
        <ErrorAlert message={error} />
        {loading ? (
          <Spinner />
        ) : (
          order && (
            <div className="max-w-3xl">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <h1 className="font-serif text-3xl font-bold text-ink">Order #{order.id}</h1>
                  <p className="mt-1 text-sm text-stone-500">Placed {formatDate(order.created_at)}</p>
                </div>
                <div className="flex gap-2">
                  <Button variant="secondary" onClick={() => setEditing(true)}>Edit</Button>
                  <Button variant="danger" onClick={() => setDeleting(true)}>Delete</Button>
                </div>
              </div>

              <div className="mt-8 grid gap-6 sm:grid-cols-2">
                <section className="rounded-xl border border-stone-200 bg-white p-5">
                  <h2 className="text-xs font-medium uppercase tracking-wide text-stone-500">Customer</h2>
                  <p className="mt-2 font-medium text-ink">{order.customer_name}</p>
                  <a href={`mailto:${order.customer_email}`} className="text-sm text-accent hover:underline">
                    {order.customer_email}
                  </a>
                </section>

                <section className="rounded-xl border border-stone-200 bg-white p-5">
                  <h2 className="text-xs font-medium uppercase tracking-wide text-stone-500">Status</h2>
                  <div className="mt-2 flex items-center gap-3">
                    <StatusBadge status={order.status} />
                    <StatusSelect order={order} onChanged={setOrder} />
                  </div>
                  <p className="mt-2 text-xs text-stone-500">Last updated {formatDate(order.updated_at)}</p>
                </section>
              </div>

              <section className="mt-6 rounded-xl border border-stone-200 bg-white">
                <table className="w-full text-left text-sm">
                  <thead className="border-b border-stone-200 bg-stone-50 text-xs uppercase tracking-wide text-stone-500">
                    <tr>
                      <th className="px-5 py-3">Item</th>
                      <th className="px-5 py-3 text-right">Qty</th>
                      <th className="px-5 py-3 text-right">Total</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="px-5 py-4 font-medium">{order.item_name}</td>
                      <td className="px-5 py-4 text-right tabular-nums">{order.quantity}</td>
                      <td className="px-5 py-4 text-right font-semibold tabular-nums">{formatPrice(order.total_price)}</td>
                    </tr>
                  </tbody>
                </table>
              </section>
            </div>
          )
        )}
      </div>

      {editing && order && (
        <OrderFormModal order={order} onClose={() => setEditing(false)} onSaved={reload} />
      )}
      {deleting && order && (
        <ConfirmDialog
          title="Delete order"
          message={`Delete order #${order.id} for ${order.customer_name}? This cannot be undone.`}
          onConfirm={async () => {
            await ordersApi.remove(order.id);
            navigate("/admin/orders");
          }}
          onClose={() => setDeleting(false)}
        />
      )}
    </div>
  );
}

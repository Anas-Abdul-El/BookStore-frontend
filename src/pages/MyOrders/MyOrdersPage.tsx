import { useState } from "react";
import { Link } from "react-router-dom";
import { myOrdersApi } from "../../api/orders.ts";
import ErrorAlert from "../../components/ErrorAlert.tsx";
import Pagination from "../../components/Pagination.tsx";
import Spinner from "../../components/Spinner.tsx";
import { useAsync } from "../../hooks/useAsync.ts";
import { formatDate, formatPrice } from "../../utils/format.ts";
import StatusBadge from "../AdminOrders/StatusBadge.tsx";

export default function MyOrdersPage() {
  const [page, setPage] = useState(1);
  const { data, error, loading } = useAsync(() => myOrdersApi.list({ page, limit: 20 }), [page]);

  return (
    <div>
      <h1 className="font-serif text-3xl font-bold text-ink">My orders</h1>
      <div className="mt-6">
        <ErrorAlert message={error} />
        {loading ? (
          <Spinner />
        ) : (
          data &&
          (data.orders.length === 0 ? (
            <p className="py-12 text-center text-stone-500">
              You haven't ordered anything yet.{" "}
              <Link to="/books" className="font-medium text-accent hover:underline">Browse books</Link>
            </p>
          ) : (
            <>
              <div className="overflow-x-auto rounded-xl border border-stone-200 bg-white">
                <table className="w-full text-left text-sm">
                  <thead className="border-b border-stone-200 bg-stone-50 text-xs uppercase tracking-wide text-stone-500">
                    <tr>
                      <th className="px-4 py-3">Order</th>
                      <th className="px-4 py-3">Book</th>
                      <th className="px-4 py-3 text-right">Qty</th>
                      <th className="px-4 py-3 text-right">Total</th>
                      <th className="px-4 py-3">Status</th>
                      <th className="px-4 py-3">Date</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-100">
                    {data.orders.map((order) => (
                      <tr key={order.id}>
                        <td className="px-4 py-3 tabular-nums text-stone-500">#{order.id}</td>
                        <td className="px-4 py-3 font-medium">{order.item_name}</td>
                        <td className="px-4 py-3 text-right tabular-nums">{order.quantity}</td>
                        <td className="px-4 py-3 text-right tabular-nums">{formatPrice(order.total_price)}</td>
                        <td className="px-4 py-3"><StatusBadge status={order.status} /></td>
                        <td className="whitespace-nowrap px-4 py-3 text-stone-500">{formatDate(order.created_at)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <Pagination info={data.pagination} onChange={setPage} />
            </>
          ))
        )}
      </div>
    </div>
  );
}

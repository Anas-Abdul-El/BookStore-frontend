import { useState } from "react";
import { ordersApi } from "../../api/orders.ts";
import AdminToolbar from "../../components/AdminToolbar.tsx";
import Button from "../../components/Button.tsx";
import ConfirmDialog from "../../components/ConfirmDialog.tsx";
import ErrorAlert from "../../components/ErrorAlert.tsx";
import Pagination from "../../components/Pagination.tsx";
import Spinner from "../../components/Spinner.tsx";
import { useAsync } from "../../hooks/useAsync.ts";
import type { Order, OrderStatus } from "../../types/index.ts";
import SearchBar from "../Books/SearchBar.tsx";
import OrderFormModal from "./OrderFormModal.tsx";
import OrderTable from "./OrderTable.tsx";
import StatusFilter from "./StatusFilter.tsx";

export default function AdminOrdersPage() {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState<OrderStatus | undefined>();
  const [editing, setEditing] = useState<Order | null | undefined>(undefined); // undefined = closed
  const [deleting, setDeleting] = useState<Order | null>(null);

  const { data, error, loading, reload } = useAsync(
    () => ordersApi.list({ page, limit: 20, status, search: search || undefined }),
    [page, status, search],
  );

  return (
    <div>
      <AdminToolbar title="Orders" subtitle={data ? `${data.pagination.total} orders` : undefined}>
        <div className="w-72">
          <SearchBar value={search} onSearch={(q) => { setSearch(q); setPage(1); }} />
        </div>
        <Button onClick={() => setEditing(null)}>+ New order</Button>
      </AdminToolbar>

      <StatusFilter value={status} onChange={(s) => { setStatus(s); setPage(1); }} />

      <ErrorAlert message={error} />
      {loading ? (
        <Spinner />
      ) : (
        data && (
          <>
            <OrderTable orders={data.orders} onEdit={setEditing} onDelete={setDeleting} onStatusChanged={reload} />
            <Pagination info={data.pagination} onChange={setPage} />
          </>
        )
      )}

      {editing !== undefined && (
        <OrderFormModal order={editing} onClose={() => setEditing(undefined)} onSaved={reload} />
      )}
      {deleting && (
        <ConfirmDialog
          title="Delete order"
          message={`Delete order #${deleting.id} for ${deleting.customer_name}? This cannot be undone.`}
          onConfirm={async () => {
            await ordersApi.remove(deleting.id);
            reload();
          }}
          onClose={() => setDeleting(null)}
        />
      )}
    </div>
  );
}

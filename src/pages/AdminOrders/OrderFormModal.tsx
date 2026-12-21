import { useState, type ChangeEvent, type FormEvent } from "react";
import { ApiError, type FieldErrors } from "../../api/client.ts";
import { ordersApi } from "../../api/orders.ts";
import Button from "../../components/Button.tsx";
import ErrorAlert from "../../components/ErrorAlert.tsx";
import FormField, { inputClass } from "../../components/FormField.tsx";
import Modal from "../../components/Modal.tsx";
import { ORDER_STATUSES, type Order, type OrderStatus } from "../../types/index.ts";

interface Props {
  order: Order | null; // null = create a new order
  onClose: () => void;
  onSaved: () => void;
}

export default function OrderFormModal({ order, onClose, onSaved }: Props) {
  const [form, setForm] = useState({
    customer_name: order?.customer_name ?? "",
    customer_email: order?.customer_email ?? "",
    item_name: order?.item_name ?? "",
    quantity: String(order?.quantity ?? 1),
    total_price: order ? String(order.total_price) : "",
    status: (order?.status ?? "pending") as OrderStatus,
  });
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [saving, setSaving] = useState(false);

  const update = (key: keyof typeof form) => (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setForm((f) => ({ ...f, [key]: e.target.value }));

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError(null);
    setFieldErrors({});
    try {
      const input = { ...form, quantity: Number(form.quantity), total_price: Number(form.total_price) };
      if (order) await ordersApi.update(order.id, input);
      else await ordersApi.create(input);
      onSaved();
      onClose();
    } catch (err) {
      setError((err as Error).message);
      if (err instanceof ApiError) setFieldErrors(err.fieldErrors);
      setSaving(false);
    }
  }

  return (
    <Modal title={order ? `Edit order #${order.id}` : "New order"} onClose={onClose}>
      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        <ErrorAlert message={error} />
        <FormField label="Customer name" name="customer_name" required
          value={form.customer_name} onChange={update("customer_name")} error={fieldErrors.customer_name} />
        <FormField label="Customer email" name="customer_email" type="email" required
          value={form.customer_email} onChange={update("customer_email")} error={fieldErrors.customer_email} />
        <FormField label="Item" name="item_name" required placeholder="e.g. book title"
          value={form.item_name} onChange={update("item_name")} error={fieldErrors.item_name} />
        <div className="grid grid-cols-2 gap-4">
          <FormField label="Quantity" name="quantity" type="number" min="1" step="1"
            value={form.quantity} onChange={update("quantity")} error={fieldErrors.quantity} />
          <FormField label="Total price ($)" name="total_price" type="number" min="0" step="0.01" required
            value={form.total_price} onChange={update("total_price")} error={fieldErrors.total_price} />
        </div>
        <div className="space-y-1">
          <label htmlFor="status" className="block text-sm font-medium text-stone-700">Status</label>
          <select id="status" className={`${inputClass} capitalize`} value={form.status} onChange={update("status")}>
            {ORDER_STATUSES.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>
        <div className="flex justify-end gap-2 pt-2">
          <Button type="button" variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" disabled={saving}>
            {saving ? "Saving…" : order ? "Save changes" : "Create order"}
          </Button>
        </div>
      </form>
    </Modal>
  );
}

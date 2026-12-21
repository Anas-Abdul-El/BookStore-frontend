import type { Order, OrderStatus, Pagination } from "../types/index.ts";
import { api } from "./client.ts";

export interface OrderInput {
  customer_name: string;
  customer_email: string;
  item_name: string;
  quantity?: number;
  total_price: number;
  status?: OrderStatus;
}

// Customer endpoints: any signed-in user.
export const myOrdersApi = {
  place: (book_id: number, quantity: number) =>
    api<{ message: string; order: Order }>("/orders/place", { method: "POST", body: { book_id, quantity } }),
  list: (query: { page?: number; limit?: number } = {}) =>
    api<{ orders: Order[]; pagination: Pagination }>("/orders/mine", { query }),
};

// The rest require an admin token.
export const ordersApi = {
  list: (query: { page?: number; limit?: number; status?: OrderStatus | undefined; search?: string | undefined } = {}) =>
    api<{ orders: Order[]; pagination: Pagination }>("/orders", { query }),
  get: (id: number) => api<{ order: Order }>(`/orders/${id}`),
  create: (input: OrderInput) =>
    api<{ message: string; order: Order }>("/orders", { method: "POST", body: input }),
  update: (id: number, input: Partial<OrderInput>) =>
    api<{ message: string; order: Order }>(`/orders/${id}`, { method: "PATCH", body: input }),
  remove: (id: number) => api<{ message: string }>(`/orders/${id}`, { method: "DELETE" }),
};

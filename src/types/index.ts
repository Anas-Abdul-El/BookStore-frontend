export type Role = "customer" | "admin";

export interface User {
  id: number;
  name: string;
  email: string;
  role: Role;
}

export interface Book {
  id: number;
  title: string;
  author: string;
  isbn: string | null;
  genre: string | null;
  price: number;
  stock: number;
  published_year: number | null;
  created_at: string;
  updated_at: string;
}

export const ORDER_STATUSES = ["pending", "paid", "shipped", "delivered", "cancelled"] as const;
export type OrderStatus = (typeof ORDER_STATUSES)[number];

export interface Order {
  id: number;
  book_id: number | null; // null: entered by an admin, not tied to stock
  customer_name: string;
  customer_email: string;
  item_name: string;
  quantity: number;
  total_price: number;
  status: OrderStatus;
  created_at: string;
  updated_at: string;
}

export interface Pagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

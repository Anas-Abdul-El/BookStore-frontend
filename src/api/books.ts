import type { Book, Pagination } from "../types/index.ts";
import { api } from "./client.ts";

export interface BookInput {
  title: string;
  author: string;
  isbn?: string | null;
  genre?: string | null;
  price: number;
  stock?: number;
  published_year?: number | null;
}

export const booksApi = {
  list: (query: { page?: number; limit?: number; search?: string } = {}) =>
    api<{ books: Book[]; pagination: Pagination }>("/books", { query }),
  get: (id: number | string) => api<{ book: Book }>(`/books/${id}`),
  create: (input: BookInput) =>
    api<{ message: string; book: Book }>("/books", { method: "POST", body: input }),
  update: (id: number, input: Partial<BookInput>) =>
    api<{ message: string; book: Book }>(`/books/${id}`, { method: "PATCH", body: input }),
  remove: (id: number) => api<{ message: string }>(`/books/${id}`, { method: "DELETE" }),
};

import type { User } from "../types/index.ts";
import { api } from "./client.ts";

export interface RegisterInput {
  name: string;
  email: string;
  password: string;
}

export const authApi = {
  register: (input: RegisterInput) =>
    api<{ message: string; user: User }>("/auth/register", { method: "POST", body: input }),
  login: (email: string, password: string) =>
    api<{ message: string; token: string; user: User }>("/auth/login", {
      method: "POST",
      body: { email, password },
    }),
  logout: () => api<{ message: string }>("/auth/logout", { method: "POST" }),
};

# Bookstore frontend

React + Vite + Tailwind CSS v4 + React Router prototype for the bookstore Express API (`../backend`).

## Run

```bash
# 1. backend (port 3000, CORS allows http://localhost:5173)
cd ../backend && pnpm exec tsx src/index.ts

# 2. frontend (port 5173)
cp .env.example .env   # VITE_API_URL=http://localhost:3000/api
pnpm install
pnpm dev
```

Promote a user to admin with `pnpm make-admin` in the backend to see the admin pages.

## Structure

```
src/
  api/          fetch client (Bearer token, error parsing) + books/orders/auth calls
  context/      AuthContext (token + user in localStorage)
  components/   shared UI: Layout, Navbar, ProtectedRoute, Modal, FormField, Pagination…
  pages/
    Home/         HomePage, Hero, LatestBooks
    Books/        BooksPage, BookGrid, BookCard, BookCover, SearchBar
    BookDetails/  BookDetailsPage, BookInfo
    Login/        LoginPage, LoginForm, AuthCard
    Register/     RegisterPage, RegisterForm
    AdminBooks/   AdminBooksPage, BookTable, BookFormModal     (admin only)
    AdminOrders/  AdminOrdersPage, OrderTable, OrderFormModal,  (admin only)
                  StatusFilter, StatusBadge
    NotFound/     NotFoundPage
```

## Routes

| Path | Page | Access |
| --- | --- | --- |
| `/` | Home | public |
| `/books` | Catalogue with search + pagination | public |
| `/books/:id` | Book details | public |
| `/login`, `/register` | Auth | guests |
| `/admin/books` | Create / edit / delete books | admin |
| `/admin/orders` | Create / edit / delete / filter orders | admin |

import { Route, Routes } from "react-router-dom";
import Layout from "./components/Layout.tsx";
import ProtectedRoute, { GuestRoute } from "./components/ProtectedRoute.tsx";
import AdminBooksPage from "./pages/AdminBooks/AdminBooksPage.tsx";
import AdminOrdersPage from "./pages/AdminOrders/AdminOrdersPage.tsx";
import OrderDetailsPage from "./pages/AdminOrders/OrderDetailsPage.tsx";
import BookDetailsPage from "./pages/BookDetails/BookDetailsPage.tsx";
import BooksPage from "./pages/Books/BooksPage.tsx";
import HomePage from "./pages/Home/HomePage.tsx";
import MyOrdersPage from "./pages/MyOrders/MyOrdersPage.tsx";
import LoginPage from "./pages/Login/LoginPage.tsx";
import NotFoundPage from "./pages/NotFound/NotFoundPage.tsx";
import RegisterPage from "./pages/Register/RegisterPage.tsx";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/books" element={<BooksPage />} />
        <Route path="/books/:id" element={<BookDetailsPage />} />
        <Route element={<ProtectedRoute />}>
          <Route path="/orders" element={<MyOrdersPage />} />
        </Route>
        <Route path="/admin" element={<ProtectedRoute role="admin" />}>
          <Route path="books" element={<AdminBooksPage />} />
          <Route path="orders" element={<AdminOrdersPage />} />
          <Route path="orders/:id" element={<OrderDetailsPage />} />
        </Route>
        <Route element={<GuestRoute />}>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
        </Route>
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}

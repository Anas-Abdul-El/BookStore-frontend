import { Route, Routes } from "react-router-dom";
import Layout from "./components/Layout.tsx";
import { GuestRoute } from "./components/ProtectedRoute.tsx";
import BookDetailsPage from "./pages/BookDetails/BookDetailsPage.tsx";
import BooksPage from "./pages/Books/BooksPage.tsx";
import HomePage from "./pages/Home/HomePage.tsx";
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
        <Route element={<GuestRoute />}>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
        </Route>
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}

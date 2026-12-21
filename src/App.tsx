import { Route, Routes } from "react-router-dom";
import Layout from "./components/Layout.tsx";
import { GuestRoute } from "./components/ProtectedRoute.tsx";
import LoginPage from "./pages/Login/LoginPage.tsx";
import NotFoundPage from "./pages/NotFound/NotFoundPage.tsx";
import RegisterPage from "./pages/Register/RegisterPage.tsx";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route element={<GuestRoute />}>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
        </Route>
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}

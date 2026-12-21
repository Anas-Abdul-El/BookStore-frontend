import { Route, Routes } from "react-router-dom";
import Layout from "./components/Layout.tsx";
import NotFoundPage from "./pages/NotFound/NotFoundPage.tsx";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}

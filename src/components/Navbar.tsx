import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.tsx";

export const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  `rounded-md px-3 py-2 text-sm font-medium transition-colors ${
    isActive ? "bg-stone-200 text-ink" : "text-stone-600 hover:text-ink"
  }`;

export default function Navbar() {
  const { user, isAdmin, logout } = useAuth();
  const navigate = useNavigate();

  async function handleLogout() {
    await logout();
    navigate("/");
  }

  return (
    <header className="border-b border-stone-200 bg-paper/90 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link to="/" className="font-serif text-xl font-bold text-ink">
          Bookstore
        </Link>
        <div className="flex flex-wrap items-center gap-1">
          <NavLink to="/" end className={navLinkClass}>
            Home
          </NavLink>
          <NavLink to="/books" className={navLinkClass}>
            Books
          </NavLink>
          {user && (
            <NavLink to="/orders" end className={navLinkClass}>
              My orders
            </NavLink>
          )}
          {isAdmin && (
            <>
              <NavLink to="/admin/books" className={navLinkClass}>
                Manage books
              </NavLink>
              <NavLink to="/admin/orders" className={navLinkClass}>
                Orders
              </NavLink>
            </>
          )}
          {user ? (
            <>
              <span className="ml-2 hidden text-sm text-stone-500 sm:inline">
                {user.name}
                {isAdmin && <span className="ml-1 rounded bg-accent/10 px-1.5 py-0.5 text-xs text-accent">admin</span>}
              </span>
              <button onClick={handleLogout} className="ml-2 rounded-md px-3 py-2 text-sm font-medium text-stone-600 hover:text-ink">
                Log out
              </button>
            </>
          ) : (
            <>
              <NavLink to="/login" className={navLinkClass}>
                Log in
              </NavLink>
              <Link to="/register" className="ml-1 rounded-lg bg-accent px-3 py-2 text-sm font-medium text-white hover:bg-accent-dark">
                Sign up
              </Link>
            </>
          )}
        </div>
      </nav>
    </header>
  );
}

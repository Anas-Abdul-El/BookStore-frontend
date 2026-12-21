import { Link, NavLink } from "react-router-dom";

export const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  `rounded-md px-3 py-2 text-sm font-medium transition-colors ${
    isActive ? "bg-stone-200 text-ink" : "text-stone-600 hover:text-ink"
  }`;

export default function Navbar() {
  return (
    <header className="border-b border-stone-200 bg-paper/90 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link to="/" className="font-serif text-xl font-bold text-ink">
          Bookstore
        </Link>
        <div className="flex items-center gap-1">
          <NavLink to="/" end className={navLinkClass}>
            Home
          </NavLink>
        </div>
      </nav>
    </header>
  );
}

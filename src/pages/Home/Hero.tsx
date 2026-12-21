import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext.tsx";

export default function Hero() {
  const { user } = useAuth();
  return (
    <section className="grid items-center gap-10 py-10 md:grid-cols-2">
      <div>
        <p className="text-sm font-semibold uppercase tracking-widest text-accent">Independent bookstore</p>
        <h1 className="mt-3 font-serif text-4xl font-bold leading-tight sm:text-5xl">
          Find your next favourite book.
        </h1>
        <p className="mt-4 max-w-md text-stone-600">
          Browse our catalogue of fiction, non-fiction and everything in between, with live stock and prices.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link to="/books" className="rounded-lg bg-accent px-5 py-2.5 text-sm font-medium text-white hover:bg-accent-dark">
            Browse books
          </Link>
          {!user && (
            <Link to="/register" className="rounded-lg border border-stone-300 bg-white px-5 py-2.5 text-sm font-medium hover:bg-stone-100">
              Create account
            </Link>
          )}
        </div>
      </div>
      <div aria-hidden className="relative hidden h-72 md:block">
        <div className="absolute left-10 top-6 h-60 w-40 -rotate-6 rounded-md bg-gradient-to-br from-emerald-700 to-teal-900 shadow-xl" />
        <div className="absolute left-40 top-0 h-64 w-44 rotate-3 rounded-md bg-gradient-to-br from-amber-700 to-orange-900 shadow-xl" />
        <div className="absolute left-72 top-10 h-56 w-36 rotate-12 rounded-md bg-gradient-to-br from-sky-700 to-indigo-900 shadow-xl" />
      </div>
    </section>
  );
}

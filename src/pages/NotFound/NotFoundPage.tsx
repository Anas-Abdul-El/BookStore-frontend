import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <div className="py-24 text-center">
      <p className="font-serif text-6xl font-bold text-accent">404</p>
      <h1 className="mt-4 text-xl font-semibold">Page not found</h1>
      <Link to="/" className="mt-6 inline-block text-accent hover:underline">
        Back to home
      </Link>
    </div>
  );
}

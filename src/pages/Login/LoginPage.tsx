import { Link, useLocation, useNavigate } from "react-router-dom";
import AuthCard from "./AuthCard.tsx";
import LoginForm from "./LoginForm.tsx";

export default function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const state = location.state as { from?: string; registered?: boolean } | null;

  return (
    <AuthCard title="Welcome back" subtitle="Sign in to your bookstore account.">
      {state?.registered && (
        <p className="mb-4 rounded-lg bg-green-50 px-4 py-3 text-sm text-green-700">
          Account created. You can sign in now.
        </p>
      )}
      <LoginForm onSuccess={() => navigate(state?.from ?? "/", { replace: true })} />
      <p className="mt-6 text-center text-sm text-stone-600">
        No account?{" "}
        <Link to="/register" className="font-medium text-accent hover:underline">
          Create one
        </Link>
      </p>
    </AuthCard>
  );
}

import { Link, useNavigate } from "react-router-dom";
import AuthCard from "../Login/AuthCard.tsx";
import RegisterForm from "./RegisterForm.tsx";

export default function RegisterPage() {
  const navigate = useNavigate();
  return (
    <AuthCard title="Create an account" subtitle="Join to browse and track books.">
      <RegisterForm onSuccess={() => navigate("/login", { state: { registered: true } })} />
      <p className="mt-6 text-center text-sm text-stone-600">
        Already have an account?{" "}
        <Link to="/login" className="font-medium text-accent hover:underline">
          Sign in
        </Link>
      </p>
    </AuthCard>
  );
}

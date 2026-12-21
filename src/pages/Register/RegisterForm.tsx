import { useState, type ChangeEvent, type FormEvent } from "react";
import { authApi } from "../../api/auth.ts";
import { ApiError, type FieldErrors } from "../../api/client.ts";
import Button from "../../components/Button.tsx";
import ErrorAlert from "../../components/ErrorAlert.tsx";
import FormField from "../../components/FormField.tsx";

export default function RegisterForm({ onSuccess }: { onSuccess: () => void }) {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [loading, setLoading] = useState(false);

  const update = (key: keyof typeof form) => (e: ChangeEvent<HTMLInputElement>) =>
    setForm((f) => ({ ...f, [key]: e.target.value }));

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setFieldErrors({});
    try {
      await authApi.register(form);
      onSuccess();
    } catch (err) {
      if (err instanceof ApiError) {
        setError(err.message);
        setFieldErrors(err.fieldErrors);
      } else setError("Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      <ErrorAlert message={error} />
      <FormField label="Name" name="name" autoComplete="name" required
        value={form.name} onChange={update("name")} error={fieldErrors.name} />
      <FormField label="Email" name="email" type="email" autoComplete="email" required
        value={form.email} onChange={update("email")} error={fieldErrors.email} />
      <FormField label="Password" name="password" type="password" autoComplete="new-password" required
        minLength={8} placeholder="At least 8 characters"
        value={form.password} onChange={update("password")} error={fieldErrors.password} />
      <Button type="submit" disabled={loading} className="w-full">
        {loading ? "Creating account…" : "Create account"}
      </Button>
    </form>
  );
}

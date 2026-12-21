import type { InputHTMLAttributes } from "react";

interface Props extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string[] | undefined;
}

export const inputClass =
  "w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm shadow-sm outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/20";

export default function FormField({ label, error, id, ...props }: Props) {
  const fieldId = id ?? props.name;
  return (
    <div className="space-y-1">
      <label htmlFor={fieldId} className="block text-sm font-medium text-stone-700">
        {label}
      </label>
      <input id={fieldId} className={inputClass} aria-invalid={!!error?.length} {...props} />
      {error?.map((msg) => (
        <p key={msg} className="text-xs text-red-600">
          {msg}
        </p>
      ))}
    </div>
  );
}

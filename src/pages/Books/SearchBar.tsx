import { useEffect, useState, type FormEvent } from "react";
import { inputClass } from "../../components/FormField.tsx";

export default function SearchBar({ value, onSearch }: { value: string; onSearch: (q: string) => void }) {
  const [text, setText] = useState(value);
  useEffect(() => setText(value), [value]);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    onSearch(text.trim());
  }

  return (
    <form onSubmit={handleSubmit} className="flex gap-2" role="search">
      <input
        type="search"
        placeholder="Search by title or author…"
        aria-label="Search books"
        className={inputClass}
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <button type="submit" className="rounded-lg bg-ink px-4 py-2 text-sm font-medium text-white hover:bg-stone-800">
        Search
      </button>
    </form>
  );
}

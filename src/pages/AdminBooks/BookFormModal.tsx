import { useState, type ChangeEvent, type FormEvent } from "react";
import { booksApi, type BookInput } from "../../api/books.ts";
import { ApiError, type FieldErrors } from "../../api/client.ts";
import Button from "../../components/Button.tsx";
import ErrorAlert from "../../components/ErrorAlert.tsx";
import FormField from "../../components/FormField.tsx";
import Modal from "../../components/Modal.tsx";
import type { Book } from "../../types/index.ts";

interface Props {
  book: Book | null; // null = create a new book
  onClose: () => void;
  onSaved: () => void;
}

function toForm(book: Book | null) {
  return {
    title: book?.title ?? "",
    author: book?.author ?? "",
    isbn: book?.isbn ?? "",
    genre: book?.genre ?? "",
    price: book ? String(book.price) : "",
    stock: book ? String(book.stock) : "0",
    published_year: book?.published_year ? String(book.published_year) : "",
  };
}

// Empty optional fields become null so the backend clears them.
function toInput(form: ReturnType<typeof toForm>): BookInput {
  return {
    title: form.title,
    author: form.author,
    isbn: form.isbn.trim() || null,
    genre: form.genre.trim() || null,
    price: Number(form.price),
    stock: Number(form.stock || 0),
    published_year: form.published_year ? Number(form.published_year) : null,
  };
}

export default function BookFormModal({ book, onClose, onSaved }: Props) {
  const [form, setForm] = useState(() => toForm(book));
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [saving, setSaving] = useState(false);

  const update = (key: keyof typeof form) => (e: ChangeEvent<HTMLInputElement>) =>
    setForm((f) => ({ ...f, [key]: e.target.value }));

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError(null);
    setFieldErrors({});
    try {
      const input = toInput(form);
      if (book) await booksApi.update(book.id, input);
      else await booksApi.create(input);
      onSaved();
      onClose();
    } catch (err) {
      setError((err as Error).message);
      if (err instanceof ApiError) setFieldErrors(err.fieldErrors);
      setSaving(false);
    }
  }

  return (
    <Modal title={book ? "Edit book" : "Add book"} onClose={onClose}>
      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        <ErrorAlert message={error} />
        <FormField label="Title" name="title" required value={form.title} onChange={update("title")} error={fieldErrors.title} />
        <FormField label="Author" name="author" required value={form.author} onChange={update("author")} error={fieldErrors.author} />
        <div className="grid grid-cols-2 gap-4">
          <FormField label="Price ($)" name="price" type="number" step="0.01" min="0" required
            value={form.price} onChange={update("price")} error={fieldErrors.price} />
          <FormField label="Stock" name="stock" type="number" step="1" min="0"
            value={form.stock} onChange={update("stock")} error={fieldErrors.stock} />
          <FormField label="Genre" name="genre" value={form.genre} onChange={update("genre")} error={fieldErrors.genre} />
          <FormField label="Published year" name="published_year" type="number" min="1000"
            value={form.published_year} onChange={update("published_year")} error={fieldErrors.published_year} />
        </div>
        <FormField label="ISBN" name="isbn" placeholder="10 or 13 digits" value={form.isbn} onChange={update("isbn")} error={fieldErrors.isbn} />
        <div className="flex justify-end gap-2 pt-2">
          <Button type="button" variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" disabled={saving}>
            {saving ? "Saving…" : book ? "Save changes" : "Add book"}
          </Button>
        </div>
      </form>
    </Modal>
  );
}

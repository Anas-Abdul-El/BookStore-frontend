import { useState } from "react";
import { booksApi } from "../../api/books.ts";
import AdminToolbar from "../../components/AdminToolbar.tsx";
import Button from "../../components/Button.tsx";
import ConfirmDialog from "../../components/ConfirmDialog.tsx";
import ErrorAlert from "../../components/ErrorAlert.tsx";
import Pagination from "../../components/Pagination.tsx";
import Spinner from "../../components/Spinner.tsx";
import { useAsync } from "../../hooks/useAsync.ts";
import type { Book } from "../../types/index.ts";
import SearchBar from "../Books/SearchBar.tsx";
import BookFormModal from "./BookFormModal.tsx";
import BookTable from "./BookTable.tsx";

export default function AdminBooksPage() {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [editing, setEditing] = useState<Book | null | undefined>(undefined); // undefined = closed
  const [deleting, setDeleting] = useState<Book | null>(null);

  const { data, error, loading, reload } = useAsync(
    () => booksApi.list({ page, limit: 20, search: search || undefined }),
    [page, search],
  );

  return (
    <div>
      <AdminToolbar title="Manage books" subtitle={data ? `${data.pagination.total} books` : undefined}>
        <div className="w-72">
          <SearchBar value={search} onSearch={(q) => { setSearch(q); setPage(1); }} />
        </div>
        <Button onClick={() => setEditing(null)}>+ Add book</Button>
      </AdminToolbar>

      <ErrorAlert message={error} />
      {loading ? (
        <Spinner />
      ) : (
        data && (
          <>
            <BookTable books={data.books} onEdit={setEditing} onDelete={setDeleting} />
            <Pagination info={data.pagination} onChange={setPage} />
          </>
        )
      )}

      {editing !== undefined && (
        <BookFormModal book={editing} onClose={() => setEditing(undefined)} onSaved={reload} />
      )}
      {deleting && (
        <ConfirmDialog
          title="Delete book"
          message={`Delete “${deleting.title}”? This cannot be undone.`}
          onConfirm={async () => {
            await booksApi.remove(deleting.id);
            reload();
          }}
          onClose={() => setDeleting(null)}
        />
      )}
    </div>
  );
}

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createBook, checkIsbnExists } from "../lib/dataStore";

export default function AddBook() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    author: "",
    publisher: "",
    isbn: "",
  });
  const [errors, setErrors] = useState<{ [k: string]: string }>({});
  const [submitting, setSubmitting] = useState(false);

  function onChange<K extends keyof typeof form>(key: K, val: string) {
    setForm((f) => ({ ...f, [key]: val }));
    setErrors((e) => ({ ...e, [key]: "" }));
  }

  async function validate() {
    const e: typeof errors = {};
    if (!form.title.trim()) e.title = "This is a required field.";
    if (!form.author.trim()) e.author = "This is a required field.";
    if (!form.publisher.trim()) e.publisher = "This is a required field.";
    if (!form.isbn.trim()) e.isbn = "This is a required field.";
    else if (!/^[0-9X-]+$/.test(form.isbn))
      e.isbn = "ISBN should contain digits only.";
    else if (await checkIsbnExists(form.isbn.trim()))
      e.isbn = "A book with this ISBN already exists.";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    
    if (!(await validate())) {
      setSubmitting(false);
      return;
    }

    const { error } = await createBook({
      title: form.title.trim(),
      author: form.author.trim(),
      publisher: form.publisher.trim(),
      isbn: form.isbn.trim(),
    });

    setSubmitting(false);

    if (error) {
      alert("Error creating book: " + error);
      return;
    }

    navigate("/dashboard?toast=book-added", { replace: true });
  }

  const inputCls =
    "w-full rounded-md border px-3 py-2 outline-none focus:ring-2 focus:ring-emerald-400";
  const label = (t: string) => (
    <span className="block mb-1 text-sm text-slate-700">{t}</span>
  );

  return (
    <div className="max-w-2xl mx-auto">
      <h2 className="mb-4 text-2xl font-bold text-emerald-700">Add Book</h2>
      <form onSubmit={onSubmit} className="space-y-4">
        <label className="block">
          {label("Name")}
          <input
            value={form.title}
            onChange={(e) => onChange("title", e.target.value)}
            className={inputCls}
          />
          {errors.title && (
            <p className="mt-1 text-sm text-red-600">{errors.title}</p>
          )}
        </label>
        <label className="block">
          {label("Author")}
          <input
            value={form.author}
            onChange={(e) => onChange("author", e.target.value)}
            className={inputCls}
          />
          {errors.author && (
            <p className="mt-1 text-sm text-red-600">{errors.author}</p>
          )}
        </label>
        <label className="block">
          {label("Publisher")}
          <input
            value={form.publisher}
            onChange={(e) => onChange("publisher", e.target.value)}
            className={inputCls}
          />
          {errors.publisher && (
            <p className="mt-1 text-sm text-red-600">{errors.publisher}</p>
          )}
        </label>
        <label className="block">
          {label("ISBN")}
          <input
            value={form.isbn}
            onChange={(e) => onChange("isbn", e.target.value)}
            className={inputCls}
          />
          {errors.isbn && (
            <p className="mt-1 text-sm text-red-600">{errors.isbn}</p>
          )}
        </label>
        <div className="pt-2">
          <button
            disabled={submitting}
            className="px-4 py-2 font-semibold text-white transition-all rounded-xl bg-emerald-500 hover:bg-emerald-600 active:bg-emerald-700 disabled:opacity-60"
          >
            {submitting ? "Adding..." : "Add Book"}
          </button>
        </div>
      </form>
    </div>
  );
}

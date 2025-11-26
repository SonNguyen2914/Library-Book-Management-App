import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { fetchBooks, fetchStudents, returnBook } from "../lib/dataStore";
import type { Book, Student } from "../lib/types";

export default function ReturnBook() {
  const navigate = useNavigate();
  const [books, setBooks] = useState<Book[]>([]);
  const [students, setStudents] = useState<Student[]>([]);
  const [selectedBookId, setSelectedBookId] = useState("");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    async function loadData() {
      setLoading(true);
      const [booksData, studentsData] = await Promise.all([
        fetchBooks(),
        fetchStudents(),
      ]);
      setBooks(booksData);
      setStudents(studentsData);
      setLoading(false);
    }
    loadData();
  }, []);

  // Only show books that are currently assigned
  const assignedBooks = books.filter((b) => b.assigned_to_student_id);
  const selectedBook = books.find((b) => b.id === selectedBookId);
  const assignedStudent = students.find(
    (s) => s.id === selectedBook?.assigned_to_student_id
  );

  async function handleReturn(e: React.FormEvent) {
    e.preventDefault();
    if (!selectedBook) {
      alert("Please select a book to return.");
      return;
    }

    setSubmitting(true);
    const { error } = await returnBook(selectedBook.id);
    setSubmitting(false);

    if (error) {
      alert("Error returning book: " + error);
      return;
    }

    navigate("/dashboard?toast=book-returned", { replace: true });
  }

  if (loading) {
    return <div className="text-slate-500">Loading...</div>;
  }

  return (
    <div className="max-w-xl mx-auto">
      <h2 className="mb-6 text-2xl font-bold text-emerald-700">
        Return Book From Student
      </h2>

      <form onSubmit={handleReturn} className="space-y-6">
        <div>
          <label className="block mb-1 text-sm font-medium text-slate-700">
            Select Book
          </label>
          <select
            value={selectedBookId}
            onChange={(e) => setSelectedBookId(e.target.value)}
            className="w-full px-3 py-2 border rounded-md outline-none focus:ring-2 focus:ring-emerald-400"
          >
            <option value="">Select Book...</option>
            {assignedBooks.map((b) => (
              <option key={b.id} value={b.id}>
                {b.title}
              </option>
            ))}
          </select>

          {selectedBook && (
            <div className="mt-3 text-sm text-slate-600">
              <p>
                <strong>Book Name:</strong> {selectedBook.title}
              </p>
              <p>
                <strong>Book Author:</strong> {selectedBook.author}
              </p>
              <p>
                <strong>Book ISBN:</strong> {selectedBook.isbn}
              </p>

              {assignedStudent ? (
                <div className="mt-2">
                  <p className="font-medium text-slate-700">
                    Above book is currently assigned to the following student:
                  </p>
                  <p>
                    <strong>Student Full Name:</strong>{" "}
                    {`${assignedStudent.first_name} ${
                      assignedStudent.middle_name || ""
                    } ${assignedStudent.last_name}`}
                  </p>
                  <p>
                    <strong>Student Class:</strong> {assignedStudent.class}
                  </p>
                  <p>
                    <strong>Student ID:</strong> {assignedStudent.student_id}
                  </p>
                </div>
              ) : (
                <p className="mt-2 text-slate-500">
                  This book is not currently assigned to any student.
                </p>
              )}
            </div>
          )}
        </div>

        <div>
          <button
            disabled={submitting}
            className="w-full py-2 mt-2 font-semibold text-white transition-all rounded-xl bg-emerald-500 hover:bg-emerald-600 active:bg-emerald-700 disabled:opacity-60"
          >
            {submitting ? "Returning..." : "Return Book"}
          </button>
        </div>
      </form>
    </div>
  );
}

import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { fetchBooks, fetchStudents, issueBook } from "../lib/dataStore";
import type { Book, Student } from "../lib/types";

export default function IssueBook() {
  const navigate = useNavigate();
  const [books, setBooks] = useState<Book[]>([]);
  const [students, setStudents] = useState<Student[]>([]);
  const [selectedBookId, setSelectedBookId] = useState("");
  const [selectedStudentId, setSelectedStudentId] = useState("");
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

  const availableBooks = books.filter((b) => !b.assigned_to_student_id);
  const selectedBook = books.find((b) => b.id === selectedBookId);
  const selectedStudent = students.find((s) => s.id === selectedStudentId);

  async function handleIssue(e: React.FormEvent) {
    e.preventDefault();
    if (!selectedBookId || !selectedStudentId) {
      alert("Please select both book and student.");
      return;
    }

    setSubmitting(true);
    const { error } = await issueBook(selectedBookId, selectedStudentId);
    setSubmitting(false);

    if (error) {
      alert("Error issuing book: " + error);
      return;
    }

    navigate("/dashboard?toast=book-issued", { replace: true });
  }

  if (loading) {
    return <div className="text-slate-500">Loading...</div>;
  }

  return (
    <div className="max-w-xl mx-auto">
      <h2 className="mb-6 text-2xl font-bold text-emerald-700">
        Issue Book to Student
      </h2>
      <form onSubmit={handleIssue} className="space-y-6">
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
            {availableBooks.map((b) => (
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
            </div>
          )}
        </div>

        <div>
          <label className="block mb-1 text-sm font-medium text-slate-700">
            Select Student
          </label>
          <select
            value={selectedStudentId}
            onChange={(e) => setSelectedStudentId(e.target.value)}
            className="w-full px-3 py-2 border rounded-md outline-none focus:ring-2 focus:ring-emerald-400"
          >
            <option value="">Select Student...</option>
            {students.map((s) => (
              <option key={s.id} value={s.id}>
                {`${s.first_name} ${s.middle_name || ""} ${s.last_name}`}
              </option>
            ))}
          </select>
          {selectedStudent && (
            <div className="mt-3 text-sm text-slate-600">
              <p>
                <strong>Student Full Name:</strong>{" "}
                {`${selectedStudent.first_name} ${
                  selectedStudent.middle_name || ""
                } ${selectedStudent.last_name}`}
              </p>
              <p>
                <strong>Student Class:</strong> {selectedStudent.class}
              </p>
              <p>
                <strong>Student ID:</strong> {selectedStudent.student_id}
              </p>
            </div>
          )}
        </div>

        <div>
          <button
            disabled={submitting}
            className="w-full py-2 mt-2 font-semibold text-white transition-all rounded-xl bg-emerald-500 hover:bg-emerald-600 active:bg-emerald-700 disabled:opacity-60"
          >
            {submitting ? "Issuing..." : "Issue Book"}
          </button>
        </div>
      </form>
    </div>
  );
}

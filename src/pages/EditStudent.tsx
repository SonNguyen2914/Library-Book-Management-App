import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { fetchStudentById, updateStudent } from "../lib/dataStore";
import type { Student } from "../lib/types";

export default function EditStudent() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [student, setStudent] = useState<Student | null>(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    async function loadStudent() {
      if (!id) return;
      setLoading(true);
      const data = await fetchStudentById(id);
      setStudent(data);
      setLoading(false);
    }
    loadStudent();
  }, [id]);

  function update<K extends keyof Student>(key: K, val: Student[K]) {
    if (!student) return;
    setStudent({ ...student, [key]: val });
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!student) return;
    
    setSubmitting(true);
    const { error } = await updateStudent(student.id, {
      first_name: student.first_name,
      middle_name: student.middle_name,
      last_name: student.last_name,
      class: student.class,
      address: student.address,
      city: student.city,
      state: student.state,
      pincode: student.pincode,
      phone: student.phone,
    });
    setSubmitting(false);

    if (error) {
      alert("Error updating student: " + error);
      return;
    }

    navigate("/students?toast=student-updated", { replace: true });
  }

  if (loading) return <div className="text-slate-500">Loading…</div>;
  if (!student) return <div className="text-slate-500">Student not found</div>;

  const input =
    "w-full rounded-md border px-3 py-2 outline-none focus:ring-2 focus:ring-emerald-400";

  return (
    <div className="max-w-3xl mx-auto">
      <h2 className="mb-4 text-2xl font-bold text-emerald-700">Edit Student</h2>
      <div className="mb-3 text-sm text-slate-500">
        Student ID: <span className="font-semibold">{student.student_id}</span>
      </div>

      <form onSubmit={onSubmit} className="space-y-4">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <label className="block">
            <span className="block mb-1 text-sm">First Name</span>
            <input
              className={input}
              value={student.first_name}
              onChange={(e) => update("first_name", e.target.value)}
            />
          </label>
          <label className="block">
            <span className="block mb-1 text-sm">Middle Name</span>
            <input
              className={input}
              value={student.middle_name || ""}
              onChange={(e) => update("middle_name", e.target.value || null)}
            />
          </label>
        </div>

        <label className="block">
          <span className="block mb-1 text-sm">Last Name</span>
          <input
            className={input}
            value={student.last_name}
            onChange={(e) => update("last_name", e.target.value)}
          />
        </label>

        <label className="block">
          <span className="block mb-1 text-sm">Class</span>
          <input
            className={input}
            value={student.class}
            onChange={(e) => update("class", e.target.value)}
          />
        </label>

        <label className="block">
          <span className="block mb-1 text-sm">Address</span>
          <input
            className={input}
            value={student.address}
            onChange={(e) => update("address", e.target.value)}
          />
        </label>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <label className="block">
            <span className="block mb-1 text-sm">City</span>
            <input
              className={input}
              value={student.city}
              onChange={(e) => update("city", e.target.value)}
            />
          </label>
          <label className="block">
            <span className="block mb-1 text-sm">State</span>
            <input
              className={input}
              value={student.state}
              onChange={(e) => update("state", e.target.value)}
            />
          </label>
          <label className="block">
            <span className="block mb-1 text-sm">Pincode</span>
            <input
              className={input}
              value={student.pincode}
              onChange={(e) => update("pincode", e.target.value)}
            />
          </label>
        </div>

        <label className="block">
          <span className="block mb-1 text-sm">Phone</span>
          <input
            className={input}
            value={student.phone}
            onChange={(e) => update("phone", e.target.value)}
          />
        </label>

        <div className="pt-2">
          <button
            disabled={submitting}
            className="px-4 py-2 font-semibold text-white transition-all rounded-xl bg-emerald-500 hover:bg-emerald-600 active:bg-emerald-700 disabled:opacity-60"
          >
            {submitting ? "Updating..." : "Update Student"}
          </button>
        </div>
      </form>
    </div>
  );
}

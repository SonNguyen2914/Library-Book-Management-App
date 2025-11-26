import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createStudent } from "../lib/dataStore";

function Field({
  label,
  name,
  value,
  onChange,
  required = false,
  type = "text",
  placeholder,
  error,
}: {
  label: string;
  name: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  required?: boolean;
  type?: string;
  placeholder?: string;
  error?: string;
}) {
  return (
    <div className="flex flex-col gap-1">
      <label className="text-sm font-medium text-emerald-700">
        {label} {required && <span className="text-red-600">*</span>}
      </label>
      <input
        className={`w-full rounded-xl border px-3 py-2 outline-none focus:ring-2 ${
          error
            ? "border-red-300 focus:ring-red-300"
            : "border-gray-200 focus:ring-emerald-400"
        }`}
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
      />
      {error && <p className="text-xs leading-tight text-red-600">{error}</p>}
    </div>
  );
}

export default function AddStudent() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    first_name: "",
    middle_name: "",
    last_name: "",
    class: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
    phone: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  }

  function validate() {
    const err: Record<string, string> = {};
    if (!form.first_name.trim()) err.first_name = "First name is required";
    if (!form.last_name.trim()) err.last_name = "Last name is required";
    if (!form.class.trim()) err.class = "Class is required";
    if (!form.address.trim()) err.address = "Address is required";
    if (!form.city.trim()) err.city = "City is required";
    if (!form.state.trim()) err.state = "State is required";
    if (!form.pincode.trim()) err.pincode = "Pincode is required";
    else if (!/^\d+$/.test(form.pincode)) err.pincode = "Pincode must be numeric";
    if (!form.phone.trim()) err.phone = "Phone number is required";
    else if (!/^[0-9+\-\s()]{7,}$/.test(form.phone))
      err.phone = "Invalid phone format";
    setErrors(err);
    return Object.keys(err).length === 0;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;

    setSubmitting(true);
    const { error } = await createStudent({
      first_name: form.first_name.trim(),
      middle_name: form.middle_name.trim() || null,
      last_name: form.last_name.trim(),
      class: form.class.trim(),
      address: form.address.trim(),
      city: form.city.trim(),
      state: form.state.trim(),
      pincode: form.pincode.trim(),
      phone: form.phone.trim(),
    });
    setSubmitting(false);

    if (error) {
      alert("Error creating student: " + error);
      return;
    }

    navigate("/students?toast=student-added", { replace: true });
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold text-transparent bg-gradient-to-r from-emerald-400 via-green-500 to-lime-500 bg-clip-text">
        Add Student
      </h1>

      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 gap-4 p-6 mt-6 bg-white shadow-sm md:grid-cols-2 rounded-2xl"
      >
        <Field
          label="First Name"
          name="first_name"
          required
          value={form.first_name}
          onChange={handleChange}
          error={errors.first_name}
        />
        <Field
          label="Middle Name"
          name="middle_name"
          value={form.middle_name}
          onChange={handleChange}
        />
        <Field
          label="Last Name"
          name="last_name"
          required
          value={form.last_name}
          onChange={handleChange}
          error={errors.last_name}
        />
        <Field
          label="Class"
          name="class"
          required
          value={form.class}
          onChange={handleChange}
          error={errors.class}
        />
        <Field
          label="Address"
          name="address"
          required
          value={form.address}
          onChange={handleChange}
          error={errors.address}
        />
        <Field
          label="City"
          name="city"
          required
          value={form.city}
          onChange={handleChange}
          error={errors.city}
        />
        <Field
          label="State"
          name="state"
          required
          value={form.state}
          onChange={handleChange}
          error={errors.state}
        />
        <Field
          label="Pincode"
          name="pincode"
          required
          value={form.pincode}
          onChange={handleChange}
          error={errors.pincode}
        />
        <Field
          label="Phone"
          name="phone"
          required
          value={form.phone}
          onChange={handleChange}
          error={errors.phone}
        />

        <div className="flex gap-3 pt-2 md:col-span-2">
          <button
            type="submit"
            disabled={submitting}
            className="rounded-2xl px-5 py-2.5 text-white bg-emerald-500 hover:bg-emerald-600 active:bg-emerald-700 transition focus:outline-none focus:ring-2 focus:ring-emerald-400 disabled:opacity-60"
          >
            {submitting ? "Adding..." : "Add Student"}
          </button>
          <button
            type="button"
            onClick={() => navigate("/students")}
            className="rounded-2xl px-5 py-2.5 border border-gray-200 hover:bg-emerald-50 text-emerald-700 transition"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}

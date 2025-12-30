import { FaUserPlus } from "react-icons/fa";
import { useState } from "react";

export default function AddCustomer() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    status: "",
  });

  const handleSubmit = async () => {
    if (!form.name || !form.email || !form.status) return;

    try {
      await fetch("http://localhost:5000/api/customers", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: JSON.stringify(form),
      });

      setForm({ name: "", email: "", status: "" });
      alert("Customer added");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <>
      <div className="min-h-[calc(100vh-120px)] flex items-center justify-center">
        <div className="w-full max-w-xl bg-white rounded-2xl shadow-lg overflow-hidden">
          {/* HEADER */}
          <div className="bg-linear-to-r from-indigo-700 to-sky-600 p-6 text-white">
            <div className="flex items-center gap-3 text-xl font-semibold">
              <FaUserPlus /> Add New Customer
            </div>
            <p className="text-sm opacity-90 mt-1">
              Create and manage customer information
            </p>
          </div>

          {/* FORM */}
          <div className="p-6 space-y-5">
            <div>
              <label className="block text-sm font-medium mb-1">
                Customer Name
              </label>
              <input
                className="input"
                placeholder="John Doe"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">
                Email Address
              </label>
              <input
                className="input"
                placeholder="john@company.com"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Status</label>
              <select
                className="input"
                value={form.status}
                onChange={(e) => setForm({ ...form, status: e.target.value })}
              >
                <option value="">Select Status</option>
                <option>New</option>
                <option>Contacted</option>
                <option>In Progress</option>
                <option>Closed</option>
              </select>
            </div>

            <button onClick={handleSubmit} className="btn-primary w-full mt-2">
              Save Customer
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

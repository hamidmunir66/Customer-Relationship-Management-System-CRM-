import { FaUserShield } from "react-icons/fa";
import { useState } from "react";

export default function AddTeamMember() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    role: "",
  });

  const handleSubmit = async () => {
    if (!form.name || !form.email || !form.role) return;

    try {
      await fetch("http://localhost:5000/api/team", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: JSON.stringify(form),
      });

      setForm({ name: "", email: "", role: "" });
      alert("Team member added");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <>
      <div className="min-h-[calc(100vh-120px)] flex items-center justify-center">
        <div className="w-full max-w-xl bg-white rounded-2xl shadow-lg overflow-hidden">
          <div className="bg-linear-to-r from-indigo-700 to-emerald-600 p-6 text-white">
            <div className="flex items-center gap-3 text-xl font-semibold">
              <FaUserShield /> Add Team Member
            </div>
            <p className="text-sm opacity-90 mt-1">
              Assign roles and manage access
            </p>
          </div>

          <div className="p-6 space-y-5">
            <div>
              <label className="block text-sm font-medium mb-1">
                Full Name
              </label>
              <input
                className="input"
                placeholder="Jane Smith"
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
                placeholder="jane@company.com"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Role</label>
              <select
                className="input"
                value={form.role}
                onChange={(e) => setForm({ ...form, role: e.target.value })}
              >
                <option value="">Select Role</option>
                <option>Admin</option>
                <option>CRM Manager</option>
                <option>Team Member</option>
              </select>
            </div>

            <button onClick={handleSubmit} className="btn-primary w-full mt-2">
              Add Team Member
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

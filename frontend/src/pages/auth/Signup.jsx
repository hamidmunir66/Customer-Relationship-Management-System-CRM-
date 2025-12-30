import { Link, useNavigate } from "react-router-dom";
import { FaBuilding } from "react-icons/fa";
import { useEffect, useState } from "react";

export default function Signup() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "team",
  });

  const [error, setError] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) navigate("/dashboard");
  }, [navigate]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
  };

  const handleSignup = async () => {
    if (!form.name || !form.email || !form.password) {
      setError("All fields are required");
      return;
    }

    if (!form.email.includes("@")) {
      setError("Please enter a valid email");
      return;
    }

    if (form.password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.message || "Signup failed");
        return;
      }

      localStorage.setItem("token", data.token);
      localStorage.setItem(
        "user",
        JSON.stringify({ name: data.name, role: data.role })
      );

      navigate("/dashboard");
    } catch {
      setError("Server error");
    }
  };

  return (
    <>
      <div className="min-h-screen grid grid-cols-1 md:grid-cols-2">
        <div className="hidden md:flex flex-col justify-between p-12 text-white bg-linear-to-br from-indigo-600 via-sky-500 to-emerald-400">
          <div className="flex items-center gap-3 text-2xl font-bold">
            <FaBuilding /> CRM Pro
          </div>
          <div>
            <h1 className="text-4xl font-bold mb-4">Join your CRM workspace</h1>
            <p className="text-lg opacity-90">
              Collaborate with your team and manage customers efficiently.
            </p>
          </div>
        </div>

        <div className="flex items-center justify-center bg-slate-50 px-6">
          <div className="w-full max-w-md bg-white p-8 rounded-xl shadow-lg">
            <h2 className="text-3xl font-bold mb-2">Create Account</h2>
            <p className="text-slate-500 mb-6">Get started with CRM Pro</p>

            {error && (
              <div className="bg-red-100 text-red-600 text-sm p-2 rounded mb-4">
                {error}
              </div>
            )}

            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              className="w-full mb-4 px-4 py-2 border rounded-lg"
              placeholder="Full Name"
            />

            <input
              name="email"
              value={form.email}
              onChange={handleChange}
              className="w-full mb-4 px-4 py-2 border rounded-lg"
              placeholder="Email Address"
            />

            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              className="w-full mb-4 px-4 py-2 border rounded-lg"
              placeholder="Password"
            />

            <select
              name="role"
              value={form.role}
              onChange={handleChange}
              className="w-full mb-6 px-4 py-2 border rounded-lg"
            >
              <option value="admin">Admin</option>
              <option value="manager">CRM Manager</option>
              <option value="team">Team Member</option>
            </select>

            <button
              onClick={handleSignup}
              className="w-full bg-indigo-700 hover:bg-indigo-800 text-white py-2 rounded-lg font-semibold"
            >
              Create Account
            </button>

            <p className="text-sm text-center mt-6">
              Already have an account?{" "}
              <Link to="/" className="text-indigo-600 font-medium">
                Sign In
              </Link>
            </p>
          </div>
        </div>
      </div>
    </>
  );
}

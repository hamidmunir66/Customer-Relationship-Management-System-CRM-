import { Link, useNavigate } from "react-router-dom";
import { FaBuilding } from "react-icons/fa";
import { useEffect, useState } from "react";

export default function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) navigate("/dashboard");
  }, []);

  const handleLogin = async () => {
    if (!email || !password) {
      setError("Email and password are required");
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.message || "Login failed");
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
            <h1 className="text-4xl font-bold mb-4">
              Welcome back to your CRM workspace
            </h1>
            <p className="text-lg opacity-90">
              Manage customers, collaborate with your team, and grow faster.
            </p>
          </div>
        </div>

        <div className="flex items-center justify-center bg-slate-50 px-6">
          <div className="w-full max-w-md bg-white p-8 rounded-xl shadow-lg">
            <h2 className="text-3xl font-bold mb-2">Sign In</h2>
            <p className="text-slate-500 mb-6">
              Enter your credentials to access your account
            </p>

            {error && (
              <div className="bg-red-100 text-red-600 text-sm p-2 rounded mb-4">
                {error}
              </div>
            )}

            <input
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setError("");
              }}
              className="w-full mb-4 px-4 py-2 border rounded-lg"
              placeholder="Email Address"
            />

            <input
              type="password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setError("");
              }}
              className="w-full mb-6 px-4 py-2 border rounded-lg"
              placeholder="Password"
            />

            <button
              onClick={handleLogin}
              className="w-full bg-indigo-700 hover:bg-indigo-800 text-white py-2 rounded-lg font-semibold"
            >
              Sign In
            </button>

            <p className="text-sm text-center mt-6">
              Don’t have an account?{" "}
              <Link to="/signup" className="text-indigo-600 font-medium">
                Sign Up
              </Link>
            </p>
          </div>
        </div>
      </div>
    </>
  );
}

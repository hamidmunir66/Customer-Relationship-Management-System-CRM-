import { PieChart, Pie, Cell } from "recharts";
import StatCard from "../components/common/StatCard";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";

const colors = ["#6366f1", "#3b82f6", "#22c55e", "#f97316"];

export default function Dashboard() {
  const [stats, setStats] = useState([]);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/customers/stats", {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        });

        const data = await res.json();
        setStats(data);
      } catch (error) {
        console.log(error);
      }
    };

    fetchStats();
  }, []);

  return (
    <>
      <div className="bg-linear-to-r from-indigo-700 to-teal-500 rounded-2xl p-8 text-white mb-8">
        <h1 className="text-3xl font-bold mb-2">
          Welcome back, John Anderson!
        </h1>
        <p className="opacity-90 mb-6">
          Here's what's happening with your customers today.
        </p>
        <div className="flex gap-4">
          <button className="bg-white text-indigo-700 px-4 py-2 rounded-lg font-medium">
            <Link to="/add-customer">+ Add Customer</Link>
          </button>
          <button className="border border-white px-4 py-2 rounded-lg">
            View Analytics
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        {stats.map((s, i) => (
          <StatCard key={i} title={s.name} value={s.value} />
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl shadow">
          <h3 className="font-semibold mb-4">Customer Status Distribution</h3>

          <PieChart width={280} height={280}>
            <Pie data={stats.slice(1)} dataKey="value" outerRadius={100}>
              {stats.slice(1).map((_, i) => (
                <Cell key={i} fill={colors[i]} />
              ))}
            </Pie>
          </PieChart>
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <h3 className="font-semibold mb-4">Recent Activity</h3>
          <ul className="space-y-4 text-sm">
            <li>Customer status updated</li>
            <li>New customer added</li>
            <li>Follow-up scheduled</li>
          </ul>
        </div>
      </div>
    </>
  );
}

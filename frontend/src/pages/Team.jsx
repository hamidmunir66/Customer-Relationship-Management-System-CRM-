import { useEffect, useState } from "react";
import { isAdmin } from "../utils/auth";
import { Link } from "react-router-dom";

export default function Team() {
  const [team, setTeam] = useState([]);

  useEffect(() => {
    let isMounted = true;

    const fetchTeam = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/team", {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        });

        if (!res.ok) throw new Error("Failed to fetch team");

        const data = await res.json();
        if (isMounted) setTeam(data);
      } catch (error) {
        console.log(error);
      }
    };

    fetchTeam();

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <>
      <div className="bg-white p-6 rounded-xl shadow">
        <div className="flex justify-between mb-6">
          <h2 className="text-xl font-bold">Team Members</h2>
          {isAdmin() && (
            <Link to='/add-team-member' className="btn-primary">
              + Add Member
            </Link>
          )}
        </div>

        {team.map((m) => (
          <div
            key={m._id}
            className="flex justify-between border-b py-3 last:border-none"
          >
            <span className="font-medium">{m.name}</span>
            <span className="text-slate-500">{m.role}</span>
          </div>
        ))}

        {team.length === 0 && (
          <p className="text-slate-400 text-sm text-center py-6">
            No team members found
          </p>
        )}
      </div>
    </>
  );
}

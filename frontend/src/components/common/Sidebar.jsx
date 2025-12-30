import {
  FaChartPie,
  FaUsers,
  FaUserFriends,
  FaCog,
  FaChartBar,
  FaPlus,
} from "react-icons/fa";
import { NavLink } from "react-router-dom";
import { isAdmin } from "../../utils/auth.js";

export default function Sidebar() {
  const navClass = ({ isActive }) =>
    `flex items-center gap-3 px-4 py-3 rounded-lg transition ${
      isActive
        ? "bg-indigo-700 text-white"
        : "text-slate-600 hover:bg-slate-100"
    }`;

  return (
    <div className="w-64 bg-white min-h-screen p-6 border-r">
      <h1 className="text-2xl font-bold text-indigo-700 mb-10">CRM Pro</h1>

      <nav className="space-y-2 text-sm">
        <NavLink to="/dashboard" className={navClass}>
          <FaChartPie /> Dashboard
        </NavLink>

        <NavLink to="/customers" className={navClass}>
          <FaUsers /> Customers
        </NavLink>

        <NavLink to="/team" className={navClass}>
          <FaUserFriends /> Team Members
        </NavLink>

        {isAdmin() && (
          <NavLink to="/add-team-member" className={navClass}>
            <FaPlus /> Add Team Member
          </NavLink>
        )}

        <NavLink to="/analytics" className={navClass}>
          <FaChartBar /> Analytics
        </NavLink>

        <NavLink to="/settings" className={navClass}>
          <FaCog /> Settings
        </NavLink>
      </nav>
    </div>
  );
}

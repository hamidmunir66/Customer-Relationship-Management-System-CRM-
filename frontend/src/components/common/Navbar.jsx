import { FaBell, FaSearch, FaSignOutAlt, FaSignInAlt } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { isAuthenticated, getUser } from "../../utils/auth";

export default function Navbar() {
  const navigate = useNavigate();
  const user = getUser();
  const loggedIn = isAuthenticated();

  const logout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <div className="bg-white px-6 py-4 flex justify-between items-center border-b">
      {/* SEARCH */}
      <div className="flex items-center gap-4 w-1/2">
        <div className="flex items-center gap-2 px-3 py-2 border rounded-lg w-full">
          <FaSearch className="text-slate-400" />
          <input
            className="w-full outline-none text-sm"
            placeholder="Search customers, team members..."
            disabled={!loggedIn}
          />
        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className="flex items-center gap-6">
        {loggedIn && <FaBell className="text-slate-500 cursor-pointer" />}

        {!loggedIn ? (
          <button
            onClick={() => navigate("/")}
            className="flex items-center gap-2 px-4 py-2 text-sm bg-indigo-700 text-white rounded-lg hover:bg-indigo-800"
          >
            <FaSignInAlt /> Sign In
          </button>
        ) : (
          <>
            <div className="text-sm text-right">
              <p className="font-medium">{user?.name}</p>
              <p className="text-slate-400 capitalize">{user?.role}</p>
            </div>

            <FaSignOutAlt
              onClick={logout}
              className="text-slate-500 cursor-pointer"
            />
          </>
        )}
      </div>
    </div>
  );
}

import { useContext } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useContext(AuthContext);

  return (
    <div className="bg-white shadow px-6 py-4 flex justify-between items-center">
      <Link to="/" className="text-xl font-bold text-blue-600">
        Bright City 🌆
      </Link>

      <div className="flex gap-4 items-center">
        <Link to="/create" className="text-sm font-semibold text-gray-700">
          Raise Issue
        </Link>

        {!user ? (
          <>
            <Link to="/login" className="text-sm font-semibold text-blue-600">
              Login
            </Link>
            <Link to="/register" className="text-sm font-semibold text-blue-600">
              Register
            </Link>
          </>
        ) : (
          <>
            <span className="text-sm text-gray-700">
              {user.name} ({user.role})
            </span>
            <button
              onClick={logout}
              className="bg-red-500 text-white px-3 py-1 rounded"
            >
              Logout
            </button>
          </>
        )}
      </div>
    </div>
  );
}

import { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  // ✅ Works even if you are in another page
  const scrollToResolved = () => {
    navigate("/");

    setTimeout(() => {
      const el = document.getElementById("resolved");
      console.log("Resolved element:", el);

      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      }
    }, 300);
  };

  return (
    <div className="sticky top-0 z-[9999]">
      <div className="bg-black/30 border-b border-white/10 backdrop-blur-xl">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <Link to="/" className="text-white font-extrabold text-lg">
            🌆 Bright City
          </Link>

          <div className="flex items-center gap-4">
            {/* ✅ USER can raise issue */}
            {user?.role === "user" && (
              <Link
                to="/create"
                className="text-white/90 hover:text-white text-sm font-semibold"
              >
                Raise Issue
              </Link>
            )}

            {!user ? (
              <>
                {/* ✅ Statistics Page */}
                <Link
                  to="/statistics"
                  className="text-white/90 hover:text-white text-sm font-semibold"
                >
                  Statistics
                </Link>

                {/* ✅ Scroll button */}
                <button
                  type="button"
                  onClick={scrollToResolved}
                  className="text-white/90 hover:text-white text-sm font-semibold"
                >
                  Resolved Problems
                </button>

                <Link
                  to="/login"
                  className="text-white/90 hover:text-white text-sm font-semibold"
                >
                  Login
                </Link>

                <Link
                  to="/register"
                  className="px-4 py-2 rounded-xl bg-white text-black font-semibold hover:scale-[1.03] transition"
                >
                  Register
                </Link>
              </>
            ) : (
              <>
                <span className="text-xs text-white/80 hidden md:block">
                  {user.name} • {user.role}
                </span>

                {user.role === "officer" && (
                  <Link
                    to="/officer"
                    className="text-white/90 hover:text-white text-sm font-semibold"
                  >
                    Officer
                  </Link>
                )}

                {user.role === "user" && (
                  <Link
                    to="/user"
                    className="text-white/90 hover:text-white text-sm font-semibold"
                  >
                    User
                  </Link>
                )}

                <button
                  onClick={handleLogout}
                  className="px-4 py-2 rounded-xl bg-red-500 text-white font-semibold hover:scale-[1.03] transition"
                >
                  Logout
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
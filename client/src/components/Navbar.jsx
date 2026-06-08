import { useEffect, useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import api from "../api/axios";

function Navbar() {
  const [isLogged, setIsLogged] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();   // 👈 add this

  useEffect(() => {
    const checkAuth = async () => {
      try {
        await api.get("/auth/me");
        setIsLogged(true);
      } catch {
        setIsLogged(false);
      }
    };

    checkAuth();
  }, [location]);   // 👈 run on route change

  const logout = async () => {
    await api.post("/auth/logout");
    setIsLogged(false);
    navigate("/");
  };

  return (
    <nav className="bg-gray-950 border-b border-gray-800 shadow-lg">
      <div className="max-w-6xl mx-auto px-6 py-3 flex justify-between items-center">

        <Link to="/dashboard" className="text-xl font-bold text-blue-400">
          HuffmanTool
        </Link>

        <div className="flex items-center space-x-4">

          <Link to="/overview" className="px-4 py-1.5 rounded-lg text-gray-300 hover:text-white hover:bg-gray-800 transition">
            Technical Architecture
          </Link>

          {isLogged && (
            <Link to="/dashboard" className="px-4 py-1.5 rounded-lg text-gray-300 hover:text-white hover:bg-gray-800 transition">
              Dashboard
            </Link>
          )}

          {!isLogged ? (
            <>
              <Link to="/" className="px-4 py-1.5 rounded-lg text-gray-300 hover:text-white hover:bg-gray-800 transition">
                Login
              </Link>

              <Link to="/register" className="px-4 py-1.5 rounded-lg text-gray-300 hover:text-white hover:bg-gray-800 transition">
                Register
              </Link>
            </>
          ) : (
            <button
              onClick={logout}
              className="px-4 py-1.5 rounded-lg text-gray-300 hover:text-white hover:bg-gray-800 transition"
            >
              Logout
            </button>
          )}

        </div>
      </div>
    </nav>
  );
}

export default Navbar;
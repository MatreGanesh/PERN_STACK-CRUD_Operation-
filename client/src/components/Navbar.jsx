import React from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

export default function Navbar({ user, setUser }) {
  const navigate = useNavigate();

  const handleLogout = async () => {
    await axios.post("/api/auth/logout");
    setUser(null);
    navigate("/");
  };

  return (
    <>
      <nav className="bg-gray-800 text-white ">
        <div className="max-w-6xl mx-auto p-4 flex justify-between items-center">
          <Link to={"/"} className="font-bold">
            PERN Todo
          </Link>

          <div>
            {user ? (
              <div className="flex items-center gap-3">
                <p className="text-sm font-semibold">
                  Welcome, <span className="text-xs">{user.name}!</span>
                </p>
                <button
                  onClick={handleLogout}
                  className="bg-red-500 font-semibold text-sm px-3 py-1 rounded cursor-pointer"
                >
                  Logout
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link
                  to={"/login"}
                  className="px-3 py-1 bg-green-500 cursor-pointer rounded"
                >
                  Login
                </Link>
                <Link
                  to={"/register"}
                  className="px-3 py-1 bg-green-500 cursor-pointer rounded"
                >
                  Register
                </Link>
              </div>
            )}
          </div>
        </div>
      </nav>
    </>
  );
}

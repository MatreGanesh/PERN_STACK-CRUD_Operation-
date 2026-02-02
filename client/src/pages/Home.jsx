import React from "react";
import { Link } from "react-router-dom";

export default function Home({ user, error }) {
  return (
    <div className="min-h-[80vh] flex justify-center items-center">
      <div>
        {error && <p className="text-red-500">{error}</p>}
        {user ? (
          <div>
            <h2 className="text-2xl font-bold mb-4 text-gray-800">
              Welcome, {user.name}!
            </h2>
            <p>Email: {user.email}</p>
          </div>
        ) : (
          <div className="space-y-3">
            <h2 className="text-2xl font-semibold">
              Please login in or Register.
            </h2>
            <div className="space-x-2">
              <Link
                to={"/login"}
                className="px-3 py-2 bg-blue-400 text-white rounded"
              >
                Login
              </Link>
              <Link
                to={"/register"}
                className="px-3 py-2 bg-gray-400 text-white rounded"
              >
                Register
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

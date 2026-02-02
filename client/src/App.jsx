import React, { useState, useEffect } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import axios from "axios";
import NotFound from "./components/NotFound";
import InputTodo from "./components/InputTodo";
import ListTodo from "./components/ListTodo";

axios.defaults.withCredentials = true;

export default function App() {
  const [user, setUser] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await axios.get("/api/auth/me");
        setUser(res.data);
        console.log(res.data);
      } catch (err) {
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, []);

  if (loading) {
    return (
      <div className="bg-gray-900 min-h-screen text-white">
        <h1 className="animate-bounce">Loading...</h1>
      </div>
    );
  }

  return (
    <>
      <Router>
        <Navbar user={user} setUser={setUser} />
        <Routes>
          <Route
            path="/"
            element={
              user ? (
                <div className="space-y-5">
                  <InputTodo />
                  <ListTodo />
                </div>
              ) : (
                <Home error={error} user={user} />
              )
            }
          />
          <Route
            path="/login"
            element={user ? <Navigate to={"/"} /> : <Login setUser={setUser} />}
          />
          <Route path="/register" element={<Register setUser={setUser} />} />
          <Route path="/*" element={<NotFound />} />
        </Routes>
      </Router>
    </>
  );
}

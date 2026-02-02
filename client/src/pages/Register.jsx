import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function Register({ setUser }) {
  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("/api/auth/register", form);
      setUser(res.data.user);
      navigate("/");
    } catch (error) {
      console.log(error);
      setError("Registration Failed! please try agian later.");
    }
  };

  return (
    <>
      <div className="flex justify-center items-center min-h-[80vh] p-4">
        <div className="w-full max-w-lg">
          <form
            onSubmit={handleSubmit}
            className="bg-white p-6 rounded-md shadow-md "
          >
            <h2 className="text-center text-2xl mb-4 uppercase font-semibold text-gray-600">
              Login
            </h2>
            {error && <p className="text-red-500 mb-4">{error}</p>}
            <input
              type="text"
              placeholder="Usename"
              className="border p-2 w-full my-3 rounded-md placeholder:font-semibold"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
            <input
              type="email"
              placeholder="email"
              className="border p-2 w-full my-3 rounded-md placeholder:font-semibold"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
            <input
              type="password"
              placeholder="password"
              className="border p-2 w-full my-3 rounded-md placeholder:font-semibold"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
            />

            <button className="border px-4 py-1 bg-blue-400 text-white font-semibold w-full my-3 cursor-pointer rounded-sm">
              Register
            </button>
          </form>
        </div>
      </div>
    </>
  );
}

import React, { useState } from "react";

export default function InputTodo() {
  const [description, setDescription] = useState("");
  const [error, setError] = useState(""); // state for error message

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (description.trim() === "") {
      setError("Please fill the field");
      // Clear the error after 2 seconds
      setTimeout(() => {
        setError("");
      }, 2000);
      return;
    }

    try {
      const body = { description };
      const response = await fetch("http://localhost:5000/api/todo/todos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      setDescription(""); // clear input
      setError(""); // clear error
      window.location = "/"; // or better: refresh parent state

      console.log(response);
    } catch (err) {
      console.error(err.message);
    }
  };

  return (
    <div className="max-h-screen flex flex-col items-center justify-start">
      <h1 className="text-2xl mt-5 text-center">Pern Todo List</h1>

      <form onSubmit={handleSubmit} className="mt-5">
        <div className="flex justify-center">
          <input
            type="text"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-64 border border-gray-400 rounded-l px-4 py-2 focus:outline-none"
          />
          <button
            type="submit"
            className="border border-gray-500 px-4 py-2 rounded-r bg-green-500 text-white hover:bg-green-600"
          >
            Add
          </button>
        </div>
        {/* Error message */}
        {error && <p className="text-red-500 mt-2">{error}</p>}
      </form>
    </div>
  );
}

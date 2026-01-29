import React, { useEffect, useState } from "react";

export default function EditTodo({ todo, isModalOpen, closeModal }) {
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");

  // Update local state whenever todo changes
  useEffect(() => {
    if (todo) setDescription(todo.description);
  }, [todo]);

  // Edit description function
  const updateDescription = async () => {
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
      const response = await fetch(
        `http://localhost:5000/todos/${todo.todo_id}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(body),
        },
      );
      // console.log(response);
      closeModal(); // Close modal after updating
    } catch (err) {
      console.error(err);
    }
  };

  if (!isModalOpen) return null; // Don’t render anything if modal is closed

  return (
    <div
      className="fixed inset-0 flex items-center justify-center z-50 border"
      onClick={closeModal} // Close when clicking outside modal
    >
      <div
        className="bg-white rounded-lg shadow-lg w-[500px] max-w-full p-6 relative border border-blue-400"
        onClick={(e) => e.stopPropagation()} // Prevent close on inner click
      >
        <h2 className="text-xl font-semibold mb-4">Edit Todo</h2>

        <div className="border-y border-blue-300 my-4">
          {/* Input */}
          <input
            type="text"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Update your todo..."
            className="w-full border border-gray-300 rounded px-3 py-2 my-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          {/* Error message */}
          {error && <p className="text-red-500 mt-2">{error}</p>}
        </div>

        {/* Save Button */}
        <div className="flex justify-end gap-2">
          <button
            onClick={closeModal}
            className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
          >
            Cancel
          </button>
          <button
            onClick={updateDescription} // only triggers on click
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
}

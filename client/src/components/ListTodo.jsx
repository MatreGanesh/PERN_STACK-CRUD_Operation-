import React, { useEffect, useState } from "react";
import EditTodo from "./EditTodo";

export default function ListTodo() {
  const [todos, setTodos] = useState([]);
  const [editingTodo, setEditingTodo] = useState(null); // State for the todo being edited
  const [isModalOpen, setIsModalOpen] = useState(false); // State for modal visibility

  //Get all todos
  const getTodos = async () => {
    try {
      const response = await fetch("http://localhost:5000/api/todo/todos");
      const jsonData = await response.json();
      setTodos(jsonData);
      // console.log(jsonData);
    } catch (err) {
      console.error(err.message);
    }
  };

  useEffect(() => {
    getTodos();
  }, []);

  // Delete Todo function
  const deleteTodo = async (id) => {
    try {
      await fetch(`http://localhost:5000/api/todo/todos/${id}`, {
        method: "DELETE",
      });

      setTodos(todos.filter((todo) => todo.todo_id !== id));
    } catch (err) {
      console.error(err.message);
    }
  };

  // Open the Edit modal
  const handleEditModal = (todo) => {
    setEditingTodo(todo); // Set the todo to edit
    setIsModalOpen(true); // Open modal
  };

  // Close the Edit modal
  const closeModal = () => {
    setEditingTodo(null);
    setIsModalOpen(false);
    getTodos(); // Refresh the list after edit
  };

  return (
    <>
      <div>
        <h1 className="text-center text-2xl mt-4">List Todos</h1>

        <div className="mt-4 max-h-[500px] overflow-y-auto">
          <table className="w-3/4 max-w-3xl mx-auto border border-gray-300 text-center">
            <thead className="bg-gray-200 sticky top-0 z-10">
              <tr>
                <th className="border px-4 py-2">ID</th>
                <th className="border px-4 py-2">Description</th>
                <th className="border px-4 py-2">Actions</th>
              </tr>
            </thead>

            <tbody>
              {todos.length > 0 ? (
                todos.map((todo, index) => (
                  <tr key={todo.todo_id} className="hover:bg-gray-100">
                    <td className="border px-4 py-2">{index + 1}</td>
                    <td className="border px-4 py-2">{todo.description}</td>
                    <td className="border px-4 py-2 space-x-2">
                      <button
                        onClick={() => handleEditModal(todo)}
                        className="bg-blue-500 text-white px-3 py-1 rounded"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => deleteTodo(todo.todo_id)}
                        className="bg-red-500 text-white px-3 py-1 rounded"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={3} className="text-center font-bold py-4">
                    Data not found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Render modal only when open */}
      {isModalOpen && editingTodo && (
        <EditTodo
          todo={editingTodo}
          closeModal={closeModal}
          isModalOpen={isModalOpen}
        />
      )}
    </>
  );
}

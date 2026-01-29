import React from "react";
import InputTodo from "./components/InputTodo";
import ListTodo from "./components/ListTodo";

export default function App() {
  return (
    <>
      <div className="space-y-5">
        <InputTodo />
        <ListTodo />
      </div>
    </>
  );
}

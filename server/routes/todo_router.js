const express = require("express");
const pool = require("../db/db_todo");

const router = express.Router();

// Create a todo
router.post("/todos", async (req, res) => {
  try {
    const { description } = req.body;
    console.log(description);
    const newTodo = await pool.query(
      "INSERT INTO todo (description) VALUES($1) RETURNING *",
      [description],
    );

    res.json(newTodo.rows[0]);
  } catch (err) {
    console.log(err.message);
  }
});

//Get all todos
router.get("/todos", async (req, res) => {
  try {
    const getAllTodos = await pool.query("SELECT * FROM todo");

    res.json(getAllTodos.rows);
  } catch (err) {
    console.log(err.message);
  }
});

//Get a specific todo
router.get("/todos/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const todo = await pool.query("SELECT * FROM todo WHERE todo_id = $1", [
      id,
    ]);

    res.json(todo.rows[0]);
    // console.log(todo.rows[0]);
  } catch (err) {
    console.log(err.message);
  }
});

//Update a todo
router.put("/todos/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { description } = req.body;
    const updateTodo = await pool.query(
      "UPDATE todo SET description = $1 WHERE todo_id = $2",
      [description, id],
    );

    res.json("Todo was updated!");
  } catch (err) {
    console.log(err);
  }
});

//Delete a todo
router.delete("/todos/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const deleteTodo = await pool.query("DELETE FROM todo WHERE todo_id = $1", [
      id,
    ]);

    res.json("Todo was deleted!");
  } catch (err) {
    console.log(err);
  }
});

module.exports = router;

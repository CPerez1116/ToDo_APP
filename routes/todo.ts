// Import Express and the todo controller functions
import express from "express";
import * as todoController from "../controllers/todosController";

// Create a new router instance
const router = express.Router();

// POST /todos - Add a new todo
// Expects a JSON body with { text: "your todo text" }
router.post("/", todoController.addTodo);

// GET /todos - Fetch all todos
router.get("/", todoController.getTodos);

// GET /todos/:id - Fetch a single todo by its ID
router.get("/:id", todoController.getTodo);

// PATCH /todos/:id - Update the text of a specific todo by ID
// Expects a JSON body with { text: "updated text" }
router.patch("/:id", todoController.updateTodo);

// DELETE /todos/:id - Delete a specific todo by ID
router.delete("/:id", todoController.removeTodo);

// Export the router to be used in app.ts
export default router;

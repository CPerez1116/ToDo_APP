// Define a TypeScript interface for a Todo item
// Each todo has a numeric ID and some text
interface Todo {
  id: number;
  text: string;
}

// This is the in-memory list of todos (our fake "database")
let TODOS: Todo[] = [];

// Function to add a new todo
export function addTodo(text: string) {
  // Create a new todo with a random ID and the provided text
  const newTodo = { id: Math.floor(Math.random() * 10), text };
  // Add the new todo to the list
  TODOS.push(newTodo);
  // No need to return anything
  return;
}

// Function to get a single todo by its ID
export function getTodo(id: number) {
  // Find the todo with the matching ID
  const todo = TODOS.find((t) => t.id === id);
  // If not found, throw an error
  if (!todo) {
    throw new Error("Todo not found!");
  }
  // Return the found todo
  return todo;
}

// Function to get all todos
export function getTodos() {
  // Just return the entire list
  return TODOS;
}

// Function to remove a todo by ID
export function removeTodo(id: number) {
  // Filter out the todo with the matching ID
  TODOS = TODOS.filter((t) => t.id !== id);
}

// Function to update the text of a specific todo
export function updateTodo(id: number, text: string) {
  // First, find the todo by ID (or throw an error if not found)
  const todo = getTodo(id);
  // Update the text
  todo.text = text;
  // Return the updated todo
  return todo;
}

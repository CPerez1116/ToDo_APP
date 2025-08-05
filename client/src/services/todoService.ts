// Import axios, a popular HTTP client to make requests to the backend API
import axios from "axios";

// Base URL for the backend API endpoint related to todos
const API_URL = "http://localhost:3000/todos";

// Function to get the list of todos from the backend
// Returns a promise with the HTTP GET response
export const getTodos = () => axios.get(API_URL);

// Function to add a new todo by sending a POST request with the todo text
// Takes 'text' as a parameter and sends it in the request body
export const addTodo = (text: string) => axios.post(API_URL, { text });

// Function to delete a todo by id by sending a DELETE request to the backend
// Takes 'id' as a parameter and appends it to the URL
export const deleteTodo = (id: number) => axios.delete(`${API_URL}/${id}`);

// Function to update (save edited) todo text by sending a PATCH request
// Takes 'id' of the todo and the updated 'text' to send in the request body
export const saveEditedTodo = (id: number, text: string) =>
  axios.patch(`${API_URL}/${id}`, { text });

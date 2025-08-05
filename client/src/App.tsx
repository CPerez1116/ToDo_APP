// Import React hooks: useEffect to run code when component loads,
// useState to store and update component state.
import { useEffect, useState } from "react";

// Import API functions from the service file to interact with the backend.
import {
  getTodos,
  addTodo,
  deleteTodo,
  saveEditedTodo,
} from "./services/todoService";

// Import MUI components for UI building.
import {
  Container,
  Typography,
  TextField,
  Button,
  List,
  ListItem,
  ListItemText,
  IconButton,
} from "@mui/material";

// Import icons from MUI icons library to use in buttons.
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import SaveIcon from "@mui/icons-material/Save";
import CancelIcon from "@mui/icons-material/Cancel";

// Box is a flexible layout component from MUI for spacing and arrangement.
import Box from "@mui/material/Box";

// Define the shape of a Todo item using a TypeScript interface.
interface Todo {
  id: number; // Unique identifier for each todo
  text: string; // The text content of the todo
}

function App() {
  // STATE HOOKS

  // Store the list of todos fetched from backend
  const [todos, setTodos] = useState<Todo[]>([]);

  // Store the current value typed in the input field for adding a new todo
  const [newTodo, setNewTodo] = useState("");

  // Store the id of the todo currently being edited (or null if none)
  const [editingId, setEditingId] = useState<number | null>(null);

  // Store the current edited text input value when editing a todo
  const [editedtext, setEditedText] = useState("");

  // useEffect runs once on component load to fetch existing todos
  useEffect(() => {
    fetchTodos();
  }, []);

  // Fetch todos from the backend API and update the todos state
  const fetchTodos = async () => {
    const res = await getTodos(); // Call backend API to get todos
    setTodos(res.data.todos); // Update state with the returned todos
  };

  // Called when "Add" button clicked
  // Sends the new todo to backend, clears input, then refreshes list
  const handleAdd = async () => {
    if (!newTodo.trim()) return; // Ignore if input is empty or spaces only
    await addTodo(newTodo); // Call backend to add new todo
    setNewTodo(""); // Clear the input field
    fetchTodos(); // Refresh the list to show the new todo
  };

  // Called when "Delete" button clicked on a todo
  // Sends delete request to backend, then refreshes list
  const handleDelete = async (id: number) => {
    await deleteTodo(id); // Call backend to delete todo by id
    fetchTodos(); // Refresh the list after deletion
  };

  // Called when "Edit" button clicked on a todo
  // Sets editing mode for that todo and pre-fills input with current text
  const handleEdit = (todo: Todo) => {
    setEditingId(todo.id); // Store id of todo being edited
    setEditedText(todo.text); // Set input field to current todo text
  };

  // Called when "Save" button clicked after editing
  // Sends updated todo text to backend and refreshes list
  const handleSave = async (id: number) => {
    await saveEditedTodo(id, editedtext); // Call backend to update todo
    setEditingId(null); // Exit editing mode
    setEditedText(""); // Clear edited text state
    fetchTodos(); // Refresh the list to show changes
  };

  return (
    // Container adds padding and centers content on the page
    <Container sx={{ mt: 4 }}>
      {/* Title of the app */}
      <Typography variant="h3" gutterBottom>
        Todo App
      </Typography>

      {/* Section for adding a new todo */}
      {/* Box used for layout: horizontal flexbox with gap and margin */}
      <Box display="flex" gap={2} mb={3}>
        {/* Input field for typing new todo text */}
        <TextField
          value={newTodo} // Controlled input value from state
          onChange={(e) => setNewTodo(e.target.value)} // Update state on change
          placeholder="New todo..." // Placeholder text
          fullWidth // Take full width of container
          variant="outlined" // Material UI outlined style
        />
        {/* Add button triggers handleAdd function */}
        <Button variant="contained" onClick={handleAdd}>
          Add
        </Button>
      </Box>

      {/* List of todos */}
      <List>
        {todos.map((todo) => (
          // Each todo is a ListItem with horizontal layout
          <ListItem
            key={todo.id} // Unique key for React list rendering
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            {/* Check if current todo is being edited */}
            {editingId === todo.id ? (
              // Editing mode: show input and Save/Cancel buttons
              <>
                <TextField
                  value={editedtext} // Controlled input value for edited text
                  onChange={(e) => setEditedText(e.target.value)} // Update on change
                  size="small"
                  fullWidth
                  sx={{ mr: 2 }} // Margin right for spacing
                />
                {/* Save button calls handleSave to update todo */}
                <IconButton color="primary" onClick={() => handleSave(todo.id)}>
                  <SaveIcon />
                </IconButton>
                {/* Cancel button exits edit mode without saving */}
                <IconButton color="error" onClick={() => setEditingId(null)}>
                  <CancelIcon />
                </IconButton>
              </>
            ) : (
              // Display mode: show todo text with Edit/Delete buttons
              <>
                <ListItemText primary={todo.text} /> {/* Display todo text */}
                <Box>
                  {/* Edit button enters editing mode */}
                  <IconButton color="primary" onClick={() => handleEdit(todo)}>
                    <EditIcon />
                  </IconButton>
                  {/* Delete button deletes the todo */}
                  <IconButton
                    color="error"
                    onClick={() => handleDelete(todo.id)}
                  >
                    <DeleteIcon />
                  </IconButton>
                </Box>
              </>
            )}
          </ListItem>
        ))}
      </List>
    </Container>
  );
}

export default App;

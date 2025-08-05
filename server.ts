// Import the Express app from the app.ts file
import app from "./app";

// Define the port number your server will listen on
const PORT = 3000;

// Start the server and listen for incoming requests on the specified port
app.listen(PORT, () => {
  // This callback runs once the server has started successfully
  console.log(`Server is running on http://localhost:${PORT}`);
});

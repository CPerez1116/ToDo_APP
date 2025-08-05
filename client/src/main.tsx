// Import StrictMode from React to help highlight potential problems in an app during development
import { StrictMode } from "react";

// Import createRoot from react-dom/client to create a root for rendering React components (React 18+ way)
import { createRoot } from "react-dom/client";

// Import global CSS styles for the app
import "./index.css";

// Import the main App component, which is the root component of the React app
import App from "./App.tsx";

// Create a root React node by selecting the HTML element with id 'root'
// The exclamation mark (!) tells TypeScript this element definitely exists (non-null assertion)
const root = createRoot(document.getElementById("root")!);

// Render the App component inside StrictMode to enable extra checks and warnings during development
root.render(
  <StrictMode>
    <App />
  </StrictMode>
);

import express from "express";
import cors from "cors";
import todoRoutes from "./routes/todo";

const app = express();

app.use(cors());
app.use(express.json());
app.use("/todos", todoRoutes);

app.get("/", (req, res) => {
  res.send("Welcome to the Todo API!");
});
export default app;

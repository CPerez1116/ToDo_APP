import { Request, Response } from "express";
import * as TodoModel from "../models/todoModel";

// Reads a new todo's text from the request body.
// Calls the model's addTodo() to create the todo.
// Sends a JSON response confirming the addition.
export const addTodo = (req: Request, res: Response) => {
  const added = TodoModel.addTodo(req.body.text);
  res.json({ message: "Todo added!", todo: added });
};

// Calls getTodos() from the model to get all todos. Responds with list.
export const getTodos = (req: Request, res: Response) => {
  const todos = TodoModel.getTodos();
  res.json({ todos });
};

// Reads the id from the request's URL parameters.
// Looks up the todo and responds with it.
export const getTodo = (req: Request, res: Response) => {
  const todo = TodoModel.getTodo(+req.body.id);
  res.json({ todo });
};

// Gets the todo ID from the URL and the new text from the request body.
// Updates the todo using the model and responds with the updated item.
export const updateTodo = (req: Request, res: Response) => {
  const update = TodoModel.updateTodo(+req.params.id, req.body.text);
  res.json({ message: "Todo updated!", todo: update });
};

// Gets the ID from the URL.
// Deletes the todo and sends a confirmation message.
export const removeTodo = (req: Request, res: Response) => {
  const remove = TodoModel.removeTodo(+req.params.id);
  res.json({ message: "Todo deleted!" });
};

require("dotenv").config();

const dns = require("dns");
dns.setServers(["8.8.8.8", "1.1.1.1"]);
const express = require("express");   // tool for building a server
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();                 // create the app
app.use(cors());           // lets the React app call this server
app.use(express.json());   // reads JSON sent in requests

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.log(err.message));

app.get("/", (req, res) => res.send("Server is working"));

// 1. Define what a task looks like
const Task = mongoose.model("Task", new mongoose.Schema({
  title: { type: String, required: true },
  completed: { type: Boolean, default: false },
}));

// 2. GET: view all tasks
app.get("/tasks", async (req, res) => {
  const tasks = await Task.find();
  res.json(tasks);
});

// 3. POST: add a task
app.post("/tasks", async (req, res) => {
  const task = await Task.create({ title: req.body.title });
  res.status(201).json(task);
});

// 4. PUT: toggle complete / not complete
app.put("/tasks/:id", async (req, res) => {
  const task = await Task.findById(req.params.id);
  task.completed = !task.completed;
  await task.save();
  res.json(task);
});

// 5. DELETE: remove a task
app.delete("/tasks/:id", async (req, res) => {
  await Task.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Running on port ${PORT}`));
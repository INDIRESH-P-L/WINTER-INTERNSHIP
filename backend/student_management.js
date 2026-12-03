import express from "express";
import mongoose from "mongoose";
import studentRoute from "./studentRoute.js";
import userRoute from "./userRoute.js";

const app = express();

// Read JSON body from requests
app.use(express.json());

// Home route
app.get("/", (req, res) => {
  res.send("Welcome to Student Management");
});

// Routes
app.use("/students", studentRoute);
app.use("/users", userRoute);

// Connect to MongoDB and start server
mongoose
  .connect("mongodb://127.0.0.1:27017/student_management")
  .then(() => {
    console.log("MongoDB connected");
    app.listen(3000, () => {
      console.log("Server running on http://localhost:3000");
    });
  })
  .catch((err) => {
    console.log("Connection error:", err.message);
  });

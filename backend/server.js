import dotenv from "dotenv";
dotenv.config();
import path from "path";
import express from "express"
import cookieParser from "cookie-parser";

import authRoutes from "./routes/auth.routes.js"
import messageRoutes from './routes/message.routes.js'
import userRoutes from "./routes/users.routes.js"

import { connectDB } from "./db/db.js"

import { app, server } from "./socket/socket.service.js";

const PORT = process.env.PORT || 5000;

app.use(express.json());
app.use(cookieParser());

app.use("/api/auth", authRoutes);
app.use("/api/message", messageRoutes);
app.use("/api/users", userRoutes);

const __dirname = path.resolve();
app.use(express.static(path.join(__dirname, "frontend/dist")));


app.use((req, res, next) => {
  if (req.path.startsWith('/api/')) {
    return next();
  }
  res.sendFile(path.join(__dirname, "frontend", "dist", "index.html"));
});

// app.get("*", (req, res) => {
//   res.sendFile(path.join(__dirname, "frontend", "dist", "index.html"));
// });


server.listen(PORT, () => {
  connectDB().then(
    () => console.log(`Server is running on port ${PORT}`)
  ).catch(
    (error) => console.log("Error while connecting to DB in server", error)
  )
});

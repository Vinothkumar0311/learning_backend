import express from "express";
import bodyParser from "body-parser";
import cors from "cors";
import courseRoutes from "./routes/courseRoutes.js";
import userRoutes from "./routes/userRoutes.js";

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Mock Auth Middleware (replace with Firebase Auth JWT later)
app.use((req, res, next) => {
  // Simulating logged-in user
  // TODO: Replace with Firebase Auth decoding
  req.user = { id: "admin@demo.com", role: "admin" }; // or role: "student"
  next();
});

app.use("/courses", courseRoutes);
app.use("/users", userRoutes);

const PORT = 5080;
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));

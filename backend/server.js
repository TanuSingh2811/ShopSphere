// -------------------- IMPORTS --------------------
import dotenv from "dotenv";
import express from "express";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";

import connectDB from "./config/db.js";
import cartRouter from "./routes/cartRouter.js";
import productRouter from "./routes/productRouter.js";
import userRouter from "./routes/userRouter.js";
import orderRouter from "./routes/orderRouter.js";

// -------------------- ENV CONFIG --------------------
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// ✅ Load .env from backend folder
dotenv.config({ path: path.join(__dirname, ".env") });

// -------------------- INIT APP --------------------
const app = express();
const PORT = process.env.PORT || 4000;

// -------------------- MIDDLEWARE --------------------
app.use(express.json());
app.use(cors());

// -------------------- API ROUTES --------------------
app.use("/api/cart", cartRouter);
app.use("/api/product", productRouter);
app.use("/api/user", userRouter);
app.use("/api/order", orderRouter);

// -------------------- FRONTEND STATIC FILES --------------------
// Go up one level (from backend → project root) then into frontend/dist
const frontendPath = path.join(__dirname, "../frontend/dist");

app.use(express.static(frontendPath));

// ❗ Non-API routes -> frontend
app.get("*", (req, res) => {
  res.sendFile(path.join(frontendPath, "index.html"));
});

// -------------------- CONNECT DB & START SERVER --------------------
connectDB();

app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));

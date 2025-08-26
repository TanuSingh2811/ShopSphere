// -------------------- IMPORTS --------------------
import dotenv from "dotenv";
dotenv.config(); // 🔹 MUST be at the very top

import express from "express";
import cors from "cors";
import path from "path";

import connectDB from "./config/db.js";
import cartRouter from "./routes/cartRouter.js";
import productRouter from "./routes/productRouter.js";
import userRouter from "./routes/userRouter.js";
import orderRouter from "./routes/orderRouter.js";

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
const __dirname = path.resolve();
app.use(express.static(path.join(__dirname, "/frontend/dist")));

app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "frontend", "dist", "index.html"));
});

// -------------------- CONNECT DB & START SERVER --------------------
connectDB();

// Debug: check that env vars are loaded
console.log("Stripe Key Loaded:", process.env.STRIPE_SECRET_KEY ? "Yes" : "No");

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

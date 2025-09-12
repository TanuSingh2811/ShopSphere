// -------------------- IMPORTS --------------------
import dotenv from "dotenv";
import express from "express";
import cors from "cors";

import connectDB from "./config/db.js";
import cartRouter from "./routes/cartRouter.js";
import productRouter from "./routes/productRouter.js";
import userRouter from "./routes/userRouter.js";
import orderRouter from "./routes/orderRouter.js";

// -------------------- ENV CONFIG --------------------
dotenv.config(); // Load env variables from backend folder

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

// -------------------- CONNECT DB & START SERVER --------------------
connectDB()
  .then(() => {
    app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));
  })
  .catch((err) => {
    console.error("Failed to connect DB:", err);
    process.exit(1);
  });

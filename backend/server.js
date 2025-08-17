import express from "express";
import cors from "cors";
import "dotenv/config";
import connectDB from "./config/mongodb.js";
import connectCloudinary from "./config/cloudinary.js";

import userRouter from "./routes/userRoute.js";
import productRouter from "./routes/productRoute.js";
import cartRouter from "./routes/cartRoute.js";
import orderRouter from "./routes/orderRoute.js";

// app config
const app = express();
const port = process.env.PORT || 4000;
connectDB();
connectCloudinary();

// ✅ CORS setup
app.use(cors({
  origin: [
    "https://shop-sphere-fullstack-n9fd.vercel.app",    // old admin
    "https://shop-sphere-fullstack-2xtw.vercel.app",    // new admin
    "https://shop-sphere-kysy.vercel.app"               // main frontend
  ],
  methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true
}));

// middleware
app.use(express.json());

// api endpoint
app.use("/api/user", userRouter);
app.use("/api/product", productRouter);
app.use("/api/cart", cartRouter);
app.use("/api/order", orderRouter);

app.get("/", (req, res) => {
  res.send("working");
});

app.listen(port, () => {
  console.log("SERVER IS RUNNING ON PORT " + port);
});

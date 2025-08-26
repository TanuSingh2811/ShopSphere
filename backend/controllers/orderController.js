import dotenv from "dotenv";
dotenv.config();
import orderModel from "../models/orderModel.js";
import userModel from "../models/userModel.js";
import Stripe from "stripe";

// -------------------- DEBUG: Check if STRIPE_SECRET_KEY is loaded --------------------
console.log("Stripe Key:", process.env.STRIPE_SECRET_KEY);

// -------------------- STRIPE INIT --------------------
if (!process.env.STRIPE_SECRET_KEY) {
  throw new Error("Stripe API key not found in environment variables!");
}

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, { apiVersion: "2022-11-15" });

const currency = "inr";
const deliveryCharge = 10;

// 🟢 COD ORDER
const placeOrder = async (req, res) => {
  try {
    const { items, amount, address } = req.body;
    const userId = req.userId;

    const orderData = {
      userId,
      items,
      address,
      amount,
      paymentMethod: "COD",
      payment: false,
      status: "Order Placed",
      date: Date.now(),
    };

    const newOrder = await orderModel.create(orderData);

    // Clear cart
    await userModel.findByIdAndUpdate(userId, { cartData: {} });

    // Respond immediately
    res.json({ success: true, message: "Order Placed Successfully", order: newOrder });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// 🔴 STRIPE ORDER
const placeOrderStripe = async (req, res) => {
  try {
    const { items, amount, address } = req.body;

    // Map line items for Stripe
    const line_items = items.map((item) => ({
      price_data: {
        currency,
        product_data: { name: item.name },
        unit_amount: item.price * 100,
      },
      quantity: item.quantity,
    }));

    // Delivery charges
    line_items.push({
      price_data: {
        currency,
        product_data: { name: "Delivery Charges" },
        unit_amount: deliveryCharge * 100,
      },
      quantity: 1,
    });

    // Create Stripe session
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items,
      mode: "payment",
      success_url: `${process.env.CLIENT_URL}/orders?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.CLIENT_URL}/cart`,
    });

    // Respond with session URL, order will be created only after payment
    res.json({ success: true, sessionUrl: session.url, sessionId: session.id, items, amount, address });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Stripe order creation failed" });
  }
};

// 🟢 VERIFY STRIPE PAYMENT
const verifyStripe = async (req, res) => {
  try {
    const { items, amount, address, sessionId } = req.body;
    const userId = req.userId;

    // Retrieve Stripe session
    const session = await stripe.checkout.sessions.retrieve(sessionId);

    if (session.payment_status === "paid") {
      // Payment success → create order in DB
      const newOrder = await orderModel.create({
        userId,
        items,
        address,
        amount: amount + deliveryCharge,
        paymentMethod: "Stripe",
        payment: true,
        stripeSessionId: session.id,
        status: "Order Placed",
        date: Date.now(),
      });

      // Clear cart
      await userModel.findByIdAndUpdate(userId, { cartData: {} });

      return res.json({ success: true, message: "Payment verified and order placed", order: newOrder });
    } else {
      return res.json({ success: false, message: "Payment not completed" });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// ADMIN: GET ALL ORDERS
const allOrders = async (req, res) => {
  try {
    const orders = await orderModel.find({});
    res.json({ success: true, orders });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: err.message });
  }
};

// USER ORDERS
const userOrders = async (req, res) => {
  try {
    const userId = req.userId;
    const orders = await orderModel.find({ userId });
    res.json({ success: true, orders });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// UPDATE ORDER STATUS (ADMIN)
const updateStatus = async (req, res) => {
  try {
    const { orderId, status } = req.body;
    await orderModel.findByIdAndUpdate(orderId, { status });
    res.json({ success: true, message: "Status Updated" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: err.message });
  }
};

export {
  placeOrder,
  placeOrderStripe,
  verifyStripe,
  allOrders,
  userOrders,
  updateStatus,
};

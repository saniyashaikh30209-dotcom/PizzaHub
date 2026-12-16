const Razorpay = require("razorpay");
const crypto = require("crypto");
const verifyAdmin = require("../middleware/authMiddleware");
const express = require("express");
const router = express.Router();

const Order = require("../models/Order");
const Cart = require("../models/Cart");
const razorpay =
  process.env.RAZORPAY_KEY_ID &&
  process.env.RAZORPAY_KEY_SECRET
    ? new Razorpay({
        key_id: process.env.RAZORPAY_KEY_ID,
        key_secret: process.env.RAZORPAY_KEY_SECRET
      })
    : null;

// Place New Order
router.post("/place", async (req, res) => {
  try {
  
    const {
  userId,
  name,
  phone,
  address,
  paymentMethod
} = req.body;

if (!["COD", "Online"].includes(paymentMethod)) {
  return res.status(400).json({
    success: false,
    message: "Invalid payment method!"
  });
}

if (paymentMethod === "Online") {
  return res.status(400).json({
    success: false,
    message: "Online payment is not configured yet!"
  });
}

    const cart = await Cart.findOne({ user: userId })
      .populate("items.pizza");

    if (!cart || cart.items.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Cart is empty!"
      });
    }

    const items = cart.items.map((item) => ({
      pizza: item.pizza._id,
      quantity: item.quantity,
      price: item.pizza.price
    }));

    const totalAmount = items.reduce(
      (total, item) => total + item.price * item.quantity,
      0
    );

    const order = await Order.create({
      user: userId,
      items,
      name,
      phone,
      address,
      totalAmount,
      paymentMethod:'COD',
      paymentStatus:'Pending'
    });

    cart.items = [];
    await cart.save();

    res.status(201).json({
      success: true,
      message: "Order placed successfully!",
      order
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});
// Get User Orders
router.get("/my-orders/:userId", async (req, res) => {
  try {
    const orders = await Order.find({
      user: req.params.userId
    })
      .populate("items.pizza")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      orders
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});
// Update Order Status
router.put("/update-status/:orderId", verifyAdmin, async (req, res) => {
  try {
    const { status } = req.body;

    const allowedStatuses = [
      "Pending",
      "Confirmed",
      "Delivered"
    ];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid order status!"
      });
    }

    const order = await Order.findByIdAndUpdate(
      req.params.orderId,
      { status },
      { new: true }
    );

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found!"
      });
    }

    res.json({
      success: true,
      message: "Order status updated successfully!",
      order
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});
// Get All Orders (Admin)
router.get("/all", verifyAdmin, async (req, res) => {
  try {
    const orders = await Order.find()
      .populate("items.pizza")
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      orders
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});
module.exports = router;
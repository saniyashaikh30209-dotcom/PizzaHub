const express = require("express");
const Cart = require("../models/Cart");
const Pizza = require("../models/Pizza");

const router = express.Router();

// Add to Cart
router.post("/add", async (req, res) => {
  try {
    const { userId, pizzaId, quantity } = req.body;

    if (!userId || !pizzaId) {
      return res.status(400).json({
        success: false,
        message: "User ID and Pizza ID are required"
      });
    }

    const pizza = await Pizza.findById(pizzaId);

    if (!pizza) {
      return res.status(404).json({
        success: false,
        message: "Pizza not found"
      });
    }

    let cart = await Cart.findOne({ user: userId });

    if (!cart) {
      cart = new Cart({
        user: userId,
        items: []
      });
    }

    const existingItem = cart.items.find(
      item => item.pizza.toString() === pizzaId
    );

    if (existingItem) {
      existingItem.quantity += Number(quantity) || 1;
    } else {
      cart.items.push({
        pizza: pizzaId,
        quantity: Number(quantity) || 1
      });
    }

    await cart.save();

    res.json({
      success: true,
      message: "Pizza added to cart!",
      cart
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to add pizza to cart"
    });
  }
});
// Get User Cart
router.get("/:userId", async (req, res) => {
  try {
    const cart = await Cart.findOne({
      user: req.params.userId
    }).populate("items.pizza");

    if (!cart) {
      return res.status(404).json({
        success: false,
        message: "Cart not found"
      });
    }

    res.json({
      success: true,
      message: "Cart fetched successfully!",
      cart
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch cart"
    });
  }
});
// Remove Pizza from Cart
router.delete("/remove", async (req, res) => {
  try {
    const { userId, pizzaId } = req.body;

    const cart = await Cart.findOne({ user: userId });

    if (!cart) {
      return res.status(404).json({
        success: false,
        message: "Cart not found"
      });
    }

    cart.items = cart.items.filter(
      item => item.pizza.toString() !== pizzaId
    );

    await cart.save();

    res.json({
      success: true,
      message: "Pizza removed from cart!",
      cart
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to remove pizza"
    });
  }
});
// Update Cart Quantity
router.put("/update", async (req, res) => {
  try {
    const { userId, pizzaId, quantity } = req.body;

    if (!userId || !pizzaId || !Number.isInteger(Number(quantity)) || Number(quantity) < 1) {
      return res.status(400).json({
        success: false,
        message: "Valid user ID, pizza ID and quantity are required"
      });
    }

    const cart = await Cart.findOne({ user: userId });

    if (!cart) {
      return res.status(404).json({
        success: false,
        message: "Cart not found"
      });
    }

    const item = cart.items.find(
      item => item.pizza.toString() === pizzaId
    );

    if (!item) {
      return res.status(404).json({
        success: false,
        message: "Pizza not found in cart"
      });
    }

    item.quantity = Number(quantity);
    await cart.save();

    res.json({
      success: true,
      message: "Cart quantity updated successfully!",
      cart
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to update cart quantity"
    });
  }
});
module.exports = router;
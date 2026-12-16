const express = require("express");
const Pizza = require("../models/Pizza");

const router = express.Router();

// Add Pizza
router.post("/add", async (req, res) => {
  try {
    const pizza = new Pizza(req.body);
    await pizza.save();

    res.status(201).json({
      success: true,
      message: "Pizza added successfully!",
      pizza
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to add pizza"
    });
  }
});

// Get All Pizzas
router.get("/", async (req, res) => {
  try {
    const pizzas = await Pizza.find();

    res.json({
      success: true,
      pizzas
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch pizzas"
    });
  }
});

module.exports = router;
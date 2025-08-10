const express = require("express");
const authMiddleware = require("../middleware/authMiddleware");
const {
  getCart,
  addToCart,
  removeFromCart,
} = require("../controller/cartController");

const router = express.Router();

// Get current user's cart
router.get("/", authMiddleware, getCart);

// Add product to cart
router.post("/", authMiddleware, addToCart);

// Remove product from cart
router.delete("/:productId", authMiddleware, removeFromCart);

module.exports = router;

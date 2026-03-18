const express = require("express");
const router = express.Router();

const {
  addToCart,
  getCart,
  updateCartItem,
  removeCartItem
} = require("../controllers/cartController");

const { protect, authorize } = require("../middlewares/authMiddleware");
const validateObjectId = require("../middlewares/validateObjectId");


// ================= CART ROUTES =================

// add item
router.post("/add", protect, authorize("user"), addToCart);

// get cart
router.get("/", protect, authorize("user"), getCart);

// update quantity
router.put("/update", protect, authorize("user"), updateCartItem);

// remove item (ObjectId validation added)
router.delete(
  "/remove/:menuItemId",
  protect,
  authorize("user"),
  validateObjectId("menuItemId"),
  removeCartItem
);

module.exports = router;
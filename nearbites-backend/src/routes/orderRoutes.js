const express = require("express");
const router = express.Router();

const {
  checkout,
  getUserOrders,
  getAllOrders,
  updateOrderStatus
} = require("../controllers/orderController");

const { protect, authorize } = require("../middlewares/authMiddleware");
const validateObjectId = require("../middlewares/validateObjectId");


// checkout
router.post("/checkout", protect, authorize("user"), checkout);

// user orders with pagination
router.get("/my-orders", protect, authorize("user"), getUserOrders);

// admin orders with pagination
router.get("/", protect, authorize("admin"), getAllOrders);

// update status
router.put(
  "/:orderId/status",
  protect,
  authorize("admin"),
  validateObjectId("orderId"),
  updateOrderStatus
);

module.exports = router;
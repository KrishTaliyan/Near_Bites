const express = require("express");
const router = express.Router();

const {
  getAvailableOrders,
  acceptOrder,
  markDelivered,
} = require("../controllers/riderController");

const { protect, authorize } = require("../middlewares/authMiddleware");


// rider sees orders
router.get("/orders", protect, authorize("rider"), getAvailableOrders);

// rider accepts order
router.put("/accept/:orderId", protect, authorize("rider"), acceptOrder);

// rider marks delivered
router.put("/delivered/:orderId", protect, authorize("rider"), markDelivered);

module.exports = router;
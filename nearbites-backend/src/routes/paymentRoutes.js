const express = require("express");
const router = express.Router();

const {
  createPaymentOrder,
  verifyPayment,
} = require("../controllers/paymentController");

const { protect, authorize } = require("../middlewares/authMiddleware");

router.post("/create-order", protect, authorize("user"), createPaymentOrder);
router.post("/verify", protect, authorize("user"), verifyPayment);

module.exports = router;
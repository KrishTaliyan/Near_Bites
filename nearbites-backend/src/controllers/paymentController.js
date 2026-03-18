const Razorpay = require("razorpay");
const crypto = require("crypto");
const Order = require("../models/Order");

const razorpay = new Razorpay({
  key_id: "YOUR_RAZORPAY_KEY",
  key_secret: "YOUR_RAZORPAY_SECRET",
});


// ================= CREATE PAYMENT ORDER =================

const createPaymentOrder = async (req, res) => {
  try {
    const { amount } = req.body;

    const options = {
      amount: amount * 100,
      currency: "INR",
      receipt: "receipt_order_" + Date.now(),
    };

    const order = await razorpay.orders.create(options);

    res.status(200).json(order);

  } catch (error) {
    res.status(500).json({ message: "Payment order failed" });
  }
};


// ================= VERIFY PAYMENT =================

const verifyPayment = async (req, res) => {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature, orderId } = req.body;

    const body = razorpay_order_id + "|" + razorpay_payment_id;

    const expectedSignature = crypto
      .createHmac("sha256", "YOUR_RAZORPAY_SECRET")
      .update(body.toString())
      .digest("hex");

    if (expectedSignature === razorpay_signature) {

      await Order.findByIdAndUpdate(orderId, {
        paymentMethod: "ONLINE",
      });

      res.status(200).json({ message: "Payment verified" });

    } else {
      res.status(400).json({ message: "Invalid signature" });
    }

  } catch (error) {
    res.status(500).json({ message: "Payment verification failed" });
  }
};

module.exports = {
  createPaymentOrder,
  verifyPayment,
};
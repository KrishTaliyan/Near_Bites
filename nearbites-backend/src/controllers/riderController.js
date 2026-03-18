const Order = require("../models/Order");


// ================= GET AVAILABLE ORDERS =================
// Rider sees orders ready for pickup

const getAvailableOrders = async (req, res) => {
  try {
    const orders = await Order.find({
      orderStatus: "PREPARING",
      rider: null,
    }).populate("user");

    res.status(200).json(orders);

  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};


// ================= ACCEPT ORDER =================

const acceptOrder = async (req, res) => {
  try {
    const riderId = req.user._id;
    const { orderId } = req.params;

    const order = await Order.findById(orderId);

    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    order.rider = riderId;
    order.orderStatus = "OUT_FOR_DELIVERY";

    await order.save();

    res.status(200).json({
      message: "Order accepted",
      order,
    });

  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};


// ================= MARK DELIVERED =================

const markDelivered = async (req, res) => {
  try {
    const { orderId } = req.params;

    const order = await Order.findById(orderId);

    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    order.orderStatus = "DELIVERED";
    order.deliveredAt = new Date();

    await order.save();

    res.status(200).json({
      message: "Order delivered",
      order,
    });

  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

module.exports = {
  getAvailableOrders,
  acceptOrder,
  markDelivered,
};
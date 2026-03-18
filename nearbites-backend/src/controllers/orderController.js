const {
  checkoutService,
  getUserOrdersService,
  getAllOrdersService,
  updateOrderStatusService,
} = require("../services/orderService");


// ================= CHECKOUT =================

const checkout = async (req, res) => {
  try {

    const order = await checkoutService(req.user._id, req.body);

    res.status(201).json({
      message: "Order placed successfully",
      order,
    });

  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};


// ================= USER ORDERS WITH PAGINATION =================

const getUserOrders = async (req, res) => {
  try {

    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;

    const data = await getUserOrdersService(req.user._id, page, limit);

    res.status(200).json(data);

  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};


// ================= ADMIN ORDERS WITH PAGINATION =================

const getAllOrders = async (req, res) => {
  try {

    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;

    const data = await getAllOrdersService(page, limit);

    res.status(200).json(data);

  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};


// ================= UPDATE STATUS =================

const updateOrderStatus = async (req, res) => {
  try {

    const order = await updateOrderStatusService(
      req.params.orderId,
      req.body.status
    );

    const io = req.app.get("io");
    if (io) {
      io.to(req.params.orderId).emit("orderStatusUpdated", order);
    }

    res.status(200).json({
      message: "Order status updated",
      order,
    });

  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};


module.exports = {
  checkout,
  getUserOrders,
  getAllOrders,
  updateOrderStatus,
};
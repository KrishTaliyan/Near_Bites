const Order = require("../models/Order");
const Cart = require("../models/Cart");
const Menu = require("../models/Menu");


// ================= CHECKOUT =================

const checkoutService = async (userId, { deliveryAddress, paymentMethod }) => {

  const cart = await Cart.findOne({ user: userId });

  if (!cart || cart.items.length === 0) {
    throw new Error("Cart is empty");
  }

  const orderItems = [];

  for (let item of cart.items) {
    const menu = await Menu.findById(item.menuItem);

    orderItems.push({
      menuItem: item.menuItem,
      quantity: item.quantity,
      price: menu.price,
    });
  }

  const order = await Order.create({
    user: userId,
    items: orderItems,
    totalAmount: cart.totalAmount,
    deliveryAddress,
    paymentMethod,
  });

  cart.items = [];
  cart.totalAmount = 0;
  await cart.save();

  return order;
};


// ================= USER ORDERS WITH PAGINATION =================

const getUserOrdersService = async (userId, page = 1, limit = 10) => {

  const skip = (page - 1) * limit;

  const orders = await Order.find({ user: userId })
    .populate("items.menuItem")
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(limit);

  const totalOrders = await Order.countDocuments({ user: userId });

  return {
    orders,
    totalPages: Math.ceil(totalOrders / limit),
    currentPage: page,
  };
};


// ================= ADMIN ORDERS WITH PAGINATION =================

const getAllOrdersService = async (page = 1, limit = 10) => {

  const skip = (page - 1) * limit;

  const orders = await Order.find()
    .populate("user")
    .populate("items.menuItem")
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(limit);

  const totalOrders = await Order.countDocuments();

  return {
    orders,
    totalPages: Math.ceil(totalOrders / limit),
    currentPage: page,
  };
};


// ================= UPDATE STATUS =================

const updateOrderStatusService = async (orderId, status) => {

  const order = await Order.findById(orderId);

  if (!order) {
    throw new Error("Order not found");
  }

  order.orderStatus = status;
  await order.save();

  return order;
};


module.exports = {
  checkoutService,
  getUserOrdersService,
  getAllOrdersService,
  updateOrderStatusService,
};
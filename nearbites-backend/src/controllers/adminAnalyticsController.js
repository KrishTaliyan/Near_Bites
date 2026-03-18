const Order = require("../models/Order");


// ================= OVERALL STATS =================

const getDashboardStats = async (req, res) => {
  try {

    const totalOrders = await Order.countDocuments();

    const revenueData = await Order.aggregate([
      {
        $group: {
          _id: null,
          totalRevenue: { $sum: "$totalAmount" }
        }
      }
    ]);

    const totalRevenue = revenueData[0]?.totalRevenue || 0;

    res.status(200).json({
      totalOrders,
      totalRevenue,
    });

  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};


// ================= TODAY REVENUE =================

const getTodayRevenue = async (req, res) => {
  try {

    const today = new Date();
    today.setHours(0,0,0,0);

    const revenue = await Order.aggregate([
      {
        $match: {
          createdAt: { $gte: today }
        }
      },
      {
        $group: {
          _id: null,
          todayRevenue: { $sum: "$totalAmount" }
        }
      }
    ]);

    res.status(200).json({
      todayRevenue: revenue[0]?.todayRevenue || 0
    });

  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};


// ================= MONTHLY REVENUE =================

const getMonthlyRevenue = async (req, res) => {
  try {

    const revenue = await Order.aggregate([
      {
        $group: {
          _id: { month: { $month: "$createdAt" } },
          revenue: { $sum: "$totalAmount" }
        }
      },
      { $sort: { "_id.month": 1 } }
    ]);

    res.status(200).json(revenue);

  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};


// ================= TOP SELLING ITEMS =================

const getTopItems = async (req, res) => {
  try {

    const items = await Order.aggregate([
      { $unwind: "$items" },
      {
        $group: {
          _id: "$items.menuItem",
          totalSold: { $sum: "$items.quantity" }
        }
      },
      { $sort: { totalSold: -1 } },
      { $limit: 5 }
    ]);

    res.status(200).json(items);

  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

module.exports = {
  getDashboardStats,
  getTodayRevenue,
  getMonthlyRevenue,
  getTopItems,
};
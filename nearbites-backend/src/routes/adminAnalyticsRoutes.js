const express = require("express");
const router = express.Router();

const {
  getDashboardStats,
  getTodayRevenue,
  getMonthlyRevenue,
  getTopItems,
} = require("../controllers/adminAnalyticsController");

const { protect, authorize } = require("../middlewares/authMiddleware");

router.get("/stats", protect, authorize("admin"), getDashboardStats);
router.get("/today-revenue", protect, authorize("admin"), getTodayRevenue);
router.get("/monthly-revenue", protect, authorize("admin"), getMonthlyRevenue);
router.get("/top-items", protect, authorize("admin"), getTopItems);

module.exports = router;
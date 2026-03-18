const express = require("express");
const router = express.Router();

const {
  getRecommendations,
  getTrendingItems,
} = require("../controllers/recommendationController");

const { protect, authorize } = require("../middlewares/authMiddleware");

// personalized suggestions
router.get("/personal", protect, authorize("user"), getRecommendations);

// trending food
router.get("/trending", getTrendingItems);

module.exports = router;
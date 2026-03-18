const express = require("express");
const router = express.Router();

const { addMenuItem, getRestaurantMenu } = require("../controllers/menuController");

const { protect, authorize } = require("../middlewares/authMiddleware");


// restaurant hi menu add kare
router.post(
  "/add",
  protect,
  authorize("restaurant"),
  addMenuItem
);


// user menu dekh sakta hai
router.get("/:restaurantId", getRestaurantMenu);

module.exports = router;
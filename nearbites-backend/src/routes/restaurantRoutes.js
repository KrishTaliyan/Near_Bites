const express = require("express");
const router = express.Router();

const {
  registerRestaurant,
  getPendingRestaurants,
  approveRestaurant,
  rejectRestaurant,
  getApprovedRestaurants,
} = require("../controllers/restaurantController");

const { protect, authorize } = require("../middlewares/authMiddleware");

// ================= USER ROUTES =================

// get all approved restaurants (for home page)
router.get("/", getApprovedRestaurants);

// restaurant signup
router.post("/register", registerRestaurant);

// ================= ADMIN ROUTES =================

// only admin can see pending restaurants
router.get(
  "/pending",
  protect,
  authorize("admin"),
  getPendingRestaurants
);

// only admin can approve
router.put(
  "/approve/:id",
  protect,
  authorize("admin"),
  approveRestaurant
);

// only admin can reject
router.delete(
  "/reject/:id",
  protect,
  authorize("admin"),
  rejectRestaurant
);

module.exports = router;
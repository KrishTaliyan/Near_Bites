const express = require("express");
const router = express.Router();

const { registerUser, loginUser } = require("../controllers/authController");
const { protect } = require("../middlewares/authMiddleware");

// 🔥 validation middleware
const validate = require("../middlewares/validateMiddleware");
const {
  registerSchema,
  loginSchema,
} = require("../utils/validators/authValidator");


// ================= AUTH ROUTES =================

// register API with validation
router.post("/register", validate(registerSchema), registerUser);

// login API with validation
router.post("/login", validate(loginSchema), loginUser);

// protected profile route
router.get("/profile", protect, (req, res) => {
  res.json({
    message: "Profile accessed",
    user: req.user,
  });
});

module.exports = router;
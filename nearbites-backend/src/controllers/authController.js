const User = require("../models/User");   // DB me user collection access
const bcrypt = require("bcryptjs");       // password hash karne ke liye
const jwt = require("jsonwebtoken");      // login ke baad token generate


// ================= REGISTER USER =================

const registerUser = async (req, res) => {
  try {
    // frontend se data aata hai
    const { name, email, password, phone } = req.body;

    // check karo email already exist toh nahi
    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    // password ko secure banane ke liye hash karenge
    const salt = await bcrypt.genSalt(10);              // salt generate
    const hashedPassword = await bcrypt.hash(password, salt); // plain → hash

    // new user DB me save
    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      phone,
    });

    // response bhejna
    res.status(201).json({
      message: "User registered successfully",
      userId: user._id,
    });

  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};



// ================= LOGIN USER =================

const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    // check karo user DB me exist karta hai ya nahi
    const user = await User.findOne({ email });

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // password compare (plain vs hashed)
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    // login success → JWT token generate
    const token = jwt.sign(
      { id: user._id, role: user.role },  // payload
      process.env.JWT_SECRET,                        // secret key (later .env me jayegi)
      { expiresIn: "7d" }                 // token validity
    );

    res.status(200).json({
      message: "Login successful",
      token,
    });

  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};


module.exports = { registerUser, loginUser };
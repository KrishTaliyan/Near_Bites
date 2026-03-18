const mongoose = require("mongoose");

// cart item schema
const cartItemSchema = new mongoose.Schema({
  menuItem: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Menu",
    required: true,
  },

  quantity: {
    type: Number,
    default: 1,
  },
});

// main cart schema
const cartSchema = new mongoose.Schema(
  {
    // kis user ka cart hai
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    // cart items list
    items: [cartItemSchema],

    // total amount
    totalAmount: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Cart", cartSchema);
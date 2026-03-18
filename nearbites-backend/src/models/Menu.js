const mongoose = require("mongoose");

// menu schema (food items)
const menuSchema = new mongoose.Schema(
  {
    // kaunsa restaurant ka item hai
    restaurant: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Restaurant",
      required: true,
    },

    // food item name
    name: {
      type: String,
      required: true,
    },

    // item description
    description: {
      type: String,
    },

    // price
    price: {
      type: Number,
      required: true,
    },

    // veg / non-veg
    category: {
      type: String,
      enum: ["veg", "nonveg"],
      required: true,
    },

    // image URL
    image: {
      type: String,
    },

    // available ya nahi
    isAvailable: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Menu", menuSchema);
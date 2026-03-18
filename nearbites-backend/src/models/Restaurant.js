const mongoose = require("mongoose");

// restaurant schema define kar rahe
const restaurantSchema = new mongoose.Schema(
  {
    // kaunsa user owner hai (user collection reference)
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    // restaurant ka naam
    restaurantName: {
      type: String,
      required: true,
    },

    // description (about restaurant / cuisine)
    description: {
      type: String,
    },

    // contact number
    phone: {
      type: String,
      required: true,
    },

    // full address
    address: {
      type: String,
      required: true,
    },

    // map location
    location: {
      lat: Number,
      lng: Number,
    },

    // delivery options (advanced structure)
    deliveryModes: {
      self: {
        type: Boolean,
        default: true,
      },
      rider: {
        type: Boolean,
        default: false,
      },
    },

    // minimum delivery charge
    minimumDeliveryCharge: {
      type: Number,
      default: 0,
    },

    // admin approval (fake restaurants block karne ke liye)
    isApproved: {
      type: Boolean,
      default: false,
    },

    // open / closed status
    isOpen: {
      type: Boolean,
      default: true,
    },

    // rating
    rating: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Restaurant", restaurantSchema);
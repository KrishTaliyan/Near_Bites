const mongoose = require("mongoose"); //connect node with mongodb

const userSchema = new mongoose.Schema( //blueprint of database
  {
    name: { //name required
      type: String,
      required: true,
    },
    email: { //email required and unique
      type: String,
      required: true,
      unique: true,
    },
    password: { //hashed password required
      type: String,
      required: true,
    },
    phone: {  //phone number
      type: String,
    },
    address: { // address of user
      type: String,
    },
    role: { // role of user: user, restaurant, admin
      type: String,
      enum: ["user", "restaurant", "admin"],
      default: "user",
    },
    profilePic: {
      type: String,
    },
    location: { // for future use location of user
      lat: Number,
      lng: Number,
    },
    isVerified: { //verification of user email
      type: Boolean,
      default: false,
    },
    otp: String,
    otpExpiry: Date,
  },
  { timestamps: true }
);

module.exports = mongoose.model("User", userSchema); // create collection in databse
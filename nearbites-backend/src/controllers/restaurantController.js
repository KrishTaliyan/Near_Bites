const Restaurant = require("../models/Restaurant");
const User = require("../models/User");


// ================= REGISTER RESTAURANT =================

const registerRestaurant = async (req, res) => {
  try {
    const {
      ownerId,
      restaurantName,
      description,
      phone,
      address,
      lat,
      lng,
      selfDelivery,
      riderDelivery,
      minimumDeliveryCharge,
    } = req.body;

    const owner = await User.findById(ownerId);

    if (!owner) {
      return res.status(404).json({ message: "Owner user not found" });
    }

    owner.role = "restaurant";
    await owner.save();

    const restaurant = await Restaurant.create({
      owner: ownerId,
      restaurantName,
      description,
      phone,
      address,
      location: {
        lat,
        lng,
      },
      deliveryModes: {
        self: selfDelivery,
        rider: riderDelivery,
      },
      minimumDeliveryCharge,
      isApproved: false,
    });

    res.status(201).json({
      message: "Restaurant registered. Waiting for admin approval",
      restaurant,
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// ================= GET APPROVED RESTAURANTS (PUBLIC) =================

const getApprovedRestaurants = async (req, res) => {
  try {
    const restaurants = await Restaurant.find({ isApproved: true });

    res.status(200).json(restaurants);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// ================= GET PENDING RESTAURANTS =================

const getPendingRestaurants = async (req, res) => {
  try {
    const restaurants = await Restaurant.find({ isApproved: false });

    res.status(200).json(restaurants);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// ================= APPROVE RESTAURANT =================

const approveRestaurant = async (req, res) => {
  try {
    const { id } = req.params;

    const restaurant = await Restaurant.findById(id);

    if (!restaurant) {
      return res.status(404).json({ message: "Restaurant not found" });
    }

    restaurant.isApproved = true;
    await restaurant.save();

    res.status(200).json({
      message: "Restaurant approved successfully",
      restaurant,
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// ================= REJECT RESTAURANT =================

const rejectRestaurant = async (req, res) => {
  try {
    const { id } = req.params;

    const restaurant = await Restaurant.findByIdAndDelete(id);

    if (!restaurant) {
      return res.status(404).json({ message: "Restaurant not found" });
    }

    res.status(200).json({ message: "Restaurant rejected & removed" });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


module.exports = {
  registerRestaurant,
  getApprovedRestaurants,
  getPendingRestaurants,
  approveRestaurant,
  rejectRestaurant,
};
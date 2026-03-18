const Menu = require("../models/Menu");
const Restaurant = require("../models/Restaurant");


// ================= ADD MENU ITEM =================

const addMenuItem = async (req, res) => {
  try {
    const {
      restaurantId,
      name,
      description,
      price,
      category,
      image,
    } = req.body;

    // check restaurant exist karta hai
    const restaurant = await Restaurant.findById(restaurantId);

    if (!restaurant) {
      return res.status(404).json({ message: "Restaurant not found" });
    }

    // menu item create
    const menuItem = await Menu.create({
      restaurant: restaurantId,
      name,
      description,
      price,
      category,
      image,
    });

    res.status(201).json({
      message: "Menu item added successfully",
      menuItem,
    });

  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};



// ================= GET RESTAURANT MENU =================

const getRestaurantMenu = async (req, res) => {
  try {
    const { restaurantId } = req.params;

    const menu = await Menu.find({ restaurant: restaurantId });

    res.status(200).json(menu);

  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

module.exports = { addMenuItem, getRestaurantMenu };

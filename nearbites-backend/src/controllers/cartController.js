const {
  addToCartService,
  getCartService,
  updateCartItemService,
  removeCartItemService,
} = require("../services/cartService");


// ================= ADD TO CART =================

const addToCart = async (req, res) => {
  try {

    const cart = await addToCartService(req.user._id, req.body);

    res.status(200).json({
      message: "Item added to cart",
      cart,
    });

  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};


// ================= GET CART =================

const getCart = async (req, res) => {
  try {

    const cart = await getCartService(req.user._id);

    res.status(200).json(cart);

  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};


// ================= UPDATE CART =================

const updateCartItem = async (req, res) => {
  try {

    const cart = await updateCartItemService(req.user._id, req.body);

    res.status(200).json({
      message: "Cart updated",
      cart,
    });

  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};


// ================= REMOVE CART ITEM =================

const removeCartItem = async (req, res) => {
  try {

    const cart = await removeCartItemService(
      req.user._id,
      req.params.menuItemId
    );

    res.status(200).json({
      message: "Item removed",
      cart,
    });

  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};


module.exports = {
  addToCart,
  getCart,
  updateCartItem,
  removeCartItem,
};
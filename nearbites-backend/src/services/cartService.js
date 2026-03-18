const Cart = require("../models/Cart");
const Menu = require("../models/Menu");

// ================= ADD TO CART =================

const addToCartService = async (userId, body) => {
  const { menuItemId, quantity } = body;

  let cart = await Cart.findOne({ user: userId });

  const menuItem = await Menu.findById(menuItemId);

  if (!menuItem) {
    throw new Error("Menu item not found");
  }

  if (!cart) {
    cart = await Cart.create({
      user: userId,
      items: [
        {
          menuItem: menuItemId,
          name: menuItem.name,
          price: menuItem.price,
          quantity,
        },
      ],
    });
  } else {
    const itemIndex = cart.items.findIndex(
      item => item.menuItem.toString() === menuItemId
    );

    if (itemIndex > -1) {
      cart.items[itemIndex].quantity += quantity;
    } else {
      cart.items.push({
        menuItem: menuItemId,
        name: menuItem.name,
        price: menuItem.price,
        quantity,
      });
    }

    await cart.save();
  }

  return cart;
};


// ================= GET CART =================

const getCartService = async (userId) => {
  const cart = await Cart.findOne({ user: userId });

  if (!cart) {
    return { items: [], totalAmount: 0 };
  }

  const totalAmount = cart.items.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return {
    ...cart.toObject(),
    totalAmount,
  };
};


// ================= UPDATE CART =================

const updateCartItemService = async (userId, body) => {
  const { menuItemId, change } = body;

  const cart = await Cart.findOne({ user: userId });

  if (!cart) {
    throw new Error("Cart not found");
  }

  const item = cart.items.find(
    item => item.menuItem.toString() === menuItemId
  );

  if (!item) {
    throw new Error("Item not found in cart");
  }

  item.quantity += change;

  if (item.quantity <= 0) {
    cart.items = cart.items.filter(
      item => item.menuItem.toString() !== menuItemId
    );
  }

  await cart.save();

  return cart;
};


// ================= REMOVE CART ITEM =================

const removeCartItemService = async (userId, menuItemId) => {
  const cart = await Cart.findOne({ user: userId });

  if (!cart) {
    throw new Error("Cart not found");
  }

  cart.items = cart.items.filter(
    item => item.menuItem.toString() !== menuItemId
  );

  await cart.save();

  return cart;
};


module.exports = {
  addToCartService,
  getCartService,
  updateCartItemService,
  removeCartItemService,
};
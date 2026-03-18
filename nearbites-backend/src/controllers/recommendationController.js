const Order = require("../models/Order");


// ================= PERSONALIZED RECOMMENDATIONS =================

const getRecommendations = async (req, res) => {
  try {
    const userId = req.user._id;

    // get user's past orders
    const userOrders = await Order.find({ user: userId });

    const orderedItemIds = [];

    userOrders.forEach(order => {
      order.items.forEach(item => {
        orderedItemIds.push(item.menuItem.toString());
      });
    });

    // find similar orders from other users
    const similarOrders = await Order.find({
      "items.menuItem": { $in: orderedItemIds },
      user: { $ne: userId }
    });

    const recommendationMap = {};

    similarOrders.forEach(order => {
      order.items.forEach(item => {
        const id = item.menuItem.toString();

        if (!orderedItemIds.includes(id)) {
          recommendationMap[id] = (recommendationMap[id] || 0) + item.quantity;
        }
      });
    });

    // sort by most recommended
    const sortedRecommendations = Object.entries(recommendationMap)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 6)
      .map(item => item[0]);

    res.status(200).json(sortedRecommendations);

  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};



// ================= TRENDING ITEMS =================

const getTrendingItems = async (req, res) => {
  try {

    const trending = await Order.aggregate([
      { $unwind: "$items" },
      {
        $group: {
          _id: "$items.menuItem",
          totalOrders: { $sum: "$items.quantity" }
        }
      },
      { $sort: { totalOrders: -1 } },
      { $limit: 6 }
    ]);

    res.status(200).json(trending);

  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

module.exports = {
  getRecommendations,
  getTrendingItems,
};
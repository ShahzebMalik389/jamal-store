
const User = require("../models/User");
const Order = require("../models/Order");

const getSoldProducts = async (req, res) => {
  try {
    const orders = await Order.find();

    const productsMap = {};

    orders.forEach((order) => {
      order.items.forEach((item) => {
        const id = item.productId?.toString() || item.name;

        if (!productsMap[id]) {
          productsMap[id] = {
            name: item.name,
            image: item.image,
            quantity: 0,
            revenue: 0,
          };
        }

        productsMap[id].quantity += Number(item.quantity || 0);
        productsMap[id].revenue +=
          Number(item.price || 0) * Number(item.quantity || 0);
      });
    });

    const products = Object.values(productsMap);

    res.status(200).json({
      success: true,
      totalProductsSold: products.reduce(
        (sum, product) => sum + product.quantity,
        0
      ),
      products,
    });
  } catch (error) {
    console.error("Sold Products Error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch sold products",
    });
  }
};


// GET ALL CUSTOMERS
const getAllCustomers = async (req, res) => {
  try {
    const customers = await User.find({ role: "customer" })
      .select("-password")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      totalCustomers: customers.length,
      customers,
    });
  } catch (error) {
    console.error("Customers Error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch customers",
    });
  }
};

module.exports = { getAllCustomers, getSoldProducts };

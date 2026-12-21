
const express = require("express");
const router = express.Router();

const {
  createOrder,
  getMyOrders,
  getSingleOrder,
  getAllOrders,
  updateOrderStatus,
} = require("../controllers/orderController");

const protect = require("../middleware/authMiddleware");
const admin = require("../middleware/adminMiddleware");

// Customer routes
router.post("/", protect, createOrder);
router.get("/my-orders", protect, getMyOrders);

// Admin routes
router.get("/admin/all-orders", protect, admin, getAllOrders);

router.put(
  "/admin/update-status/:id",
  protect,
  admin,
  updateOrderStatus
);

// Single order details
router.get("/:id", protect, getSingleOrder);

module.exports = router;

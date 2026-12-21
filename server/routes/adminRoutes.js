
const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");
const admin = require("../middleware/adminMiddleware");

const { getAllCustomers ,getSoldProducts} = require("../controllers/adminController");

router.get("/customers", protect, admin, getAllCustomers);
router.get("/sold-products", protect, admin, getSoldProducts);

module.exports = router;

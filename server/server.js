

const express = require("express");
const cors = require("cors");
const path = require("path");
require("dotenv").config({ path: path.join(__dirname, ".env") });


const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const orderRoutes = require("./routes/orderRoutes");
const adminRoutes = require("./routes/adminRoutes");
const productRoutes = require("./routes/productRoutes");

const app = express();
app.use((req, res, next) => {
  console.log("Request Body:", req.body);
  next();
});

app.use(cors());
app.use(express.json());
app.use("/api/auth", authRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/products", productRoutes);
// Database Connection
connectDB();

// Test API
app.get("/", (req, res) => {
  res.send("Jamal Store Backend is Running!");
});

const sendEmail = require("./config/email");

app.get("/test-email", async (req, res) => {
  try {
    await sendEmail(
      process.env.EMAIL_USER,
      "Jamal Store Email Test",
      "<h1>Welcome to Jamal Store!</h1><p>Email system working successfully.</p>"
    );

    res.send("Test email sent successfully!");
  } catch (error) {
    console.error("Email Error:", error);
    res.status(500).send(error.message);
  }
});

const PORT = process.env.PORT || 5001;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

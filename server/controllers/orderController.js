
const Order = require("../models/Order");
const Product = require("../models/Product");
const sendEmail = require("../config/email");

// CREATE NEW ORDER

const createOrder = async (req, res) => {
  const stockUpdates = [];

  try {
    const { customer, items } = req.body;

    // Validate order data
    if (
      !customer ||
      !Array.isArray(items) ||
      items.length === 0
    ) {
      return res.status(400).json({
        message: "Please provide complete order details",
      });
    }

    // Validate item IDs and quantities
    for (const item of items) {
      if (
        !item.id ||
        !Number.isInteger(Number(item.quantity)) ||
        Number(item.quantity) <= 0
      ) {
        return res.status(400).json({
          message: "Invalid product ID or quantity",
        });
      }
    }

    // Get unique product IDs
    const productIds = [...new Set(
      items.map((item) => item.id.toString())
    )];

    // Fetch products from MongoDB
    const products = await Product.find({
      _id: { $in: productIds },
    });

    const productMap = new Map(
      products.map((product) => [
        product._id.toString(),
        product,
      ])
    );

    // Calculate total quantity for each product
    const quantities = {};

    items.forEach((item) => {
      const id = item.id.toString();

      quantities[id] =
        (quantities[id] || 0) + Number(item.quantity);
    });

    // Check product availability
    for (const [id, quantity] of Object.entries(quantities)) {
      const product = productMap.get(id);

      if (!product) {
        return res.status(404).json({
          message: "Product not found",
        });
      }

      if (product.stock < quantity) {
        return res.status(400).json({
          message: `Insufficient stock for ${product.name}`,
        });
      }
    }

    // Decrease stock safely
    for (const [id, quantity] of Object.entries(quantities)) {
      const updatedProduct = await Product.findOneAndUpdate(
        {
          _id: id,
          stock: { $gte: quantity },
        },
        {
          $inc: { stock: -quantity },
        },
        { new: true }
      );

      if (!updatedProduct) {
        throw new Error("Stock changed. Please try again.");
      }

      stockUpdates.push({ id, quantity });
    }

    // Prepare order using database product details
    const orderItems = items.map((item) => {
      const product = productMap.get(item.id.toString());

      return {
        productId: product._id,
        name: product.name,
        price: product.price,
        image: product.image,
        size: item.size,
        quantity: Number(item.quantity),
      };
    });

    const total = orderItems.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );

    // Create order
    const order = await Order.create({
      user: req.user.id,
      customer,
      items: orderItems,
      total,
    });

    res.status(201).json({
      success: true,
      message: "Order placed successfully",
      order,
    });

  } catch (error) {
    // Restore stock if order creation fails
    for (const update of stockUpdates) {
      await Product.findByIdAndUpdate(update.id, {
        $inc: { stock: update.quantity },
      });
    }

    res.status(500).json({
      success: false,
      message: "Failed to create order",
      error: error.message,
    });
  }
};


// GET LOGGED-IN USER ORDERS
const getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({
      user: req.user.id,
    }).sort({ createdAt: -1 });

    res.status(200).json(orders);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch orders",
      error: error.message,
    });
  }
};
// GET SINGLE ORDER DETAILS
const getSingleOrder = async (req, res) => {
  try {
    const order = await Order.findOne({
      _id: req.params.id,
      user: req.user.id,
    });

    if (!order) {
      return res.status(404).json({
        message: "Order not found",
      });
    }

    res.status(200).json(order);

  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch order details",
      error: error.message,
    });
  }
};


// GET ALL ORDERS (ADMIN ONLY)
const getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find()
      .populate("user", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json(orders);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch all orders",
      error: error.message,
    });
  }
};

// UPDATE ORDER STATUS (ADMIN)


const updateOrderStatus = async (req, res) => {
  const stockChanges = [];

  try {
    const { status } = req.body;

    const allowedStatuses = [
      "Processing",
      "Shipped",
      "Delivered",
      "Cancelled",
    ];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        message: "Invalid order status",
      });
    }

    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({
        message: "Order not found",
      });
    }

    if (order.status === status) {
      return res.status(200).json({
        message: "Order status is already " + status,
        order,
      });
    }

    const previousStatus = order.status;

    // Combine product quantities
    const quantities = {};

    order.items.forEach((item) => {
      const id = item.productId.toString();

      quantities[id] =
        (quantities[id] || 0) + item.quantity;
    });

    // Restore stock when cancelled
    if (status === "Cancelled" && !order.stockRestored) {
      for (const [id, quantity] of Object.entries(quantities)) {
        const product = await Product.findByIdAndUpdate(
          id,
          { $inc: { stock: quantity } },
          { new: true }
        );

        if (!product) {
          throw new Error("Product not found while restoring stock");
        }

        stockChanges.push({
          id,
          quantity,
          action: "restore",
        });
      }

      order.stockRestored = true;
    }

    // Deduct stock when reactivating cancelled order
    if (previousStatus === "Cancelled" && status !== "Cancelled") {
      for (const [id, quantity] of Object.entries(quantities)) {
        const product = await Product.findOneAndUpdate(
          {
            _id: id,
            stock: { $gte: quantity },
          },
          { $inc: { stock: -quantity } },
          { new: true }
        );

        if (!product) {
          throw new Error("Insufficient stock to reactivate order");
        }

        stockChanges.push({
          id,
          quantity,
          action: "deduct",
        });
      }

      order.stockRestored = false;
    }

    // Update order status
    order.status = status;
    await order.save();

    // Customer email
    const customerEmail = order.customer?.email;

    if (customerEmail) {
      const emailMessages = {
        Processing: {
          subject: "Your Jamal Store Order is Processing",
          message: "Your order is now being processed.",
        },
        Shipped: {
          subject: "Your Jamal Store Order Has Shipped!",
          message: "Great news! Your order has been shipped.",
        },
        Delivered: {
          subject: "Your Jamal Store Order Has Been Delivered!",
          message: "Your order has been successfully delivered.",
        },
        Cancelled: {
          subject: "Your Jamal Store Order Has Been Cancelled",
          message: "Your order has been cancelled.",
        },
      };

      const emailContent = emailMessages[status];

      const html = `
        <div style="font-family: Arial, sans-serif; background: #f5f5f5; padding: 30px;">
          <div style="max-width: 550px; margin: auto; background: white; padding: 30px; border-radius: 10px;">
            <h1 style="color: #B18A45; text-align: center;">
              JAMAL STORE
            </h1>

            <h2 style="color: #222;">
              Hello ${order.customer?.name || "Customer"}!
            </h2>

            <p style="font-size: 16px; color: #444;">
              ${emailContent.message}
            </p>

            <div style="background: #f8f6f1; padding: 18px; border-radius: 8px;">
              <p><strong>Order ID:</strong> ${order._id}</p>
              <p><strong>Previous Status:</strong> ${previousStatus}</p>
              <p><strong>New Status:</strong> ${status}</p>
              <p><strong>Total:</strong> Rs. ${Number(order.total).toLocaleString()}</p>
            </div>

            <p style="color: #777; margin-top: 25px;">
              Thank you for shopping with Jamal Store!
            </p>
          </div>
        </div>
      `;

      try {
        await sendEmail(
          customerEmail,
          emailContent.subject,
          html
        );

        console.log("Order status email sent:", customerEmail);
      } catch (emailError) {
        console.error("Email sending failed:", emailError.message);
      }
    } else {
      console.log("Customer email not found for order:", order._id);
    }

    return res.status(200).json({
      success: true,
      message: "Order status updated successfully",
      order,
    });

  } catch (error) {
    // Roll back stock changes if update fails
    for (const change of stockChanges.reverse()) {
      const amount =
        change.action === "restore"
          ? -change.quantity
          : change.quantity;

      await Product.findByIdAndUpdate(change.id, {
        $inc: { stock: amount },
      });
    }

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};



module.exports = {
  createOrder,
  getMyOrders,
  getSingleOrder,
  getAllOrders,
  updateOrderStatus,
};
const Order = require('../models/Order');

// Create a new order
exports.createOrder = async (req, res) => {
  try {
    const { customerName, email, address, phone, items, totalAmount } = req.body;

    if (!customerName || !email || !address || !phone || !items || !items.length || !totalAmount) {
      return res.status(400).json({ message: "Please provide all required order details." });
    }

    const newOrder = new Order({
      customerName,
      email,
      address,
      phone,
      items,
      totalAmount,
      orderDate: new Date()
    });

    await newOrder.save();

    return res.status(201).json({ message: "Order placed successfully.", orderId: newOrder._id });
  } catch (error) {
    console.error("Error creating order:", error);
    return res.status(500).json({ message: "Server error while placing order." });
  }
};

// Get all orders
exports.getOrders = async (req, res) => {
  try {
    // TODO: Filter orders by logged-in user if needed (e.g., req.user.email)
    const orders = await Order.find().populate('items.productId');
    return res.status(200).json(orders);
  } catch (error) {
    console.error("Error fetching orders:", error);
    return res.status(500).json({ message: "Server error while fetching orders." });
  }
};

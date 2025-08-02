const Order = require('../models/Order');
const Cart = require('../models/Cart');
const Product = require('../models/Product');

// Get order history
const getOrderHistory = async (req, res) => {
  try {
    const userId = req.user._id;
    const { page = 1, limit = 10 } = req.query;

    const orders = await Order.find({ user: userId })
      .populate({
        path: 'items.product',
        select: 'name brand thumbnail'
      })
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .exec();

    const total = await Order.countDocuments({ user: userId });

    res.json({
      orders,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      total
    });
  } catch (error) {
    console.error('Get order history error:', error);
    res.status(500).json({ error: 'Server error' });
  }
};

// Get order by ID
const getOrderById = async (req, res) => {
  try {
    const { orderId } = req.params;
    const userId = req.user._id;

    const order = await Order.findOne({ _id: orderId, user: userId })
      .populate({
        path: 'items.product',
        select: 'name description brand originalPrice discountedPrice color thumbnail images'
      });

    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }

    res.json({ order });
  } catch (error) {
    console.error('Get order by ID error:', error);
    res.status(500).json({ error: 'Server error' });
  }
};

// Create order from cart
const createOrder = async (req, res) => {
  try {
    const userId = req.user._id;
    const { shippingAddress, paymentMethod } = req.body;

    // Get user's cart
    const cart = await Cart.find({ user: userId })
      .populate('product');

    if (cart.length === 0) {
      return res.status(400).json({ error: 'Cart is empty' });
    }

    // Calculate totals and prepare order items
    let subtotal = 0;
    const orderItems = [];

    for (const item of cart) {
      const price = item.product.discountedPrice || item.product.originalPrice;
      const itemTotal = price * item.quantity;
      subtotal += itemTotal;

      orderItems.push({
        product: item.product._id,
        quantity: item.quantity,
        size: item.size,
        color: item.color,
        price: price
      });

      // Update product stock
      await Product.findByIdAndUpdate(item.product._id, {
        $inc: { stockQuantity: -item.quantity }
      });
    }

    // Calculate shipping and tax
    const shippingCost = subtotal > 1000 ? 0 : 100; // Free shipping above 1000
    const tax = subtotal * 0.18; // 18% GST
    const total = subtotal + shippingCost + tax;

    // Create order
    const order = new Order({
      user: userId,
      items: orderItems,
      shippingAddress,
      paymentMethod,
      subtotal,
      shippingCost,
      tax,
      total
    });

    await order.save();

    // Clear cart
    await Cart.deleteMany({ user: userId });

    res.status(201).json({
      message: 'Order created successfully',
      order: {
        id: order._id,
        orderNumber: order.orderNumber,
        total: order.total,
        status: order.orderStatus
      }
    });
  } catch (error) {
    console.error('Create order error:', error);
    res.status(500).json({ error: 'Server error' });
  }
};

// Cancel order
const cancelOrder = async (req, res) => {
  try {
    const { orderId } = req.params;
    const userId = req.user._id;

    const order = await Order.findOne({ _id: orderId, user: userId });

    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }

    if (order.orderStatus !== 'pending') {
      return res.status(400).json({ error: 'Order cannot be cancelled at this stage' });
    }

    order.orderStatus = 'cancelled';
    await order.save();

    // Restore product stock
    for (const item of order.items) {
      await Product.findByIdAndUpdate(item.product, {
        $inc: { stockQuantity: item.quantity }
      });
    }

    res.json({ message: 'Order cancelled successfully' });
  } catch (error) {
    console.error('Cancel order error:', error);
    res.status(500).json({ error: 'Server error' });
  }
};

// Get order summary
const getOrderSummary = async (req, res) => {
  try {
    const userId = req.user._id;

    const totalOrders = await Order.countDocuments({ user: userId });
    const totalSpent = await Order.aggregate([
      { $match: { user: userId, orderStatus: 'delivered' } },
      { $group: { _id: null, total: { $sum: '$total' } } }
    ]);

    const recentOrders = await Order.find({ user: userId })
      .sort({ createdAt: -1 })
      .limit(5)
      .populate({
        path: 'items.product',
        select: 'name thumbnail'
      });

    res.json({
      totalOrders,
      totalSpent: totalSpent.length > 0 ? totalSpent[0].total : 0,
      recentOrders
    });
  } catch (error) {
    console.error('Get order summary error:', error);
    res.status(500).json({ error: 'Server error' });
  }
};

module.exports = {
  getOrderHistory,
  getOrderById,
  createOrder,
  cancelOrder,
  getOrderSummary
}; 
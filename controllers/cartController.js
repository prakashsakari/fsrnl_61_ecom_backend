const Cart = require('../models/Cart');
const Product = require('../models/Product');

// Add to cart
const addToCart = async (req, res) => {
  try {
    const { productId, quantity = 1, size, color } = req.body;
    const userId = req.user._id;

    // Check if product exists
    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }

    // Check if product is in stock
    if (!product.isInStock || product.stockQuantity < quantity) {
      return res.status(400).json({ error: 'Product is out of stock' });
    }

    // Check if size is available
    if (!product.size.includes(size)) {
      return res.status(400).json({ error: 'Selected size is not available' });
    }

    // Check if color is available
    if (!product.color.includes(color)) {
      return res.status(400).json({ error: 'Selected color is not available' });
    }

    // Check if already in cart with same size and color
    const existingCart = await Cart.findOne({ 
      user: userId, 
      product: productId, 
      size, 
      color 
    });

    if (existingCart) {
      // Update quantity
      existingCart.quantity += quantity;
      await existingCart.save();
      return res.json({ message: 'Cart updated successfully' });
    }

    const cart = new Cart({
      user: userId,
      product: productId,
      quantity,
      size,
      color
    });

    await cart.save();

    res.status(201).json({ message: 'Product added to cart successfully' });
  } catch (error) {
    console.error('Add to cart error:', error);
    res.status(500).json({ error: 'Server error' });
  }
};

// Remove from cart
const removeFromCart = async (req, res) => {
  try {
    const { cartId } = req.params;
    const userId = req.user._id;

    const cart = await Cart.findOneAndDelete({ _id: cartId, user: userId });
    
    if (!cart) {
      return res.status(404).json({ error: 'Cart item not found' });
    }

    res.json({ message: 'Product removed from cart successfully' });
  } catch (error) {
    console.error('Remove from cart error:', error);
    res.status(500).json({ error: 'Server error' });
  }
};

// Get user's cart
const getCart = async (req, res) => {
  try {
    const userId = req.user._id;

    const cart = await Cart.find({ user: userId })
      .populate({
        path: 'product',
        select: 'name description brand originalPrice discountedPrice discountPercentage color thumbnail images isInStock isInExpressDelivery stockQuantity'
      });

    // Calculate totals
    let subtotal = 0;
    let totalItems = 0;

    cart.forEach(item => {
      const price = item.product.discountedPrice || item.product.originalPrice;
      subtotal += price * item.quantity;
      totalItems += item.quantity;
    });

    res.json({ 
      cart, 
      subtotal: subtotal.toFixed(2), 
      totalItems 
    });
  } catch (error) {
    console.error('Get cart error:', error);
    res.status(500).json({ error: 'Server error' });
  }
};

// Update cart quantity
const updateCartQuantity = async (req, res) => {
  try {
    const { cartId } = req.params;
    const { quantity } = req.body;
    const userId = req.user._id;

    if (quantity < 1) {
      return res.status(400).json({ error: 'Quantity must be at least 1' });
    }

    const cart = await Cart.findOne({ _id: cartId, user: userId })
      .populate('product');

    if (!cart) {
      return res.status(404).json({ error: 'Cart item not found' });
    }

    // Check stock availability
    if (cart.product.stockQuantity < quantity) {
      return res.status(400).json({ error: 'Requested quantity exceeds available stock' });
    }

    cart.quantity = quantity;
    await cart.save();

    res.json({ message: 'Cart quantity updated successfully' });
  } catch (error) {
    console.error('Update cart quantity error:', error);
    res.status(500).json({ error: 'Server error' });
  }
};

// Clear cart
const clearCart = async (req, res) => {
  try {
    const userId = req.user._id;

    await Cart.deleteMany({ user: userId });

    res.json({ message: 'Cart cleared successfully' });
  } catch (error) {
    console.error('Clear cart error:', error);
    res.status(500).json({ error: 'Server error' });
  }
};

module.exports = {
  addToCart,
  removeFromCart,
  getCart,
  updateCartQuantity,
  clearCart
}; 
const Wishlist = require('../models/Wishlist');
const Product = require('../models/Product');

// Add to wishlist
const addToWishlist = async (req, res) => {
  try {
    const { productId } = req.body;
    const userId = req.user._id;

    // Check if product exists
    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }

    // Check if already in wishlist
    const existingWishlist = await Wishlist.findOne({ user: userId, product: productId });
    if (existingWishlist) {
      return res.status(400).json({ error: 'Product already in wishlist' });
    }

    const wishlist = new Wishlist({
      user: userId,
      product: productId
    });

    await wishlist.save();

    res.status(201).json({ message: 'Product added to wishlist successfully' });
  } catch (error) {
    console.error('Add to wishlist error:', error);
    res.status(500).json({ error: 'Server error' });
  }
};

// Remove from wishlist
const removeFromWishlist = async (req, res) => {
  try {
    const { productId } = req.params;
    const userId = req.user._id;

    const wishlist = await Wishlist.findOneAndDelete({ user: userId, product: productId });
    
    if (!wishlist) {
      return res.status(404).json({ error: 'Product not found in wishlist' });
    }

    res.json({ message: 'Product removed from wishlist successfully' });
  } catch (error) {
    console.error('Remove from wishlist error:', error);
    res.status(500).json({ error: 'Server error' });
  }
};

// Get user's wishlist
const getWishlist = async (req, res) => {
  try {
    const userId = req.user._id;

    const wishlist = await Wishlist.find({ user: userId })
      .populate({
        path: 'product',
        select: 'name description brand originalPrice discountedPrice discountPercentage color thumbnail images isInStock isInExpressDelivery'
      });

    res.json({ wishlist });
  } catch (error) {
    console.error('Get wishlist error:', error);
    res.status(500).json({ error: 'Server error' });
  }
};

// Check if product is in wishlist
const checkWishlistStatus = async (req, res) => {
  try {
    const { productId } = req.params;
    const userId = req.user._id;

    const wishlist = await Wishlist.findOne({ user: userId, product: productId });
    
    res.json({ isInWishlist: !!wishlist });
  } catch (error) {
    console.error('Check wishlist status error:', error);
    res.status(500).json({ error: 'Server error' });
  }
};

module.exports = {
  addToWishlist,
  removeFromWishlist,
  getWishlist,
  checkWishlistStatus
}; 
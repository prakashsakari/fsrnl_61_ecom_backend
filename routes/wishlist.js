const express = require('express');
const { body } = require('express-validator');
const wishlistController = require('../controllers/wishlistController');
const auth = require('../middleware/auth');

const router = express.Router();

// All routes require authentication
router.use(auth);

// Validation middleware
const addToWishlistValidation = [
  body('productId').isMongoId().withMessage('Invalid product ID')
];

// Routes
router.post('/', addToWishlistValidation, wishlistController.addToWishlist);
router.get('/', wishlistController.getWishlist);
router.get('/check/:productId', wishlistController.checkWishlistStatus);
router.delete('/:productId', wishlistController.removeFromWishlist);

module.exports = router; 
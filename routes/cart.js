const express = require('express');
const { body } = require('express-validator');
const cartController = require('../controllers/cartController');
const auth = require('../middleware/auth');

const router = express.Router();

// All routes require authentication
router.use(auth);

// Validation middleware
const addToCartValidation = [
  body('productId').isMongoId().withMessage('Invalid product ID'),
  body('quantity').isInt({ min: 1 }).withMessage('Quantity must be at least 1'),
  body('size').notEmpty().withMessage('Size is required'),
  body('color').notEmpty().withMessage('Color is required')
];

const updateQuantityValidation = [
  body('quantity').isInt({ min: 1 }).withMessage('Quantity must be at least 1')
];

// Routes
router.post('/', addToCartValidation, cartController.addToCart);
router.get('/', cartController.getCart);
router.put('/:cartId/quantity', updateQuantityValidation, cartController.updateCartQuantity);
router.delete('/:cartId', cartController.removeFromCart);
router.delete('/', cartController.clearCart);

module.exports = router; 
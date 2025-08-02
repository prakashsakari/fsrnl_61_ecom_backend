const express = require('express');
const { body } = require('express-validator');
const productController = require('../controllers/productController');
const auth = require('../middleware/auth');

const router = express.Router();

// Validation middleware
const reviewValidation = [
  body('rating').isInt({ min: 1, max: 5 }).withMessage('Rating must be between 1 and 5'),
  body('comment').trim().isLength({ min: 10 }).withMessage('Comment must be at least 10 characters long')
];

const commentValidation = [
  body('comment').trim().isLength({ min: 5 }).withMessage('Comment must be at least 5 characters long')
];

// Public routes
router.get('/', productController.getAllProducts);
router.get('/search', productController.searchProducts);
router.get('/brand/:brand', productController.getProductsByBrand);
router.get('/:id', productController.getProductById);

// Protected routes
router.post('/:id/reviews', auth, reviewValidation, productController.addReview);
router.post('/:id/comments', auth, commentValidation, productController.addComment);

module.exports = router; 
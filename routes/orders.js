const express = require('express');
const { body } = require('express-validator');
const orderController = require('../controllers/orderController');
const auth = require('../middleware/auth');

const router = express.Router();

// All routes require authentication
router.use(auth);

// Validation middleware
const createOrderValidation = [
  body('shippingAddress.name').trim().isLength({ min: 2 }).withMessage('Name must be at least 2 characters long'),
  body('shippingAddress.phone').isMobilePhone().withMessage('Please provide a valid phone number'),
  body('shippingAddress.addressLine1').trim().isLength({ min: 5 }).withMessage('Address line 1 must be at least 5 characters long'),
  body('shippingAddress.city').trim().isLength({ min: 2 }).withMessage('City must be at least 2 characters long'),
  body('shippingAddress.state').trim().isLength({ min: 2 }).withMessage('State must be at least 2 characters long'),
  body('shippingAddress.postalCode').isPostalCode('IN').withMessage('Please provide a valid postal code'),
  body('paymentMethod').isIn(['cod', 'card', 'upi', 'netbanking']).withMessage('Invalid payment method')
];

// Routes
router.get('/', orderController.getOrderHistory);
router.get('/summary', orderController.getOrderSummary);
router.get('/:orderId', orderController.getOrderById);
router.post('/', createOrderValidation, orderController.createOrder);
router.put('/:orderId/cancel', orderController.cancelOrder);

module.exports = router; 
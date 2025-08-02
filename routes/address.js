const express = require('express');
const { body } = require('express-validator');
const addressController = require('../controllers/addressController');
const auth = require('../middleware/auth');

const router = express.Router();

// All routes require authentication
router.use(auth);

// Validation middleware
const addressValidation = [
  body('name').trim().isLength({ min: 2 }).withMessage('Name must be at least 2 characters long'),
  body('phone').isMobilePhone().withMessage('Please provide a valid phone number'),
  body('addressLine1').trim().isLength({ min: 5 }).withMessage('Address line 1 must be at least 5 characters long'),
  body('city').trim().isLength({ min: 2 }).withMessage('City must be at least 2 characters long'),
  body('state').trim().isLength({ min: 2 }).withMessage('State must be at least 2 characters long'),
  body('postalCode').isPostalCode('IN').withMessage('Please provide a valid postal code'),
  body('country').optional().trim().isLength({ min: 2 }).withMessage('Country must be at least 2 characters long'),
  body('addressType').optional().isIn(['home', 'work', 'other']).withMessage('Invalid address type')
];

// Routes
router.post('/', addressValidation, addressController.addAddress);
router.get('/', addressController.getAddresses);
router.get('/default', addressController.getDefaultAddress);
router.put('/:addressId', addressValidation, addressController.updateAddress);
router.put('/:addressId/default', addressController.setDefaultAddress);
router.delete('/:addressId', addressController.deleteAddress);

module.exports = router; 
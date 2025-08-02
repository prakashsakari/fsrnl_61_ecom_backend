const Address = require('../models/Address');

// Add address
const addAddress = async (req, res) => {
  try {
    const userId = req.user._id;
    const { name, phone, addressLine1, addressLine2, city, state, postalCode, country, isDefault, addressType } = req.body;

    // If this is set as default, remove default from other addresses
    if (isDefault) {
      await Address.updateMany(
        { user: userId, isDefault: true },
        { isDefault: false }
      );
    }

    const address = new Address({
      user: userId,
      name,
      phone,
      addressLine1,
      addressLine2,
      city,
      state,
      postalCode,
      country,
      isDefault,
      addressType
    });

    await address.save();

    res.status(201).json({ message: 'Address added successfully', address });
  } catch (error) {
    console.error('Add address error:', error);
    res.status(500).json({ error: 'Server error' });
  }
};

// Get all addresses
const getAddresses = async (req, res) => {
  try {
    const userId = req.user._id;

    const addresses = await Address.find({ user: userId }).sort({ isDefault: -1, createdAt: -1 });

    res.json({ addresses });
  } catch (error) {
    console.error('Get addresses error:', error);
    res.status(500).json({ error: 'Server error' });
  }
};

// Update address
const updateAddress = async (req, res) => {
  try {
    const { addressId } = req.params;
    const userId = req.user._id;
    const { name, phone, addressLine1, addressLine2, city, state, postalCode, country, isDefault, addressType } = req.body;

    const address = await Address.findOne({ _id: addressId, user: userId });
    
    if (!address) {
      return res.status(404).json({ error: 'Address not found' });
    }

    // If this is set as default, remove default from other addresses
    if (isDefault) {
      await Address.updateMany(
        { user: userId, _id: { $ne: addressId }, isDefault: true },
        { isDefault: false }
      );
    }

    address.name = name || address.name;
    address.phone = phone || address.phone;
    address.addressLine1 = addressLine1 || address.addressLine1;
    address.addressLine2 = addressLine2 || address.addressLine2;
    address.city = city || address.city;
    address.state = state || address.state;
    address.postalCode = postalCode || address.postalCode;
    address.country = country || address.country;
    address.isDefault = isDefault !== undefined ? isDefault : address.isDefault;
    address.addressType = addressType || address.addressType;

    await address.save();

    res.json({ message: 'Address updated successfully', address });
  } catch (error) {
    console.error('Update address error:', error);
    res.status(500).json({ error: 'Server error' });
  }
};

// Delete address
const deleteAddress = async (req, res) => {
  try {
    const { addressId } = req.params;
    const userId = req.user._id;

    const address = await Address.findOneAndDelete({ _id: addressId, user: userId });
    
    if (!address) {
      return res.status(404).json({ error: 'Address not found' });
    }

    res.json({ message: 'Address deleted successfully' });
  } catch (error) {
    console.error('Delete address error:', error);
    res.status(500).json({ error: 'Server error' });
  }
};

// Set default address
const setDefaultAddress = async (req, res) => {
  try {
    const { addressId } = req.params;
    const userId = req.user._id;

    const address = await Address.findOne({ _id: addressId, user: userId });
    
    if (!address) {
      return res.status(404).json({ error: 'Address not found' });
    }

    // Remove default from other addresses
    await Address.updateMany(
      { user: userId, _id: { $ne: addressId } },
      { isDefault: false }
    );

    // Set this address as default
    address.isDefault = true;
    await address.save();

    res.json({ message: 'Default address set successfully', address });
  } catch (error) {
    console.error('Set default address error:', error);
    res.status(500).json({ error: 'Server error' });
  }
};

// Get default address
const getDefaultAddress = async (req, res) => {
  try {
    const userId = req.user._id;

    const address = await Address.findOne({ user: userId, isDefault: true });
    
    res.json({ address });
  } catch (error) {
    console.error('Get default address error:', error);
    res.status(500).json({ error: 'Server error' });
  }
};

module.exports = {
  addAddress,
  getAddresses,
  updateAddress,
  deleteAddress,
  setDefaultAddress,
  getDefaultAddress
}; 
const MenuItem = require('../models/MenuItem');
const Restaurant = require('../models/Restaurant');

// Create menu item (restaurant owner only)
exports.createMenuItem = async (req, res) => {
  try {
    const restaurant = await Restaurant.findById(req.body.restaurant);

    if (!restaurant) {
      return res.status(404).json({ message: 'Restaurant not found' });
    }

    // Check if user is the restaurant owner
    if (restaurant.owner.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to add items to this restaurant' });
    }

    const menuItem = await MenuItem.create(req.body);
    res.status(201).json({ success: true, menuItem });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get all menu items for a restaurant
exports.getMenuItemsByRestaurant = async (req, res) => {
  try {
    const { category, isVegetarian, isVegan, available } = req.query;
    let query = { restaurant: req.params.restaurantId };

    if (category) {
      query.category = category;
    }

    if (isVegetarian === 'true') {
      query.isVegetarian = true;
    }

    if (isVegan === 'true') {
      query.isVegan = true;
    }

    if (available !== undefined) {
      query.isAvailable = available === 'true';
    }

    const menuItems = await MenuItem.find(query)
      .populate('restaurant', 'name')
      .sort('category name');

    res.json({ success: true, count: menuItems.length, menuItems });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get single menu item
exports.getMenuItemById = async (req, res) => {
  try {
    const menuItem = await MenuItem.findById(req.params.id)
      .populate('restaurant', 'name');

    if (!menuItem) {
      return res.status(404).json({ message: 'Menu item not found' });
    }

    res.json({ success: true, menuItem });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update menu item (owner only)
exports.updateMenuItem = async (req, res) => {
  try {
    const menuItem = await MenuItem.findById(req.params.id).populate('restaurant');

    if (!menuItem) {
      return res.status(404).json({ message: 'Menu item not found' });
    }

    // Check if user is the restaurant owner
    if (menuItem.restaurant.owner.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to update this menu item' });
    }

    const updatedMenuItem = await MenuItem.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    res.json({ success: true, menuItem: updatedMenuItem });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete menu item (owner only)
exports.deleteMenuItem = async (req, res) => {
  try {
    const menuItem = await MenuItem.findById(req.params.id).populate('restaurant');

    if (!menuItem) {
      return res.status(404).json({ message: 'Menu item not found' });
    }

    // Check if user is the restaurant owner
    if (menuItem.restaurant.owner.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to delete this menu item' });
    }

    await MenuItem.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: 'Menu item deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Toggle menu item availability (owner only)
exports.toggleAvailability = async (req, res) => {
  try {
    const menuItem = await MenuItem.findById(req.params.id).populate('restaurant');

    if (!menuItem) {
      return res.status(404).json({ message: 'Menu item not found' });
    }

    if (menuItem.restaurant.owner.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    menuItem.isAvailable = !menuItem.isAvailable;
    await menuItem.save();

    res.json({ success: true, menuItem });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get menu items by restaurant owner
exports.getMyMenuItems = async (req, res) => {
  try {
    const restaurants = await Restaurant.find({ owner: req.user._id }).select('_id');
    const restaurantIds = restaurants.map(r => r._id);

    const menuItems = await MenuItem.find({ restaurant: { $in: restaurantIds } })
      .populate('restaurant', 'name');

    res.json({ success: true, count: menuItems.length, menuItems });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

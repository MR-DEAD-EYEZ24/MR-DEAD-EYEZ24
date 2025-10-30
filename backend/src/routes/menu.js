const express = require('express');
const router = express.Router();
const menuController = require('../controllers/menuController');
const { protect, authorize } = require('../middleware/auth');

// Public routes
router.get('/restaurant/:restaurantId', menuController.getMenuItemsByRestaurant);
router.get('/:id', menuController.getMenuItemById);

// Protected routes - Restaurant owners only
router.post('/', protect, authorize('restaurant'), menuController.createMenuItem);
router.get('/my/items', protect, authorize('restaurant'), menuController.getMyMenuItems);
router.put('/:id', protect, authorize('restaurant'), menuController.updateMenuItem);
router.delete('/:id', protect, authorize('restaurant'), menuController.deleteMenuItem);
router.patch('/:id/toggle-availability', protect, authorize('restaurant'), menuController.toggleAvailability);

module.exports = router;

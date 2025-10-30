const express = require('express');
const router = express.Router();
const restaurantController = require('../controllers/restaurantController');
const { protect, authorize } = require('../middleware/auth');

// Public routes
router.get('/', restaurantController.getAllRestaurants);
router.get('/:id', restaurantController.getRestaurantById);

// Protected routes - Restaurant owners only
router.post('/', protect, authorize('restaurant'), restaurantController.createRestaurant);
router.get('/my/restaurants', protect, authorize('restaurant'), restaurantController.getMyRestaurants);
router.put('/:id', protect, authorize('restaurant'), restaurantController.updateRestaurant);
router.delete('/:id', protect, authorize('restaurant'), restaurantController.deleteRestaurant);
router.patch('/:id/toggle-status', protect, authorize('restaurant'), restaurantController.toggleRestaurantStatus);

module.exports = router;

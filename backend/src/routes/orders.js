const express = require('express');
const router = express.Router();
const orderController = require('../controllers/orderController');
const { protect, authorize } = require('../middleware/auth');

// Customer routes
router.post('/', protect, authorize('customer'), orderController.createOrder);
router.get('/my/orders', protect, authorize('customer'), orderController.getMyOrders);
router.post('/:id/cancel', protect, authorize('customer'), orderController.cancelOrder);
router.post('/:id/rate', protect, authorize('customer'), orderController.rateOrder);

// Restaurant owner routes
router.get('/restaurant/orders', protect, authorize('restaurant'), orderController.getRestaurantOrders);

// Driver routes
router.get('/driver/orders', protect, authorize('driver'), orderController.getDriverOrders);
router.get('/driver/available', protect, authorize('driver'), orderController.getAvailableOrders);
router.post('/:id/assign', protect, authorize('driver'), orderController.assignDriver);

// Common protected routes
router.get('/:id', protect, orderController.getOrderById);
router.put('/:id/status', protect, orderController.updateOrderStatus);

module.exports = router;

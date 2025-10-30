const Order = require('../models/Order');
const Restaurant = require('../models/Restaurant');
const User = require('../models/User');

// Create new order (customer only)
exports.createOrder = async (req, res) => {
  try {
    const { restaurant, items, deliveryAddress, pricing, paymentMethod, specialInstructions } = req.body;

    // Validate restaurant
    const restaurantExists = await Restaurant.findById(restaurant);
    if (!restaurantExists) {
      return res.status(404).json({ message: 'Restaurant not found' });
    }

    if (!restaurantExists.isOpen) {
      return res.status(400).json({ message: 'Restaurant is currently closed' });
    }

    // Create order
    const order = await Order.create({
      customer: req.user._id,
      restaurant,
      items,
      deliveryAddress,
      pricing,
      paymentMethod,
      specialInstructions,
      estimatedDeliveryTime: new Date(Date.now() + 45 * 60000), // 45 minutes from now
      statusHistory: [{
        status: 'pending',
        timestamp: new Date(),
        note: 'Order placed'
      }]
    });

    const populatedOrder = await Order.findById(order._id)
      .populate('customer', 'name phone email')
      .populate('restaurant', 'name address phone')
      .populate('items.menuItem', 'name price');

    // Emit socket event for restaurant (will be handled in server.js)
    if (global.io) {
      global.io.to(`restaurant_${restaurant}`).emit('new_order', populatedOrder);
    }

    res.status(201).json({ success: true, order: populatedOrder });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get all orders for customer
exports.getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({ customer: req.user._id })
      .populate('restaurant', 'name logo address phone')
      .populate('driver', 'name phone')
      .sort('-createdAt');

    res.json({ success: true, count: orders.length, orders });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get orders for restaurant owner
exports.getRestaurantOrders = async (req, res) => {
  try {
    const { status } = req.query;
    const restaurants = await Restaurant.find({ owner: req.user._id }).select('_id');
    const restaurantIds = restaurants.map(r => r._id);

    let query = { restaurant: { $in: restaurantIds } };
    if (status) {
      query.status = status;
    }

    const orders = await Order.find(query)
      .populate('customer', 'name phone address')
      .populate('restaurant', 'name')
      .populate('driver', 'name phone')
      .populate('items.menuItem', 'name')
      .sort('-createdAt');

    res.json({ success: true, count: orders.length, orders });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get orders for driver
exports.getDriverOrders = async (req, res) => {
  try {
    const { status } = req.query;
    let query = { driver: req.user._id };

    if (status) {
      query.status = status;
    }

    const orders = await Order.find(query)
      .populate('customer', 'name phone')
      .populate('restaurant', 'name address phone')
      .populate('items.menuItem', 'name')
      .sort('-createdAt');

    res.json({ success: true, count: orders.length, orders });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get available orders for drivers to pick up
exports.getAvailableOrders = async (req, res) => {
  try {
    const orders = await Order.find({
      status: 'ready',
      driver: null
    })
      .populate('customer', 'name phone')
      .populate('restaurant', 'name address phone')
      .sort('-createdAt')
      .limit(20);

    res.json({ success: true, count: orders.length, orders });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get single order
exports.getOrderById = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id)
      .populate('customer', 'name phone email')
      .populate('restaurant', 'name address phone logo')
      .populate('driver', 'name phone driverDetails')
      .populate('items.menuItem', 'name price image');

    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    // Check authorization
    const isCustomer = order.customer._id.toString() === req.user._id.toString();
    const isDriver = order.driver && order.driver._id.toString() === req.user._id.toString();
    const restaurant = await Restaurant.findById(order.restaurant._id);
    const isRestaurantOwner = restaurant && restaurant.owner.toString() === req.user._id.toString();

    if (!isCustomer && !isDriver && !isRestaurantOwner && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized to view this order' });
    }

    res.json({ success: true, order });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update order status (restaurant or driver)
exports.updateOrderStatus = async (req, res) => {
  try {
    const { status, note } = req.body;
    const order = await Order.findById(req.params.id)
      .populate('restaurant')
      .populate('driver');

    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    // Authorization check
    const restaurant = await Restaurant.findById(order.restaurant._id);
    const isRestaurantOwner = restaurant.owner.toString() === req.user._id.toString();
    const isDriver = order.driver && order.driver._id.toString() === req.user._id.toString();

    if (!isRestaurantOwner && !isDriver && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized to update this order' });
    }

    // Update status
    order.status = status;
    order.statusHistory.push({
      status,
      timestamp: new Date(),
      note: note || `Order status updated to ${status}`
    });

    if (status === 'delivered') {
      order.actualDeliveryTime = new Date();

      // Update driver's total deliveries
      if (order.driver) {
        await User.findByIdAndUpdate(order.driver._id, {
          $inc: { 'driverDetails.totalDeliveries': 1 }
        });
      }
    }

    await order.save();

    // Emit socket events
    if (global.io) {
      global.io.to(`order_${order._id}`).emit('order_status_updated', order);
      global.io.to(`customer_${order.customer}`).emit('order_status_updated', order);
    }

    res.json({ success: true, order });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Assign driver to order
exports.assignDriver = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    if (order.status !== 'ready') {
      return res.status(400).json({ message: 'Order is not ready for pickup' });
    }

    if (order.driver) {
      return res.status(400).json({ message: 'Order already has a driver assigned' });
    }

    // Assign current user (driver) to order
    order.driver = req.user._id;
    order.status = 'assigned';
    order.statusHistory.push({
      status: 'assigned',
      timestamp: new Date(),
      note: 'Driver assigned to order'
    });

    await order.save();

    // Emit socket events
    if (global.io) {
      global.io.to(`order_${order._id}`).emit('driver_assigned', order);
      global.io.to(`customer_${order.customer}`).emit('driver_assigned', order);
    }

    res.json({ success: true, order });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Cancel order
exports.cancelOrder = async (req, res) => {
  try {
    const { reason } = req.body;
    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    // Only customer can cancel before certain statuses
    if (order.customer.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized to cancel this order' });
    }

    if (['picked_up', 'on_the_way', 'delivered'].includes(order.status)) {
      return res.status(400).json({ message: 'Cannot cancel order at this stage' });
    }

    order.status = 'cancelled';
    order.cancellationReason = reason;
    order.statusHistory.push({
      status: 'cancelled',
      timestamp: new Date(),
      note: reason || 'Order cancelled by customer'
    });

    await order.save();

    // Emit socket events
    if (global.io) {
      global.io.to(`order_${order._id}`).emit('order_cancelled', order);
      if (order.restaurant) {
        global.io.to(`restaurant_${order.restaurant}`).emit('order_cancelled', order);
      }
      if (order.driver) {
        global.io.to(`driver_${order.driver}`).emit('order_cancelled', order);
      }
    }

    res.json({ success: true, order });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Add rating to order
exports.rateOrder = async (req, res) => {
  try {
    const { food, delivery, comment } = req.body;
    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    if (order.customer.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to rate this order' });
    }

    if (order.status !== 'delivered') {
      return res.status(400).json({ message: 'Can only rate delivered orders' });
    }

    order.rating = { food, delivery, comment };
    await order.save();

    // Update restaurant rating
    const restaurant = await Restaurant.findById(order.restaurant);
    if (restaurant && food) {
      const totalRating = (restaurant.rating * restaurant.totalReviews + food) / (restaurant.totalReviews + 1);
      restaurant.rating = Math.round(totalRating * 10) / 10;
      restaurant.totalReviews += 1;
      await restaurant.save();
    }

    // Update driver rating
    if (order.driver && delivery) {
      const driver = await User.findById(order.driver);
      if (driver && driver.driverDetails) {
        const totalRating = (driver.driverDetails.rating * driver.driverDetails.totalDeliveries + delivery) / (driver.driverDetails.totalDeliveries + 1);
        driver.driverDetails.rating = Math.round(totalRating * 10) / 10;
        await driver.save();
      }
    }

    res.json({ success: true, order });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const express = require('express');
const http = require('http');
const socketIo = require('socket.io');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/database');

// Load env variables
dotenv.config();

// Connect to database
connectDB();

// Initialize express app
const app = express();
const server = http.createServer(app);

// Initialize Socket.io with CORS
const io = socketIo(server, {
  cors: {
    origin: ['http://localhost:3000', 'http://localhost:3001', 'http://localhost:3002'],
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    credentials: true
  }
});

// Make io accessible globally
global.io = io;

// Middleware
app.use(cors({
  origin: ['http://localhost:3000', 'http://localhost:3001', 'http://localhost:3002'],
  credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/restaurants', require('./routes/restaurants'));
app.use('/api/menu', require('./routes/menu'));
app.use('/api/orders', require('./routes/orders'));

// Basic route
app.get('/', (req, res) => {
  res.json({ message: 'Food Delivery API is running' });
});

// Socket.io connection handling
io.on('connection', (socket) => {
  console.log('New client connected:', socket.id);

  // Join rooms based on user role
  socket.on('join_room', (data) => {
    const { userId, role, restaurantId, orderId } = data;

    if (userId) {
      socket.join(`user_${userId}`);
      console.log(`User ${userId} joined their room`);
    }

    if (role === 'customer' && userId) {
      socket.join(`customer_${userId}`);
      console.log(`Customer ${userId} joined customer room`);
    }

    if (role === 'restaurant' && restaurantId) {
      socket.join(`restaurant_${restaurantId}`);
      console.log(`Restaurant ${restaurantId} joined restaurant room`);
    }

    if (role === 'driver' && userId) {
      socket.join(`driver_${userId}`);
      console.log(`Driver ${userId} joined driver room`);
    }

    if (orderId) {
      socket.join(`order_${orderId}`);
      console.log(`Joined order room: ${orderId}`);
    }
  });

  // Driver location update
  socket.on('update_driver_location', (data) => {
    const { orderId, location } = data;
    io.to(`order_${orderId}`).emit('driver_location_updated', location);
  });

  // Order status updates
  socket.on('order_status_change', (data) => {
    const { orderId, status } = data;
    io.to(`order_${orderId}`).emit('order_status_updated', { orderId, status });
  });

  // Typing indicators for chat (if implementing chat feature)
  socket.on('typing', (data) => {
    const { orderId, userId, isTyping } = data;
    socket.to(`order_${orderId}`).emit('user_typing', { userId, isTyping });
  });

  socket.on('disconnect', () => {
    console.log('Client disconnected:', socket.id);
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    message: 'Something went wrong!',
    error: process.env.NODE_ENV === 'development' ? err.message : undefined
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ message: 'Route not found' });
});

const PORT = process.env.PORT || 5000;

server.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
  console.log(`Socket.io is running on port ${PORT}`);
});

module.exports = { app, server, io };

# Food Delivery Platform - Full Stack Application

A comprehensive full-stack food delivery application similar to Swiggy, Zomato, and DoorDash, featuring three separate dashboards for customers, restaurant owners, and delivery drivers.

## Features

### Customer Application
- Browse and search restaurants
- Filter by cuisine, rating, and availability
- View restaurant menus with detailed item information
- Add items to cart with quantity management
- Place orders with delivery address and payment method selection
- Track order status in real-time
- View order history
- Rate completed orders

### Restaurant Owner Dashboard
- Manage restaurant profile and information
- Add, edit, and delete menu items
- Toggle menu item availability
- View incoming orders in real-time
- Update order status (pending → confirmed → preparing → ready)
- Filter orders by status
- Manage multiple restaurants (if applicable)

### Driver Dashboard
- View available orders ready for pickup
- Accept delivery orders
- Manage active deliveries
- Update delivery status (assigned → picked up → on the way → delivered)
- View completed deliveries
- Real-time order notifications

## Technology Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB
- **Socket.io** - Real-time communication
- **JWT** - Authentication
- **bcryptjs** - Password hashing

### Frontend (All 3 Apps)
- **React** - UI library
- **React Router** - Navigation
- **Axios** - HTTP client
- **Socket.io-client** - Real-time updates
- **CSS3** - Styling

## Project Structure

```
MR-DEAD-EYEZ24/
├── backend/                    # Express backend API
│   ├── src/
│   │   ├── models/            # Database models
│   │   ├── routes/            # API routes
│   │   ├── controllers/       # Business logic
│   │   ├── middleware/        # Auth & validation
│   │   ├── config/            # Configuration files
│   │   ├── utils/             # Utility functions
│   │   └── server.js          # Entry point
│   └── package.json
│
├── customer-app/              # Customer React app (Port 3000)
│   ├── src/
│   │   ├── components/        # Reusable components
│   │   ├── pages/             # Page components
│   │   ├── context/           # Context providers
│   │   ├── services/          # API services
│   │   └── styles/            # CSS files
│   └── package.json
│
├── restaurant-dashboard/      # Restaurant owner dashboard (Port 3001)
│   ├── src/
│   │   ├── pages/             # Dashboard pages
│   │   ├── context/           # Auth context
│   │   ├── services/          # API services
│   │   └── styles/            # CSS files
│   └── package.json
│
├── driver-dashboard/          # Driver dashboard (Port 3002)
│   ├── src/
│   │   ├── pages/             # Dashboard pages
│   │   ├── context/           # Auth context
│   │   ├── services/          # API services
│   │   └── styles/            # CSS files
│   └── package.json
│
└── README.md
```

## Prerequisites

Before running this application, make sure you have installed:

- **Node.js** (v16 or higher)
- **npm** or **yarn**
- **MongoDB** (local or Atlas cloud)

## Installation & Setup

### 1. Clone the Repository

```bash
git clone <repository-url>
cd MR-DEAD-EYEZ24
```

### 2. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Edit .env file with your configuration
# PORT=5000
# MONGODB_URI=mongodb://localhost:27017/food-delivery
# JWT_SECRET=your-secret-key-here
# NODE_ENV=development

# Start the backend server
npm run dev
```

The backend server will start on `http://localhost:5000`

### 3. Customer App Setup

Open a new terminal:

```bash
# Navigate to customer app directory
cd customer-app

# Install dependencies
npm install

# Start the customer app
npm start
```

The customer app will start on `http://localhost:3000`

### 4. Restaurant Dashboard Setup

Open a new terminal:

```bash
# Navigate to restaurant dashboard directory
cd restaurant-dashboard

# Install dependencies
npm install

# Start the restaurant dashboard
npm start
```

The restaurant dashboard will start on `http://localhost:3001`

### 5. Driver Dashboard Setup

Open a new terminal:

```bash
# Navigate to driver dashboard directory
cd driver-dashboard

# Install dependencies
npm install

# Start the driver dashboard
npm start
```

The driver dashboard will start on `http://localhost:3002`

## Usage Guide

### For Customers

1. **Register/Login**
   - Go to `http://localhost:3000`
   - Click "Register" to create a new account
   - Fill in your details with role as "customer" (default)

2. **Browse Restaurants**
   - View all available restaurants on the home page
   - Use search and filters to find specific cuisines or ratings

3. **Place an Order**
   - Click on a restaurant to view its menu
   - Add items to your cart
   - Go to cart and proceed to checkout
   - Fill in delivery address and payment method
   - Confirm your order

4. **Track Orders**
   - Go to "My Orders" to see all your orders
   - Click on an order to see detailed status
   - Track real-time status updates

### For Restaurant Owners

1. **Register/Login**
   - Go to `http://localhost:3001`
   - Register with role as "restaurant"
   - Login with your credentials

2. **Create Restaurant**
   - After login, create your restaurant profile
   - Add restaurant details, address, cuisine types, etc.

3. **Manage Menu**
   - Click "Manage Menu" from the dashboard
   - Add new menu items with details
   - Edit or delete existing items
   - Toggle item availability

4. **Handle Orders**
   - View incoming orders on the dashboard
   - Update order status as you prepare food
   - Mark orders as ready when completed
   - Real-time notifications for new orders

### For Drivers

1. **Register/Login**
   - Go to `http://localhost:3002`
   - Register with role as "driver"
   - Add vehicle details during registration

2. **Accept Orders**
   - View available orders ready for pickup
   - Click "Accept Order" to take a delivery

3. **Manage Deliveries**
   - View your active deliveries
   - Update status as you progress (picked up → on the way → delivered)
   - View completed deliveries history

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get user profile
- `PUT /api/auth/profile` - Update profile

### Restaurants
- `GET /api/restaurants` - Get all restaurants
- `GET /api/restaurants/:id` - Get restaurant by ID
- `POST /api/restaurants` - Create restaurant (auth required)
- `PUT /api/restaurants/:id` - Update restaurant (auth required)
- `GET /api/restaurants/my/restaurants` - Get user's restaurants

### Menu Items
- `GET /api/menu/restaurant/:restaurantId` - Get menu by restaurant
- `GET /api/menu/:id` - Get menu item by ID
- `POST /api/menu` - Create menu item (auth required)
- `PUT /api/menu/:id` - Update menu item (auth required)
- `DELETE /api/menu/:id` - Delete menu item (auth required)

### Orders
- `POST /api/orders` - Create order (customer auth required)
- `GET /api/orders/my/orders` - Get customer orders
- `GET /api/orders/restaurant/orders` - Get restaurant orders
- `GET /api/orders/driver/orders` - Get driver orders
- `GET /api/orders/driver/available` - Get available orders for drivers
- `PUT /api/orders/:id/status` - Update order status
- `POST /api/orders/:id/assign` - Assign driver to order

## Real-time Features

The application uses Socket.io for real-time updates:

- **New Order Notifications**: Restaurants receive instant notifications when new orders arrive
- **Order Status Updates**: Customers see real-time updates as their order progresses
- **Driver Assignment**: Customers are notified when a driver is assigned
- **Delivery Tracking**: Real-time location updates during delivery

## Database Models

### User
- Handles customers, restaurant owners, and drivers
- Includes authentication and role-based access
- Driver-specific fields for vehicle info

### Restaurant
- Restaurant profile and information
- Opening hours and delivery settings
- Ratings and reviews

### MenuItem
- Menu items with categories
- Dietary information (vegetarian, vegan, gluten-free)
- Availability status

### Order
- Complete order information
- Status tracking with history
- Pricing breakdown
- Customer and restaurant references

## Security Features

- JWT-based authentication
- Password hashing with bcryptjs
- Role-based access control
- Protected API routes
- Input validation

## Future Enhancements

- Payment gateway integration (Stripe/PayPal)
- Real-time driver location tracking on map
- Push notifications
- Advanced search with geolocation
- Reviews and ratings system
- Promotional codes and discounts
- Order scheduling
- Multiple payment methods
- Chat system between customer, restaurant, and driver

## Troubleshooting

### Common Issues

1. **MongoDB Connection Error**
   - Ensure MongoDB is running
   - Check MONGODB_URI in .env file
   - For MongoDB Atlas, whitelist your IP address

2. **Port Already in Use**
   - Check if ports 3000, 3001, 3002, or 5000 are already in use
   - Change PORT in package.json or .env file

3. **CORS Errors**
   - Ensure backend CORS is configured for all frontend URLs
   - Check that backend is running on port 5000

4. **Socket.io Connection Issues**
   - Verify backend Socket.io is properly configured
   - Check firewall settings

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## License

This project is open-source and available under the MIT License.

## Support

For issues and questions, please open an issue in the GitHub repository.

---

Built with ❤️ using the MERN Stack

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { restaurantAPI, orderAPI } from '../services/api';
import io from 'socket.io-client';
import '../styles/Dashboard.css';

const Dashboard = () => {
  const [restaurants, setRestaurants] = useState([]);
  const [selectedRestaurant, setSelectedRestaurant] = useState(null);
  const [orders, setOrders] = useState([]);
  const [filter, setFilter] = useState('all');
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchRestaurants();
  }, []);

  useEffect(() => {
    if (selectedRestaurant) {
      fetchOrders();

      // Setup Socket.io connection
      const socket = io('http://localhost:5000');
      socket.emit('join_room', {
        role: 'restaurant',
        restaurantId: selectedRestaurant._id,
      });

      socket.on('new_order', (order) => {
        if (order.restaurant._id === selectedRestaurant._id) {
          setOrders((prev) => [order, ...prev]);
          alert('New order received!');
        }
      });

      return () => socket.disconnect();
    }
  }, [selectedRestaurant]);

  const fetchRestaurants = async () => {
    try {
      const response = await restaurantAPI.getMyRestaurants();
      setRestaurants(response.data.restaurants);
      if (response.data.restaurants.length > 0) {
        setSelectedRestaurant(response.data.restaurants[0]);
      }
    } catch (error) {
      console.error('Error fetching restaurants:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchOrders = async () => {
    try {
      const params = filter !== 'all' ? { status: filter } : {};
      const response = await orderAPI.getRestaurantOrders(params);
      setOrders(response.data.orders);
    } catch (error) {
      console.error('Error fetching orders:', error);
    }
  };

  const handleUpdateOrderStatus = async (orderId, newStatus) => {
    try {
      await orderAPI.updateStatus(orderId, newStatus, `Order status updated to ${newStatus}`);
      fetchOrders();
    } catch (error) {
      console.error('Error updating order status:', error);
      alert('Failed to update order status');
    }
  };

  const getNextStatus = (currentStatus) => {
    const statusFlow = {
      pending: 'confirmed',
      confirmed: 'preparing',
      preparing: 'ready',
    };
    return statusFlow[currentStatus];
  };

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  if (restaurants.length === 0) {
    return (
      <div className="no-restaurant">
        <h2>No Restaurant Found</h2>
        <p>Please create a restaurant to start managing orders</p>
        <button onClick={() => navigate('/restaurant/create')}>Create Restaurant</button>
      </div>
    );
  }

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <div>
          <h1>Restaurant Dashboard</h1>
          <select
            value={selectedRestaurant?._id || ''}
            onChange={(e) => {
              const restaurant = restaurants.find((r) => r._id === e.target.value);
              setSelectedRestaurant(restaurant);
            }}
          >
            {restaurants.map((restaurant) => (
              <option key={restaurant._id} value={restaurant._id}>
                {restaurant.name}
              </option>
            ))}
          </select>
        </div>
        <div className="header-actions">
          <button onClick={() => navigate('/menu')}>Manage Menu</button>
          <button onClick={() => navigate('/restaurant/edit')}>Edit Restaurant</button>
        </div>
      </div>

      <div className="filter-tabs">
        <button
          className={filter === 'all' ? 'active' : ''}
          onClick={() => setFilter('all')}
        >
          All Orders
        </button>
        <button
          className={filter === 'pending' ? 'active' : ''}
          onClick={() => setFilter('pending')}
        >
          Pending
        </button>
        <button
          className={filter === 'confirmed' ? 'active' : ''}
          onClick={() => setFilter('confirmed')}
        >
          Confirmed
        </button>
        <button
          className={filter === 'preparing' ? 'active' : ''}
          onClick={() => setFilter('preparing')}
        >
          Preparing
        </button>
        <button
          className={filter === 'ready' ? 'active' : ''}
          onClick={() => setFilter('ready')}
        >
          Ready
        </button>
      </div>

      <div className="orders-grid">
        {orders.length === 0 ? (
          <div className="no-orders">No orders found</div>
        ) : (
          orders.map((order) => (
            <div key={order._id} className="order-card">
              <div className="order-header">
                <div>
                  <h3>Order #{order.orderNumber}</h3>
                  <p className="customer-name">{order.customer.name}</p>
                </div>
                <span className={`status status-${order.status}`}>
                  {order.status}
                </span>
              </div>

              <div className="order-items">
                {order.items.map((item, idx) => (
                  <div key={idx} className="order-item">
                    {item.name} x {item.quantity}
                  </div>
                ))}
              </div>

              <div className="order-details">
                <p><strong>Phone:</strong> {order.customer.phone}</p>
                <p><strong>Address:</strong> {order.deliveryAddress.street}, {order.deliveryAddress.city}</p>
                {order.specialInstructions && (
                  <p><strong>Instructions:</strong> {order.specialInstructions}</p>
                )}
                <p><strong>Total:</strong> ${order.pricing.total.toFixed(2)}</p>
                <p><strong>Payment:</strong> {order.paymentMethod}</p>
              </div>

              <div className="order-actions">
                {getNextStatus(order.status) && (
                  <button
                    className="btn-primary"
                    onClick={() => handleUpdateOrderStatus(order._id, getNextStatus(order.status))}
                  >
                    Mark as {getNextStatus(order.status)}
                  </button>
                )}
                <button
                  className="btn-view"
                  onClick={() => navigate(`/orders/${order._id}`)}
                >
                  View Details
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Dashboard;

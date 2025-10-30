import React, { useState, useEffect } from 'react';
import { orderAPI } from '../services/api';
import io from 'socket.io-client';
import '../styles/Dashboard.css';

const Dashboard = () => {
  const [availableOrders, setAvailableOrders] = useState([]);
  const [myOrders, setMyOrders] = useState([]);
  const [activeTab, setActiveTab] = useState('available');

  useEffect(() => {
    fetchOrders();

    const socket = io('http://localhost:5000');
    socket.on('new_order', () => {
      fetchOrders();
    });

    return () => socket.disconnect();
  }, [activeTab]);

  const fetchOrders = async () => {
    try {
      if (activeTab === 'available') {
        const response = await orderAPI.getAvailableOrders();
        setAvailableOrders(response.data.orders);
      } else {
        const response = await orderAPI.getMyOrders({ status: activeTab === 'active' ? 'assigned,picked_up,on_the_way' : 'delivered' });
        setMyOrders(response.data.orders);
      }
    } catch (error) {
      console.error('Error fetching orders:', error);
    }
  };

  const handleAcceptOrder = async (orderId) => {
    try {
      await orderAPI.assignDriver(orderId);
      alert('Order accepted!');
      fetchOrders();
    } catch (error) {
      alert('Failed to accept order');
    }
  };

  const handleUpdateStatus = async (orderId, newStatus) => {
    try {
      await orderAPI.updateStatus(orderId, newStatus, `Order ${newStatus}`);
      fetchOrders();
    } catch (error) {
      alert('Failed to update order status');
    }
  };

  const getNextStatus = (currentStatus) => {
    const statusFlow = {
      assigned: 'picked_up',
      picked_up: 'on_the_way',
      on_the_way: 'delivered',
    };
    return statusFlow[currentStatus];
  };

  const orders = activeTab === 'available' ? availableOrders : myOrders;

  return (
    <div className="driver-dashboard">
      <h1>Driver Dashboard</h1>

      <div className="tabs">
        <button
          className={activeTab === 'available' ? 'active' : ''}
          onClick={() => setActiveTab('available')}
        >
          Available Orders
        </button>
        <button
          className={activeTab === 'active' ? 'active' : ''}
          onClick={() => setActiveTab('active')}
        >
          My Active Orders
        </button>
        <button
          className={activeTab === 'completed' ? 'active' : ''}
          onClick={() => setActiveTab('completed')}
        >
          Completed
        </button>
      </div>

      <div className="orders-list">
        {orders.length === 0 ? (
          <div className="no-orders">No orders available</div>
        ) : (
          orders.map((order) => (
            <div key={order._id} className="order-card">
              <div className="order-header">
                <h3>Order #{order.orderNumber}</h3>
                <span className={`status status-${order.status}`}>{order.status}</span>
              </div>

              <div className="order-info">
                <p><strong>Restaurant:</strong> {order.restaurant.name}</p>
                <p><strong>Address:</strong> {order.restaurant.address.street}, {order.restaurant.address.city}</p>
                <p><strong>Customer:</strong> {order.customer.name}</p>
                <p><strong>Delivery To:</strong> {order.deliveryAddress.street}, {order.deliveryAddress.city}</p>
                <p><strong>Phone:</strong> {order.deliveryAddress.phoneNumber || order.customer.phone}</p>
                <p><strong>Total:</strong> ${order.pricing.total.toFixed(2)}</p>
              </div>

              {activeTab === 'available' ? (
                <button
                  className="accept-btn"
                  onClick={() => handleAcceptOrder(order._id)}
                >
                  Accept Order
                </button>
              ) : activeTab === 'active' && getNextStatus(order.status) ? (
                <button
                  className="update-btn"
                  onClick={() => handleUpdateStatus(order._id, getNextStatus(order.status))}
                >
                  Mark as {getNextStatus(order.status).replace('_', ' ')}
                </button>
              ) : null}
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Dashboard;

import React, { useState, useEffect } from 'react';
import { restaurantAPI, menuAPI } from '../services/api';
import '../styles/Menu.css';

const MenuManagement = () => {
  const [restaurants, setRestaurants] = useState([]);
  const [selectedRestaurant, setSelectedRestaurant] = useState(null);
  const [menuItems, setMenuItems] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    category: 'Main Course',
    price: '',
    isVegetarian: false,
    isVegan: false,
    preparationTime: 15,
  });

  useEffect(() => {
    fetchRestaurants();
  }, []);

  useEffect(() => {
    if (selectedRestaurant) {
      fetchMenuItems();
    }
  }, [selectedRestaurant]);

  const fetchRestaurants = async () => {
    const response = await restaurantAPI.getMyRestaurants();
    setRestaurants(response.data.restaurants);
    if (response.data.restaurants.length > 0) {
      setSelectedRestaurant(response.data.restaurants[0]);
    }
  };

  const fetchMenuItems = async () => {
    const response = await menuAPI.getByRestaurant(selectedRestaurant._id);
    setMenuItems(response.data.menuItems);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingItem) {
        await menuAPI.update(editingItem._id, formData);
      } else {
        await menuAPI.create({ ...formData, restaurant: selectedRestaurant._id });
      }
      fetchMenuItems();
      resetForm();
    } catch (error) {
      alert('Failed to save menu item');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this item?')) {
      await menuAPI.delete(id);
      fetchMenuItems();
    }
  };

  const handleToggleAvailability = async (id) => {
    await menuAPI.toggleAvailability(id);
    fetchMenuItems();
  };

  const resetForm = () => {
    setFormData({
      name: '',
      description: '',
      category: 'Main Course',
      price: '',
      isVegetarian: false,
      isVegan: false,
      preparationTime: 15,
    });
    setEditingItem(null);
    setShowForm(false);
  };

  const startEdit = (item) => {
    setEditingItem(item);
    setFormData({
      name: item.name,
      description: item.description,
      category: item.category,
      price: item.price,
      isVegetarian: item.isVegetarian,
      isVegan: item.isVegan,
      preparationTime: item.preparationTime,
    });
    setShowForm(true);
  };

  return (
    <div className="menu-management">
      <div className="menu-header">
        <h1>Menu Management</h1>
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
        <button onClick={() => setShowForm(!showForm)}>
          {showForm ? 'Cancel' : 'Add Item'}
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="menu-form">
          <input
            type="text"
            placeholder="Item Name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            required
          />
          <textarea
            placeholder="Description"
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            required
          />
          <select
            value={formData.category}
            onChange={(e) => setFormData({ ...formData, category: e.target.value })}
          >
            <option>Appetizers</option>
            <option>Main Course</option>
            <option>Desserts</option>
            <option>Beverages</option>
            <option>Snacks</option>
          </select>
          <input
            type="number"
            placeholder="Price"
            value={formData.price}
            onChange={(e) => setFormData({ ...formData, price: e.target.value })}
            required
          />
          <label>
            <input
              type="checkbox"
              checked={formData.isVegetarian}
              onChange={(e) => setFormData({ ...formData, isVegetarian: e.target.checked })}
            />
            Vegetarian
          </label>
          <button type="submit">{editingItem ? 'Update' : 'Add'} Item</button>
        </form>
      )}

      <div className="menu-items-list">
        {menuItems.map((item) => (
          <div key={item._id} className="menu-item-card">
            <h3>{item.name}</h3>
            <p>{item.description}</p>
            <p className="item-price">${item.price}</p>
            <p className="item-category">{item.category}</p>
            <div className="item-actions">
              <button onClick={() => handleToggleAvailability(item._id)}>
                {item.isAvailable ? 'Mark Unavailable' : 'Mark Available'}
              </button>
              <button onClick={() => startEdit(item)}>Edit</button>
              <button onClick={() => handleDelete(item._id)}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MenuManagement;

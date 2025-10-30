import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { restaurantAPI, menuAPI } from '../services/api';
import { useCart } from '../context/CartContext';
import '../styles/Restaurant.css';

const Restaurant = () => {
  const { id } = useParams();
  const [restaurant, setRestaurant] = useState(null);
  const [menuItems, setMenuItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const { addToCart } = useCart();

  useEffect(() => {
    fetchRestaurantData();
  }, [id]);

  const fetchRestaurantData = async () => {
    try {
      setLoading(true);
      const [restaurantRes, menuRes] = await Promise.all([
        restaurantAPI.getById(id),
        menuAPI.getByRestaurant(id, { available: true }),
      ]);
      setRestaurant(restaurantRes.data.restaurant);
      setMenuItems(menuRes.data.menuItems);
    } catch (error) {
      console.error('Error fetching restaurant data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = (item) => {
    if (!restaurant.isOpen) {
      alert('Restaurant is currently closed');
      return;
    }
    addToCart(item, restaurant);
    alert('Item added to cart!');
  };

  const categories = ['All', ...new Set(menuItems.map((item) => item.category))];

  const filteredItems =
    selectedCategory === 'All'
      ? menuItems
      : menuItems.filter((item) => item.category === selectedCategory);

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  if (!restaurant) {
    return <div className="error">Restaurant not found</div>;
  }

  return (
    <div className="restaurant-page">
      <div className="restaurant-header">
        <div className="restaurant-info">
          <h1>{restaurant.name}</h1>
          <p className="cuisine">{restaurant.cuisine.join(', ')}</p>
          <p className="description">{restaurant.description}</p>
          <div className="details">
            <span className="rating">★ {restaurant.rating} ({restaurant.totalReviews} reviews)</span>
            <span className="delivery-time">{restaurant.deliveryTime}</span>
            <span className="delivery-fee">${restaurant.deliveryFee} delivery</span>
            <span className="min-order">Min. order: ${restaurant.minimumOrder}</span>
          </div>
          {!restaurant.isOpen && (
            <div className="closed-alert">Restaurant is currently closed</div>
          )}
        </div>
      </div>

      <div className="menu-section">
        <div className="category-filter">
          {categories.map((category) => (
            <button
              key={category}
              className={selectedCategory === category ? 'active' : ''}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="menu-items">
          {filteredItems.length === 0 ? (
            <div className="no-items">No items available in this category</div>
          ) : (
            filteredItems.map((item) => (
              <div key={item._id} className="menu-item">
                {item.image && (
                  <img src={item.image} alt={item.name} className="item-image" />
                )}
                <div className="item-info">
                  <div className="item-header">
                    <h3>{item.name}</h3>
                    <div className="item-badges">
                      {item.isVegetarian && <span className="badge veg">VEG</span>}
                      {item.isVegan && <span className="badge vegan">VEGAN</span>}
                      {item.isGlutenFree && <span className="badge gf">GF</span>}
                    </div>
                  </div>
                  <p className="item-description">{item.description}</p>
                  {item.spiceLevel !== 'None' && (
                    <p className="spice-level">Spice: {item.spiceLevel}</p>
                  )}
                  <div className="item-footer">
                    <span className="price">${item.price}</span>
                    {item.preparationTime && (
                      <span className="prep-time">{item.preparationTime} mins</span>
                    )}
                    <button
                      className="add-to-cart-btn"
                      onClick={() => handleAddToCart(item)}
                      disabled={!restaurant.isOpen || !item.isAvailable}
                    >
                      {item.isAvailable ? 'Add to Cart' : 'Not Available'}
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default Restaurant;

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { restaurantAPI } from '../services/api';
import '../styles/Home.css';

const Home = () => {
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filter, setFilter] = useState({ cuisine: '', rating: '' });
  const navigate = useNavigate();

  useEffect(() => {
    fetchRestaurants();
  }, [filter]);

  const fetchRestaurants = async () => {
    try {
      setLoading(true);
      const params = {};
      if (filter.cuisine) params.cuisine = filter.cuisine;
      if (filter.rating) params.rating = filter.rating;
      if (searchTerm) params.search = searchTerm;

      const response = await restaurantAPI.getAll(params);
      setRestaurants(response.data.restaurants);
    } catch (error) {
      console.error('Error fetching restaurants:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    fetchRestaurants();
  };

  const handleRestaurantClick = (restaurantId) => {
    navigate(`/restaurant/${restaurantId}`);
  };

  return (
    <div className="home">
      <div className="hero">
        <h1>Order Food from Your Favorite Restaurants</h1>
        <p>Fast delivery to your doorstep</p>

        <form onSubmit={handleSearch} className="search-bar">
          <input
            type="text"
            placeholder="Search for restaurants or cuisines..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <button type="submit">Search</button>
        </form>

        <div className="filters">
          <select
            value={filter.cuisine}
            onChange={(e) => setFilter({ ...filter, cuisine: e.target.value })}
          >
            <option value="">All Cuisines</option>
            <option value="Indian">Indian</option>
            <option value="Chinese">Chinese</option>
            <option value="Italian">Italian</option>
            <option value="Mexican">Mexican</option>
            <option value="American">American</option>
          </select>

          <select
            value={filter.rating}
            onChange={(e) => setFilter({ ...filter, rating: e.target.value })}
          >
            <option value="">All Ratings</option>
            <option value="4">4+ Stars</option>
            <option value="4.5">4.5+ Stars</option>
          </select>
        </div>
      </div>

      <div className="restaurants-section">
        <h2>Available Restaurants</h2>

        {loading ? (
          <div className="loading">Loading restaurants...</div>
        ) : restaurants.length === 0 ? (
          <div className="no-results">No restaurants found</div>
        ) : (
          <div className="restaurants-grid">
            {restaurants.map((restaurant) => (
              <div
                key={restaurant._id}
                className="restaurant-card"
                onClick={() => handleRestaurantClick(restaurant._id)}
              >
                {restaurant.logo && (
                  <img
                    src={restaurant.logo}
                    alt={restaurant.name}
                    className="restaurant-logo"
                  />
                )}
                <div className="restaurant-info">
                  <h3>{restaurant.name}</h3>
                  <p className="cuisine">
                    {restaurant.cuisine.join(', ')}
                  </p>
                  <p className="description">{restaurant.description}</p>
                  <div className="restaurant-details">
                    <span className="rating">★ {restaurant.rating}</span>
                    <span className="delivery-time">{restaurant.deliveryTime}</span>
                    <span className="delivery-fee">
                      ${restaurant.deliveryFee} delivery
                    </span>
                  </div>
                  {!restaurant.isOpen && (
                    <div className="closed-badge">Currently Closed</div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;

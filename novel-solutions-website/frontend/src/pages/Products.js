import React, { useState, useEffect } from 'react';
import { FaCheckCircle } from 'react-icons/fa';
import { supabase } from '../config/supabase';
import './Products.css';

const Products = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('All');

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .eq('is_active', true);

      if (error) throw error;

      setProducts(data || []);
    } catch (error) {
      console.error('Error fetching products:', error);
    } finally {
      setLoading(false);
    }
  };

  const categories = ['All', 'Cubicles', 'Partitions', 'Cladding'];

  const filteredProducts = selectedCategory === 'All'
    ? products
    : products.filter(p => p.category === selectedCategory);

  return (
    <div className="products-page">
      {/* Page Header */}
      <section className="page-header">
        <div className="container">
          <h1>Our Products</h1>
          <p>Premium Washroom Infrastructure Solutions</p>
        </div>
      </section>

      {/* Category Filter */}
      <section className="category-filter">
        <div className="container">
          <div className="filter-buttons">
            {categories.map((category) => (
              <button
                key={category}
                className={`filter-btn ${selectedCategory === category ? 'active' : ''}`}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="products-list">
        <div className="container">
          {loading ? (
            <div className="loading">Loading products...</div>
          ) : filteredProducts.length > 0 ? (
            <div className="products-grid">
              {filteredProducts.map((product) => (
                <div key={product.id} className="product-card">
                  <div className="product-image">
                    <img src={product.image_url} alt={product.name} />
                    <div className="product-category">{product.category}</div>
                  </div>
                  <div className="product-info">
                    <h3>{product.name}</h3>
                    <p>{product.description}</p>
                    {product.features && (
                      <ul className="features-list">
                        {product.features.map((feature, index) => (
                          <li key={index}>
                            <FaCheckCircle /> {feature}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="no-products">
              <p>No products found in this category.</p>
            </div>
          )}
        </div>
      </section>

      {/* Product Details Section */}
      <section className="product-details-section">
        <div className="container">
          <div className="details-grid">
            <div className="detail-card">
              <h3>Toilet Cubicles</h3>
              <p>
                Our toilet cubicles are designed for durability and aesthetics.
                Made from high-quality materials, they are water-resistant,
                easy to clean, and available in various colors and finishes.
              </p>
              <ul>
                <li><FaCheckCircle /> Phenolic compact board</li>
                <li><FaCheckCircle /> Pre-laminated particle board</li>
                <li><FaCheckCircle /> HPL (High Pressure Laminate)</li>
                <li><FaCheckCircle /> Customizable dimensions</li>
              </ul>
            </div>

            <div className="detail-card">
              <h3>Toilet Partitions</h3>
              <p>
                Premium quality partitions offering maximum privacy and durability.
                Designed for high-traffic commercial spaces with easy installation
                and minimal maintenance requirements.
              </p>
              <ul>
                <li><FaCheckCircle /> Impact resistant</li>
                <li><FaCheckCircle /> Corrosion proof hardware</li>
                <li><FaCheckCircle /> Multiple mounting options</li>
                <li><FaCheckCircle /> Floor to ceiling options</li>
              </ul>
            </div>

            <div className="detail-card">
              <h3>Wall Cladding</h3>
              <p>
                Stylish and functional wall cladding solutions that are waterproof,
                scratch-resistant, and easy to maintain. Perfect for washrooms and
                high-moisture areas.
              </p>
              <ul>
                <li><FaCheckCircle /> 100% waterproof</li>
                <li><FaCheckCircle /> Scratch and stain resistant</li>
                <li><FaCheckCircle /> Various textures and colors</li>
                <li><FaCheckCircle /> Long-lasting finish</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Products;

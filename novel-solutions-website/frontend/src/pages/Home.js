import React from 'react';
import { Link } from 'react-router-dom';
import {
  FaCheckCircle,
  FaAward,
  FaUsers,
  FaBuilding,
  FaArrowRight
} from 'react-icons/fa';
import './Home.css';

const Home = () => {
  const features = [
    {
      icon: <FaAward />,
      title: 'Premium Quality',
      description: 'High-quality materials ensuring durability and longevity'
    },
    {
      icon: <FaUsers />,
      title: 'Expert Team',
      description: 'Experienced professionals dedicated to excellence'
    },
    {
      icon: <FaBuilding />,
      title: 'Custom Solutions',
      description: 'Tailored designs to meet your specific requirements'
    },
    {
      icon: <FaCheckCircle />,
      title: 'On-Time Delivery',
      description: 'Committed to completing projects within deadlines'
    }
  ];

  const products = [
    {
      title: 'Toilet Cubicles',
      description: 'Durable and stylish cubicles for commercial spaces',
      image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=500'
    },
    {
      title: 'Toilet Partitions',
      description: 'Premium partitions offering privacy and durability',
      image: 'https://images.unsplash.com/photo-1604014237800-1c9102c219da?w=500'
    },
    {
      title: 'Wall Cladding',
      description: 'Aesthetic and waterproof wall cladding solutions',
      image: 'https://images.unsplash.com/photo-1615874694520-474822394e73?w=500'
    }
  ];

  const industries = [
    'Airports',
    'Schools & Universities',
    'Hospitals & Healthcare',
    'Corporate Offices',
    'Shopping Malls',
    'Hotels & Resorts',
    'Sports Complexes',
    'Railway Stations'
  ];

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <h1 className="hero-title">Premium Washroom Infrastructure Solutions</h1>
          <p className="hero-subtitle">
            Leading provider of toilet cubicles, partitions, and wall cladding
            for commercial and institutional spaces
          </p>
          <div className="hero-buttons">
            <Link to="/products" className="btn btn-primary">
              View Products <FaArrowRight />
            </Link>
            <Link to="/contact" className="btn btn-secondary">
              Get Quote
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="container">
          <h2 className="section-title">Why Choose Novel Solutions?</h2>
          <div className="features-grid">
            {features.map((feature, index) => (
              <div key={index} className="feature-card">
                <div className="feature-icon">{feature.icon}</div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="products-section">
        <div className="container">
          <h2 className="section-title">Our Products</h2>
          <p className="section-subtitle">
            Comprehensive range of washroom infrastructure solutions
          </p>
          <div className="products-grid">
            {products.map((product, index) => (
              <div key={index} className="product-card">
                <div className="product-image">
                  <img src={product.image} alt={product.title} />
                </div>
                <div className="product-content">
                  <h3>{product.title}</h3>
                  <p>{product.description}</p>
                  <Link to="/products" className="product-link">
                    Learn More <FaArrowRight />
                  </Link>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center">
            <Link to="/products" className="btn btn-primary">
              View All Products
            </Link>
          </div>
        </div>
      </section>

      {/* Industries Section */}
      <section className="industries-section">
        <div className="container">
          <h2 className="section-title">Industries We Serve</h2>
          <p className="section-subtitle">
            Trusted by leading organizations across various sectors
          </p>
          <div className="industries-grid">
            {industries.map((industry, index) => (
              <div key={index} className="industry-card">
                <FaCheckCircle className="industry-icon" />
                <span>{industry}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-content">
            <h2>Ready to Transform Your Washroom Space?</h2>
            <p>Get in touch with us for a free consultation and quote</p>
            <Link to="/contact" className="btn btn-light">
              Contact Us Now
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;

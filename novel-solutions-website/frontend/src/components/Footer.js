import React from 'react';
import { Link } from 'react-router-dom';
import {
  FaFacebookF,
  FaTwitter,
  FaLinkedinIn,
  FaInstagram,
  FaMapMarkerAlt,
  FaPhone,
  FaEnvelope
} from 'react-icons/fa';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>Novel Solutions</h3>
            <p>
              Leading provider of premium toilet cubicles, partitions, and wall cladding
              solutions for commercial and institutional spaces across India.
            </p>
            <div className="social-links">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">
                <FaFacebookF />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">
                <FaTwitter />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
                <FaLinkedinIn />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
                <FaInstagram />
              </a>
            </div>
          </div>

          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/products">Products</Link></li>
              <li><Link to="/services">Services</Link></li>
              <li><Link to="/gallery">Gallery</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Our Products</h4>
            <ul>
              <li><Link to="/products">Toilet Cubicles</Link></li>
              <li><Link to="/products">Toilet Partitions</Link></li>
              <li><Link to="/products">Wall Cladding</Link></li>
              <li><Link to="/products">Washroom Accessories</Link></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Contact Info</h4>
            <div className="contact-item">
              <FaMapMarkerAlt />
              <p>Chennai, Tamil Nadu, India</p>
            </div>
            <div className="contact-item">
              <FaPhone />
              <p>+91 98765 43210</p>
            </div>
            <div className="contact-item">
              <FaEnvelope />
              <p>info@novelsolutions.co.in</p>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {currentYear} Novel Solutions. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

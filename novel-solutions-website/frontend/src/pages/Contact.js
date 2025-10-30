import React, { useState } from 'react';
import axios from 'axios';
import {
  FaMapMarkerAlt,
  FaPhone,
  FaEnvelope,
  FaClock,
  FaPaperPlane
} from 'react-icons/fa';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    subject: '',
    message: ''
  });

  const [quoteData, setQuoteData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    product_type: '',
    quantity: '',
    location: '',
    requirements: ''
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });
  const [activeTab, setActiveTab] = useState('contact'); // 'contact' or 'quote'

  const handleContactChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleQuoteChange = (e) => {
    setQuoteData({
      ...quoteData,
      [e.target.name]: e.target.value
    });
  };

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage({ type: '', text: '' });

    try {
      const response = await axios.post('http://localhost:5000/api/contact', formData);

      if (response.data.success) {
        setMessage({
          type: 'success',
          text: 'Thank you! We will get back to you soon.'
        });
        setFormData({
          name: '',
          email: '',
          phone: '',
          company: '',
          subject: '',
          message: ''
        });
      }
    } catch (error) {
      setMessage({
        type: 'error',
        text: error.response?.data?.message || 'Failed to send message. Please try again.'
      });
    } finally {
      setLoading(false);
    }
  };

  const handleQuoteSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage({ type: '', text: '' });

    try {
      const response = await axios.post('http://localhost:5000/api/quote', quoteData);

      if (response.data.success) {
        setMessage({
          type: 'success',
          text: 'Quote request submitted successfully! We will contact you soon.'
        });
        setQuoteData({
          name: '',
          email: '',
          phone: '',
          company: '',
          product_type: '',
          quantity: '',
          location: '',
          requirements: ''
        });
      }
    } catch (error) {
      setMessage({
        type: 'error',
        text: error.response?.data?.message || 'Failed to submit quote request. Please try again.'
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="contact-page">
      {/* Page Header */}
      <section className="page-header">
        <div className="container">
          <h1>Contact Us</h1>
          <p>Get in Touch with Novel Solutions</p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="contact-section">
        <div className="container">
          <div className="contact-grid">
            {/* Contact Info */}
            <div className="contact-info">
              <h2>Get In Touch</h2>
              <p>
                Have a question or want to discuss your project? We're here to help!
                Reach out to us through any of the following channels.
              </p>

              <div className="info-items">
                <div className="info-item">
                  <div className="info-icon">
                    <FaMapMarkerAlt />
                  </div>
                  <div className="info-content">
                    <h4>Address</h4>
                    <p>Chennai, Tamil Nadu, India</p>
                  </div>
                </div>

                <div className="info-item">
                  <div className="info-icon">
                    <FaPhone />
                  </div>
                  <div className="info-content">
                    <h4>Phone</h4>
                    <p>+91 98765 43210</p>
                  </div>
                </div>

                <div className="info-item">
                  <div className="info-icon">
                    <FaEnvelope />
                  </div>
                  <div className="info-content">
                    <h4>Email</h4>
                    <p>info@novelsolutions.co.in</p>
                  </div>
                </div>

                <div className="info-item">
                  <div className="info-icon">
                    <FaClock />
                  </div>
                  <div className="info-content">
                    <h4>Business Hours</h4>
                    <p>Monday - Saturday: 9:00 AM - 6:00 PM</p>
                    <p>Sunday: Closed</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="contact-form-wrapper">
              <div className="form-tabs">
                <button
                  className={`tab-btn ${activeTab === 'contact' ? 'active' : ''}`}
                  onClick={() => {
                    setActiveTab('contact');
                    setMessage({ type: '', text: '' });
                  }}
                >
                  Contact Form
                </button>
                <button
                  className={`tab-btn ${activeTab === 'quote' ? 'active' : ''}`}
                  onClick={() => {
                    setActiveTab('quote');
                    setMessage({ type: '', text: '' });
                  }}
                >
                  Request Quote
                </button>
              </div>

              {message.text && (
                <div className={`message ${message.type}`}>
                  {message.text}
                </div>
              )}

              {activeTab === 'contact' ? (
                <form onSubmit={handleContactSubmit} className="contact-form">
                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="name">Name *</label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleContactChange}
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="email">Email *</label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleContactChange}
                        required
                      />
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="phone">Phone *</label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleContactChange}
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="company">Company</label>
                      <input
                        type="text"
                        id="company"
                        name="company"
                        value={formData.company}
                        onChange={handleContactChange}
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="subject">Subject</label>
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleContactChange}
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="message">Message *</label>
                    <textarea
                      id="message"
                      name="message"
                      rows="5"
                      value={formData.message}
                      onChange={handleContactChange}
                      required
                    ></textarea>
                  </div>

                  <button type="submit" className="submit-btn" disabled={loading}>
                    {loading ? 'Sending...' : (
                      <>
                        Send Message <FaPaperPlane />
                      </>
                    )}
                  </button>
                </form>
              ) : (
                <form onSubmit={handleQuoteSubmit} className="contact-form">
                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="quote-name">Name *</label>
                      <input
                        type="text"
                        id="quote-name"
                        name="name"
                        value={quoteData.name}
                        onChange={handleQuoteChange}
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="quote-email">Email *</label>
                      <input
                        type="email"
                        id="quote-email"
                        name="email"
                        value={quoteData.email}
                        onChange={handleQuoteChange}
                        required
                      />
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="quote-phone">Phone *</label>
                      <input
                        type="tel"
                        id="quote-phone"
                        name="phone"
                        value={quoteData.phone}
                        onChange={handleQuoteChange}
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="quote-company">Company</label>
                      <input
                        type="text"
                        id="quote-company"
                        name="company"
                        value={quoteData.company}
                        onChange={handleQuoteChange}
                      />
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="product_type">Product Type *</label>
                      <select
                        id="product_type"
                        name="product_type"
                        value={quoteData.product_type}
                        onChange={handleQuoteChange}
                        required
                      >
                        <option value="">Select Product</option>
                        <option value="Toilet Cubicles">Toilet Cubicles</option>
                        <option value="Toilet Partitions">Toilet Partitions</option>
                        <option value="Wall Cladding">Wall Cladding</option>
                        <option value="Complete Solution">Complete Solution</option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label htmlFor="quantity">Quantity/Area</label>
                      <input
                        type="text"
                        id="quantity"
                        name="quantity"
                        placeholder="e.g., 10 cubicles or 500 sq ft"
                        value={quoteData.quantity}
                        onChange={handleQuoteChange}
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="location">Project Location</label>
                    <input
                      type="text"
                      id="location"
                      name="location"
                      value={quoteData.location}
                      onChange={handleQuoteChange}
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="requirements">Requirements/Details</label>
                    <textarea
                      id="requirements"
                      name="requirements"
                      rows="5"
                      placeholder="Please provide details about your project requirements..."
                      value={quoteData.requirements}
                      onChange={handleQuoteChange}
                    ></textarea>
                  </div>

                  <button type="submit" className="submit-btn" disabled={loading}>
                    {loading ? 'Submitting...' : (
                      <>
                        Request Quote <FaPaperPlane />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="map-section">
        <div className="container">
          <h2>Find Us On Map</h2>
          <div className="map-container">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d248849.8862419285!2d80.06892485!3d13.047487150000001!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a5265ea4f7d3361%3A0x6e61a70b6863d433!2sChennai%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1234567890123!5m2!1sen!2sin"
              width="100%"
              height="450"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Novel Solutions Location"
            ></iframe>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;

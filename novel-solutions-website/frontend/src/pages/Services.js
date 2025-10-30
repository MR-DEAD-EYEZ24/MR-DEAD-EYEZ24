import React from 'react';
import {
  FaTools,
  FaPencilRuler,
  FaShippingFast,
  FaHandshake,
  FaCog,
  FaHeadset
} from 'react-icons/fa';
import './Services.css';

const Services = () => {
  const services = [
    {
      icon: <FaPencilRuler />,
      title: 'Design Consultation',
      description: 'Expert consultation to understand your requirements and provide customized design solutions that match your space and budget.'
    },
    {
      icon: <FaTools />,
      title: 'Installation Services',
      description: 'Professional installation by our experienced team ensuring perfect fit and finish with minimal disruption to your operations.'
    },
    {
      icon: <FaShippingFast />,
      title: 'Timely Delivery',
      description: 'On-time delivery of products to your location with careful handling and proper packaging to ensure damage-free transit.'
    },
    {
      icon: <FaCog />,
      title: 'Custom Manufacturing',
      description: 'Bespoke manufacturing solutions tailored to your specific dimensions, colors, and design preferences.'
    },
    {
      icon: <FaHandshake />,
      title: 'Project Management',
      description: 'End-to-end project management from initial consultation to final installation and handover.'
    },
    {
      icon: <FaHeadset />,
      title: 'After-Sales Support',
      description: 'Comprehensive after-sales support and maintenance services to ensure long-lasting performance.'
    }
  ];

  const process = [
    {
      step: '01',
      title: 'Consultation',
      description: 'Initial discussion to understand your requirements and project scope'
    },
    {
      step: '02',
      title: 'Site Survey',
      description: 'Visit to your location for accurate measurements and assessment'
    },
    {
      step: '03',
      title: 'Design & Quote',
      description: 'Custom design proposal with detailed quotation'
    },
    {
      step: '04',
      title: 'Manufacturing',
      description: 'Production of your custom products in our facility'
    },
    {
      step: '05',
      title: 'Installation',
      description: 'Professional installation by our expert team'
    },
    {
      step: '06',
      title: 'Handover',
      description: 'Final inspection and project completion'
    }
  ];

  return (
    <div className="services-page">
      {/* Page Header */}
      <section className="page-header">
        <div className="container">
          <h1>Our Services</h1>
          <p>Comprehensive Solutions for Your Washroom Infrastructure</p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="services-section">
        <div className="container">
          <h2 className="section-title">What We Offer</h2>
          <div className="services-grid">
            {services.map((service, index) => (
              <div key={index} className="service-card">
                <div className="service-icon">{service.icon}</div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="process-section">
        <div className="container">
          <h2 className="section-title">Our Process</h2>
          <p className="section-subtitle">Simple and Transparent Working Process</p>
          <div className="process-grid">
            {process.map((item, index) => (
              <div key={index} className="process-card">
                <div className="process-step">{item.step}</div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Section */}
      <section className="why-choose">
        <div className="container">
          <div className="why-grid">
            <div className="why-content">
              <h2>Why Choose Our Services?</h2>
              <ul>
                <li>
                  <strong>Experienced Team:</strong> Skilled professionals with years
                  of experience in washroom infrastructure
                </li>
                <li>
                  <strong>Quality Materials:</strong> We use only premium quality
                  materials from trusted suppliers
                </li>
                <li>
                  <strong>Competitive Pricing:</strong> Best quality products at
                  competitive market prices
                </li>
                <li>
                  <strong>Timely Completion:</strong> We respect deadlines and ensure
                  on-time project completion
                </li>
                <li>
                  <strong>Warranty:</strong> All our products come with manufacturer
                  warranty and our service guarantee
                </li>
                <li>
                  <strong>Pan-India Service:</strong> We serve clients across India
                  with the same level of quality
                </li>
              </ul>
            </div>
            <div className="why-image">
              <img
                src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=600"
                alt="Why Choose Us"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;

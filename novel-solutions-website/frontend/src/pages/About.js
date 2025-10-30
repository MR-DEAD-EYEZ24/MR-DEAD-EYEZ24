import React from 'react';
import { FaCheckCircle, FaEye, FaBullseye } from 'react-icons/fa';
import './About.css';

const About = () => {
  const values = [
    {
      title: 'Quality Excellence',
      description: 'We never compromise on quality and use only premium materials'
    },
    {
      title: 'Customer Satisfaction',
      description: 'Our clients success is our top priority in every project'
    },
    {
      title: 'Innovation',
      description: 'Constantly improving and adopting latest technologies'
    },
    {
      title: 'Integrity',
      description: 'Transparent and honest in all our business dealings'
    }
  ];

  return (
    <div className="about-page">
      {/* Page Header */}
      <section className="page-header">
        <div className="container">
          <h1>About Novel Solutions</h1>
          <p>Excellence in Washroom Infrastructure Since 2019</p>
        </div>
      </section>

      {/* About Content */}
      <section className="about-content">
        <div className="container">
          <div className="about-grid">
            <div className="about-text">
              <h2>Who We Are</h2>
              <p>
                Novel Solutions is a leading proprietorship firm established in 2019,
                based in Chennai, Tamil Nadu. We specialize in providing premium
                washroom infrastructure solutions including toilet cubicles,
                partitions, and wall cladding for commercial and institutional spaces.
              </p>
              <p>
                With years of experience and a dedicated team of professionals,
                we have successfully completed numerous projects across various
                sectors including airports, hospitals, schools, corporate offices,
                and more. Our commitment to quality and customer satisfaction has
                made us a trusted name in the industry.
              </p>
              <p>
                We understand that every project is unique, and we work closely
                with our clients to deliver customized solutions that meet their
                specific requirements, budget, and timelines.
              </p>
            </div>
            <div className="about-image">
              <img
                src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600"
                alt="About Novel Solutions"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="vision-mission">
        <div className="container">
          <div className="vm-grid">
            <div className="vm-card">
              <div className="vm-icon">
                <FaEye />
              </div>
              <h3>Our Vision</h3>
              <p>
                To be the most trusted and preferred provider of washroom
                infrastructure solutions across India, known for innovation,
                quality, and customer service excellence.
              </p>
            </div>
            <div className="vm-card">
              <div className="vm-icon">
                <FaBullseye />
              </div>
              <h3>Our Mission</h3>
              <p>
                To deliver premium quality washroom solutions that exceed client
                expectations through continuous innovation, skilled craftsmanship,
                and unwavering commitment to excellence.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="values-section">
        <div className="container">
          <h2 className="section-title">Our Core Values</h2>
          <div className="values-grid">
            {values.map((value, index) => (
              <div key={index} className="value-card">
                <FaCheckCircle className="value-icon" />
                <h3>{value.title}</h3>
                <p>{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section">
        <div className="container">
          <div className="stats-grid">
            <div className="stat-card">
              <h3>500+</h3>
              <p>Projects Completed</p>
            </div>
            <div className="stat-card">
              <h3>200+</h3>
              <p>Happy Clients</p>
            </div>
            <div className="stat-card">
              <h3>5+</h3>
              <p>Years Experience</p>
            </div>
            <div className="stat-card">
              <h3>100%</h3>
              <p>Quality Assured</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;

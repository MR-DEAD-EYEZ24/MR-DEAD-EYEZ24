import React, { useState, useEffect } from 'react';
import { supabase } from '../config/supabase';
import './Gallery.css';

const Gallery = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedImage, setSelectedImage] = useState(null);

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    try {
      const { data, error } = await supabase
        .from('projects')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;

      setProjects(data || []);
    } catch (error) {
      console.error('Error fetching projects:', error);
    } finally {
      setLoading(false);
    }
  };

  const categories = ['All', 'Airport', 'Corporate', 'Healthcare', 'Education', 'Hospitality'];

  const filteredProjects = selectedCategory === 'All'
    ? projects
    : projects.filter(p => p.category === selectedCategory);

  const openLightbox = (image) => {
    setSelectedImage(image);
  };

  const closeLightbox = () => {
    setSelectedImage(null);
  };

  return (
    <div className="gallery-page">
      {/* Page Header */}
      <section className="page-header">
        <div className="container">
          <h1>Project Gallery</h1>
          <p>Showcasing Our Completed Projects</p>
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

      {/* Gallery Grid */}
      <section className="gallery-section">
        <div className="container">
          {loading ? (
            <div className="loading">Loading gallery...</div>
          ) : filteredProjects.length > 0 ? (
            <div className="gallery-grid">
              {filteredProjects.map((project) => (
                <div
                  key={project.id}
                  className="gallery-item"
                  onClick={() => openLightbox(project)}
                >
                  <img src={project.image_url} alt={project.title} />
                  <div className="gallery-overlay">
                    <h3>{project.title}</h3>
                    <p>{project.location}</p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="no-projects">
              <p>No projects found in this category.</p>
            </div>
          )}
        </div>
      </section>

      {/* Lightbox */}
      {selectedImage && (
        <div className="lightbox" onClick={closeLightbox}>
          <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
            <button className="close-btn" onClick={closeLightbox}>
              &times;
            </button>
            <img src={selectedImage.image_url} alt={selectedImage.title} />
            <div className="lightbox-info">
              <h3>{selectedImage.title}</h3>
              <p className="location">{selectedImage.location}</p>
              <p className="description">{selectedImage.description}</p>
              {selectedImage.category && (
                <span className="category-tag">{selectedImage.category}</span>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Gallery;

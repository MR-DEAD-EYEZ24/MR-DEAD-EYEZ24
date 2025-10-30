-- Novel Solutions Database Schema for Supabase
-- Run these SQL commands in your Supabase SQL Editor

-- Contact Inquiries Table
CREATE TABLE IF NOT EXISTS contact_inquiries (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  phone VARCHAR(20) NOT NULL,
  company VARCHAR(255),
  subject VARCHAR(255),
  message TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  status VARCHAR(50) DEFAULT 'pending'
);

-- Quote Requests Table
CREATE TABLE IF NOT EXISTS quote_requests (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  phone VARCHAR(20) NOT NULL,
  company VARCHAR(255),
  product_type VARCHAR(255) NOT NULL,
  quantity VARCHAR(100),
  requirements TEXT,
  location VARCHAR(255),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  status VARCHAR(50) DEFAULT 'pending'
);

-- Products Table
CREATE TABLE IF NOT EXISTS products (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(255) NOT NULL,
  category VARCHAR(100) NOT NULL,
  description TEXT,
  features TEXT[],
  specifications JSONB,
  image_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  is_active BOOLEAN DEFAULT true
);

-- Projects/Gallery Table
CREATE TABLE IF NOT EXISTS projects (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title VARCHAR(255) NOT NULL,
  description TEXT,
  location VARCHAR(255),
  category VARCHAR(100),
  image_url TEXT,
  completion_date DATE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  is_featured BOOLEAN DEFAULT false
);

-- Insert sample products
INSERT INTO products (name, category, description, features, image_url) VALUES
(
  'Toilet Cubicles',
  'Cubicles',
  'High-quality, durable toilet cubicles suitable for commercial and institutional use.',
  ARRAY['Water resistant', 'Easy to clean', 'Durable construction', 'Modern design', 'Multiple color options'],
  'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=800'
),
(
  'Toilet Partitions',
  'Partitions',
  'Premium toilet partitions designed for privacy and durability in high-traffic areas.',
  ARRAY['High privacy', 'Impact resistant', 'Corrosion proof', 'Easy installation', 'Customizable'],
  'https://images.unsplash.com/photo-1604014237800-1c9102c219da?w=800'
),
(
  'Wall Cladding',
  'Cladding',
  'Stylish and functional wall cladding solutions for washrooms and commercial spaces.',
  ARRAY['Waterproof', 'Scratch resistant', 'Low maintenance', 'Aesthetic appeal', 'Long lasting'],
  'https://images.unsplash.com/photo-1615874694520-474822394e73?w=800'
);

-- Insert sample projects
INSERT INTO projects (title, description, location, category, image_url, is_featured) VALUES
(
  'Airport Terminal Washroom',
  'Complete washroom solution for international airport terminal with premium cubicles and partitions.',
  'Chennai Airport',
  'Airport',
  'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=800',
  true
),
(
  'Corporate Office Complex',
  'Modern toilet cubicles and wall cladding installation for premium office building.',
  'IT Park, Chennai',
  'Corporate',
  'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800',
  true
),
(
  'Hospital Facility',
  'Hygienic and durable washroom infrastructure for multi-specialty hospital.',
  'Apollo Hospital, Chennai',
  'Healthcare',
  'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=800',
  false
);

-- Enable Row Level Security (RLS)
ALTER TABLE contact_inquiries ENABLE ROW LEVEL SECURITY;
ALTER TABLE quote_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;

-- Create policies for public read access
CREATE POLICY "Enable read access for all users" ON products
  FOR SELECT USING (true);

CREATE POLICY "Enable read access for all users" ON projects
  FOR SELECT USING (true);

-- Create policies for insert access on inquiries
CREATE POLICY "Enable insert for all users" ON contact_inquiries
  FOR INSERT WITH CHECK (true);

CREATE POLICY "Enable insert for all users" ON quote_requests
  FOR INSERT WITH CHECK (true);

-- Create indexes for better performance
CREATE INDEX idx_contact_created_at ON contact_inquiries(created_at DESC);
CREATE INDEX idx_quote_created_at ON quote_requests(created_at DESC);
CREATE INDEX idx_products_category ON products(category);
CREATE INDEX idx_projects_category ON projects(category);
CREATE INDEX idx_projects_featured ON projects(is_featured);

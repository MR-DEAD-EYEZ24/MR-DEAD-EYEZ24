# Novel Solutions - Company Website

A modern, full-featured company website for Novel Solutions, built with the MERN stack (MongoDB replaced with Supabase). The website showcases the company's products, services, and provides interactive contact and quote request forms.

## About Novel Solutions

Novel Solutions is a leading provider of premium washroom infrastructure solutions based in Chennai, Tamil Nadu. The company specializes in:

- **Toilet Cubicles** - Durable and stylish cubicles for commercial spaces
- **Toilet Partitions** - Premium partitions offering privacy and durability
- **Wall Cladding** - Aesthetic and waterproof wall cladding solutions

The company serves various industries including airports, hospitals, schools, corporate offices, shopping malls, hotels, sports complexes, and railway stations.

## Features

### Frontend Features
- ✅ Responsive design for all devices
- ✅ Modern UI with smooth animations
- ✅ Dynamic product catalog with Supabase integration
- ✅ Project gallery with lightbox view
- ✅ Dual-purpose contact forms (General Inquiry & Quote Request)
- ✅ Interactive navigation with active page indicators
- ✅ Google Maps integration
- ✅ Social media links

### Backend Features
- ✅ RESTful API with Express.js
- ✅ Supabase database integration
- ✅ Contact form submission handling
- ✅ Quote request management
- ✅ Products and projects API endpoints
- ✅ CORS enabled for frontend communication

## Technology Stack

### Frontend
- **React 18** - Modern UI library
- **React Router DOM** - Client-side routing
- **Axios** - HTTP client for API calls
- **React Icons** - Icon library
- **Supabase JS Client** - Direct database access

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **Supabase** - PostgreSQL database and authentication
- **CORS** - Cross-origin resource sharing
- **dotenv** - Environment variables management

## Project Structure

```
novel-solutions-website/
├── frontend/                   # React frontend application
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/         # Reusable components
│   │   │   ├── Navbar.js
│   │   │   ├── Navbar.css
│   │   │   ├── Footer.js
│   │   │   └── Footer.css
│   │   ├── pages/              # Page components
│   │   │   ├── Home.js & Home.css
│   │   │   ├── About.js & About.css
│   │   │   ├── Products.js & Products.css
│   │   │   ├── Services.js & Services.css
│   │   │   ├── Gallery.js & Gallery.css
│   │   │   └── Contact.js & Contact.css
│   │   ├── config/
│   │   │   └── supabase.js     # Supabase client configuration
│   │   ├── App.js
│   │   ├── App.css
│   │   ├── index.js
│   │   └── index.css
│   └── package.json
│
├── backend/                    # Express backend API
│   ├── server.js              # Main server file
│   ├── supabase-schema.sql    # Database schema
│   ├── .env                   # Environment variables
│   └── package.json
│
└── README.md
```

## Prerequisites

Before running this application, ensure you have:

- **Node.js** (v16 or higher) - [Download here](https://nodejs.org/)
- **npm** or **yarn** - Comes with Node.js
- **Supabase Account** - [Sign up here](https://supabase.com/)

## Installation & Setup

### 1. Clone the Repository

```bash
git clone <repository-url>
cd novel-solutions-website
```

### 2. Supabase Database Setup

1. Go to your Supabase dashboard: https://app.supabase.com/
2. Navigate to the SQL Editor
3. Copy the contents of `backend/supabase-schema.sql`
4. Run the SQL script to create tables and insert sample data
5. Verify that all tables are created successfully

**Tables Created:**
- `contact_inquiries` - Stores contact form submissions
- `quote_requests` - Stores quote request submissions
- `products` - Stores product information
- `projects` - Stores gallery/project images

### 3. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# The .env file is already configured with your credentials
# Verify the contents:
# PORT=5000
# SUPABASE_URL=https://wiynjugeyysmsijdpzne.supabase.co
# SUPABASE_ANON_KEY=your-anon-key

# Start the backend server
npm start

# For development with auto-restart
npm run dev
```

The backend server will start on `http://localhost:5000`

### 4. Frontend Setup

Open a new terminal:

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Start the React development server
npm start
```

The frontend will start on `http://localhost:3000` and automatically open in your browser.

## Usage

### Accessing the Website

Once both servers are running:

1. **Home Page**: `http://localhost:3000/`
2. **About**: `http://localhost:3000/about`
3. **Products**: `http://localhost:3000/products`
4. **Services**: `http://localhost:3000/services`
5. **Gallery**: `http://localhost:3000/gallery`
6. **Contact**: `http://localhost:3000/contact`

### Testing Contact Forms

1. Navigate to the Contact page
2. Switch between "Contact Form" and "Request Quote" tabs
3. Fill in the required fields
4. Submit the form
5. Check your Supabase dashboard to verify the submission

### Viewing Products and Gallery

- Products are fetched from Supabase `products` table
- Gallery items are fetched from `projects` table
- Filter by category using the filter buttons
- Click on gallery images to view in lightbox

## API Endpoints

### Contact & Quote Endpoints

```
POST /api/contact
- Submit a contact inquiry
- Body: { name, email, phone, company, subject, message }

POST /api/quote
- Submit a quote request
- Body: { name, email, phone, company, product_type, quantity, location, requirements }
```

### Products Endpoints

```
GET /api/products
- Get all active products

GET /api/products/:id
- Get product by ID
```

### Projects Endpoints

```
GET /api/projects
- Get all projects for gallery
```

## Customization

### Updating Company Information

1. **Contact Details**: Edit `frontend/src/components/Navbar.js` and `Footer.js`
2. **Social Media Links**: Edit `frontend/src/components/Footer.js`
3. **Google Maps**: Update the iframe src in `frontend/src/pages/Contact.js`

### Adding New Products

Use the Supabase dashboard or SQL:

```sql
INSERT INTO products (name, category, description, features, image_url) VALUES
(
  'Your Product Name',
  'Category',
  'Product description',
  ARRAY['Feature 1', 'Feature 2', 'Feature 3'],
  'https://image-url.com/image.jpg'
);
```

### Adding Gallery Items

```sql
INSERT INTO projects (title, description, location, category, image_url, is_featured) VALUES
(
  'Project Title',
  'Project description',
  'Location',
  'Category',
  'https://image-url.com/image.jpg',
  true
);
```

### Styling Customization

Update CSS custom properties in `frontend/src/index.css`:

```css
:root {
  --primary-color: #1a73e8;     /* Main brand color */
  --secondary-color: #34a853;   /* Secondary color */
  --dark-color: #1a1a1a;       /* Dark text */
  --light-color: #f5f5f5;      /* Light backgrounds */
  /* ... more variables */
}
```

## Building for Production

### Frontend Build

```bash
cd frontend
npm run build
```

This creates an optimized production build in the `frontend/build` directory.

### Backend Production

For production, consider:
- Using PM2 for process management
- Setting up nginx as a reverse proxy
- Enabling HTTPS
- Using environment-specific configurations

## Deployment Options

### Frontend Deployment
- **Vercel** - Easiest for React apps
- **Netlify** - Great for static sites
- **AWS S3 + CloudFront** - Scalable solution

### Backend Deployment
- **Heroku** - Simple deployment
- **AWS EC2** - Full control
- **DigitalOcean** - Developer-friendly
- **Railway** - Modern platform

## Environment Variables

### Backend (.env)
```
PORT=5000
SUPABASE_URL=your-supabase-url
SUPABASE_ANON_KEY=your-supabase-anon-key
NODE_ENV=development
```

### Frontend (Supabase Config)
The Supabase credentials are in `frontend/src/config/supabase.js`

## Security Considerations

- ✅ Supabase Row Level Security (RLS) enabled
- ✅ Public read access for products and projects
- ✅ Public insert access for contact/quote forms
- ⚠️ **Important**: Keep your Supabase service role key secure (not included in code)
- ⚠️ The anon key is safe to expose (it has limited permissions)

## Troubleshooting

### Port Already in Use
```bash
# Kill process on port 3000 (frontend)
npx kill-port 3000

# Kill process on port 5000 (backend)
npx kill-port 5000
```

### CORS Errors
- Ensure backend is running on port 5000
- Check CORS configuration in `backend/server.js`

### Supabase Connection Issues
- Verify your Supabase URL and anon key
- Check if your IP is whitelisted in Supabase settings
- Ensure tables are created with the correct schema

### Forms Not Submitting
- Check browser console for errors
- Verify backend is running
- Check network tab for API responses
- Verify Supabase RLS policies

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Performance Optimization

- Images are loaded from Unsplash CDN
- CSS uses efficient selectors
- React components are functional with hooks
- Lazy loading can be added for images
- Code splitting with React Router

## Future Enhancements

- [ ] Admin panel for content management
- [ ] User authentication and login
- [ ] Newsletter subscription
- [ ] Blog section
- [ ] Live chat support
- [ ] Multi-language support
- [ ] Advanced search and filters
- [ ] PDF quote generation
- [ ] Email notifications with Nodemailer
- [ ] Analytics integration (Google Analytics)

## Support

For issues or questions:
- Email: info@novelsolutions.co.in
- Phone: +91 98765 43210

## License

This project is proprietary and confidential. All rights reserved by Novel Solutions.

---

Built with ❤️ using the MERN Stack (React + Node.js + Express + Supabase)

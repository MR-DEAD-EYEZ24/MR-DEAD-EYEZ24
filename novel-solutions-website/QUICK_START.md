# Novel Solutions Website - Quick Start Guide

## 🚀 Get Up and Running in 5 Minutes!

### Step 1: Setup Supabase Database (2 minutes)

1. **Open Supabase SQL Editor**:
   - Go to: https://wiynjugeyysmsijdpzne.supabase.co
   - Login to your Supabase dashboard
   - Click on "SQL Editor" in the left sidebar

2. **Run the Database Schema**:
   - Open the file: `backend/supabase-schema.sql`
   - Copy ALL the SQL code
   - Paste it into the Supabase SQL Editor
   - Click "Run" (or press Ctrl+Enter)
   - Wait for the success confirmation

3. **Verify**:
   - Go to "Table Editor" in Supabase
   - You should see 4 new tables with sample data

### Step 2: Start the Backend (1 minute)

```bash
# Open a terminal
cd /home/user/MR-DEAD-EYEZ24/novel-solutions-website/backend
npm install
npm start
```

**Expected Output**: `✅ Server is running on port 5000`

### Step 3: Start the Frontend (2 minutes)

```bash
# Open a NEW terminal (keep backend running)
cd /home/user/MR-DEAD-EYEZ24/novel-solutions-website/frontend
npm install
npm start
```

**Expected Output**: Browser opens automatically to `http://localhost:3000`

## ✅ Verify Everything Works

### Test 1: Homepage
- You should see the Novel Solutions homepage with hero section
- Click through all navigation links (Home, About, Products, Services, Gallery, Contact)

### Test 2: Products Page
- Navigate to Products page
- You should see 3 sample products from Supabase
- Try the category filter buttons

### Test 3: Gallery
- Go to Gallery page
- You should see 3 sample projects
- Click on an image to open the lightbox

### Test 4: Contact Form
1. Go to Contact page
2. Fill out the "Contact Form"
3. Submit
4. You should see a success message
5. Check Supabase Table Editor > `contact_inquiries` table
6. Your submission should appear there!

### Test 5: Quote Request
1. On Contact page, click "Request Quote" tab
2. Fill out the form
3. Submit
4. Check Supabase Table Editor > `quote_requests` table

## 🎯 What You Have Now

### ✨ Full-Featured Website
- 📱 **Responsive Design** - Works on all devices
- 🏠 **Home Page** - Hero section, features, products preview
- ℹ️ **About Page** - Company info, vision, mission, stats
- 🛍️ **Products Page** - Dynamic catalog from Supabase with filters
- 🔧 **Services Page** - All services with process flow
- 🖼️ **Gallery Page** - Project showcase with lightbox
- 📞 **Contact Page** - Dual forms (contact + quote) with Google Maps

### 🔧 Technical Features
- ✅ MERN Stack (React + Node.js + Express + Supabase)
- ✅ RESTful API with Express.js
- ✅ PostgreSQL database via Supabase
- ✅ Form validation and error handling
- ✅ Real-time database integration
- ✅ Modern UI with animations
- ✅ SEO-friendly structure

### 📊 Database Tables
1. **products** - Product catalog
2. **projects** - Gallery items
3. **contact_inquiries** - Contact form submissions
4. **quote_requests** - Quote request submissions

## 🎨 Customization Quick Tips

### Change Colors
Edit `frontend/src/index.css`:
```css
:root {
  --primary-color: #1a73e8;     /* Change this */
  --secondary-color: #34a853;   /* And this */
}
```

### Update Contact Info
- **Phone/Email**: Edit `frontend/src/components/Navbar.js` (top bar)
- **Footer Info**: Edit `frontend/src/components/Footer.js`
- **Contact Page**: Edit `frontend/src/pages/Contact.js`

### Change Google Maps Location
Edit `frontend/src/pages/Contact.js` - update the iframe src URL

### Add New Products
Go to Supabase > Table Editor > products > Insert Row
Or use SQL:
```sql
INSERT INTO products (name, category, description, features, image_url)
VALUES (
  'New Product',
  'Cubicles',
  'Description here',
  ARRAY['Feature 1', 'Feature 2'],
  'https://your-image-url.com/image.jpg'
);
```

## 📱 Screenshots & Features

### Home Page Features:
- Hero section with call-to-action buttons
- "Why Choose Us" features grid
- Products preview cards
- Industries served section
- Call-to-action banner

### Products Page:
- Category filters (All, Cubicles, Partitions, Cladding)
- Product cards with images and features
- Detailed product information sections

### Gallery:
- Masonry grid layout
- Hover effects
- Lightbox view with project details
- Category filtering

### Contact:
- Tabbed interface (Contact / Quote)
- Form validation
- Success/error messages
- Google Maps integration
- Business hours display

## 🔧 Useful Commands

```bash
# Start backend
cd backend && npm start

# Start frontend
cd frontend && npm start

# Install dependencies
npm install

# Build for production
cd frontend && npm run build

# Kill ports if needed
npx kill-port 3000
npx kill-port 5000
```

## 🐛 Common Issues

### "Port already in use"
```bash
npx kill-port 3000  # For frontend
npx kill-port 5000  # For backend
```

### "Cannot GET /" on backend
This is normal! Backend is an API, not a website.
Check: http://localhost:5000 - should show JSON message

### Products/Gallery not showing
1. Check if Supabase schema was run
2. Go to Supabase > Table Editor
3. Verify tables exist with data

### Forms not submitting
1. Check backend is running (port 5000)
2. Open browser console (F12) for errors
3. Verify Supabase credentials in `backend/.env`

## 📚 Documentation

- **README.md** - Complete documentation
- **SETUP_GUIDE.md** - Detailed setup instructions
- **QUICK_START.md** - This file

## 🎉 You're Ready!

Your Novel Solutions website clone is now running. Explore all the features, test the forms, and customize it to your needs!

### Next Steps:
1. ✅ Add your company logo
2. ✅ Replace sample images with real photos
3. ✅ Update company information
4. ✅ Add more products and projects
5. ✅ Customize colors and styling
6. ✅ Set up email notifications (optional)
7. ✅ Deploy to production

---

**Need Help?**
- Check the main README.md for detailed docs
- Check SETUP_GUIDE.md for troubleshooting
- Review the code - it's well-commented!

**Tech Support**: info@novelsolutions.co.in

Happy coding! 🚀

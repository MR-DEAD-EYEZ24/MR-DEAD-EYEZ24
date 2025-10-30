# Novel Solutions Website - Setup Guide

This guide will help you set up and run the Novel Solutions website on your local machine.

## Quick Start (5 Minutes)

### Step 1: Prerequisites Check

Ensure you have Node.js installed:
```bash
node --version  # Should be v16 or higher
npm --version
```

If not installed, download from: https://nodejs.org/

### Step 2: Setup Supabase Database

1. Open Supabase SQL Editor:
   - Go to: https://wiynjugeyysmsijdpzne.supabase.co
   - Navigate to SQL Editor in the left sidebar

2. Run Database Schema:
   - Open the file: `backend/supabase-schema.sql`
   - Copy ALL the contents
   - Paste in Supabase SQL Editor
   - Click "Run" or press Ctrl+Enter
   - Wait for success message

3. Verify Tables Created:
   - Go to "Table Editor" in Supabase
   - You should see 4 tables:
     - contact_inquiries
     - quote_requests
     - products (with 3 sample products)
     - projects (with 3 sample projects)

### Step 3: Start Backend Server

```bash
# Open Terminal 1
cd novel-solutions-website/backend
npm install
npm start
```

Wait for message: "✅ Server is running on port 5000"

### Step 4: Start Frontend Server

```bash
# Open Terminal 2 (new terminal)
cd novel-solutions-website/frontend
npm install
npm start
```

Your browser will automatically open to: http://localhost:3000

## Verification Steps

### ✅ Check Backend is Running
Open: http://localhost:5000
You should see: `{"message":"Novel Solutions API Server is running!"}`

### ✅ Check Frontend is Running
Open: http://localhost:3000
You should see the Novel Solutions homepage

### ✅ Test Contact Form
1. Go to: http://localhost:3000/contact
2. Fill out the contact form
3. Submit
4. Check Supabase dashboard > Table Editor > contact_inquiries
5. Your submission should appear there

### ✅ Test Products Page
1. Go to: http://localhost:3000/products
2. You should see 3 sample products
3. If products don't show, verify Supabase schema was run correctly

### ✅ Test Gallery
1. Go to: http://localhost:3000/gallery
2. You should see 3 sample projects
3. Click on an image to open lightbox view

## Common Issues & Solutions

### Issue 1: Port Already in Use

**Error**: "Port 3000 is already in use"

**Solution**:
```bash
# Kill the process on port 3000
npx kill-port 3000

# Or use a different port
PORT=3001 npm start
```

### Issue 2: Cannot Connect to Supabase

**Error**: "Failed to fetch products" or form submission fails

**Solutions**:
1. Verify Supabase URL and Key in `backend/.env`
2. Check if tables exist in Supabase Table Editor
3. Verify RLS policies are created (they're in the schema file)
4. Check browser console for specific error messages

### Issue 3: Backend Not Starting

**Error**: Module not found or dependency errors

**Solution**:
```bash
cd backend
rm -rf node_modules package-lock.json
npm install
npm start
```

### Issue 4: Frontend Build Errors

**Error**: React compilation errors

**Solution**:
```bash
cd frontend
rm -rf node_modules package-lock.json
npm install
npm start
```

### Issue 5: CORS Errors

**Error**: "CORS policy" error in browser console

**Solution**:
- Ensure backend is running on port 5000
- Check that CORS is enabled in `backend/server.js`
- Restart both servers

## Directory Navigation

### Project Structure
```
novel-solutions-website/
├── frontend/          ← React app
├── backend/           ← Express API
├── README.md          ← Main documentation
└── SETUP_GUIDE.md     ← This file
```

### Important Files

**Backend**:
- `backend/server.js` - Main server file
- `backend/.env` - Environment variables (Supabase credentials)
- `backend/supabase-schema.sql` - Database schema

**Frontend**:
- `frontend/src/App.js` - Main React app
- `frontend/src/config/supabase.js` - Supabase configuration
- `frontend/src/pages/` - All page components
- `frontend/src/components/` - Reusable components

## Development Workflow

### Making Changes

1. **Edit Frontend**:
   - Modify files in `frontend/src/`
   - Changes auto-reload in browser

2. **Edit Backend**:
   - Modify `backend/server.js`
   - Restart server: Ctrl+C, then `npm start`
   - Or use: `npm run dev` (with nodemon)

3. **Update Styles**:
   - Edit CSS files in respective component folders
   - Changes apply immediately

### Adding New Products

**Method 1: Using Supabase Dashboard**
1. Go to Supabase > Table Editor > products
2. Click "Insert row"
3. Fill in the details
4. Save

**Method 2: Using SQL**
```sql
INSERT INTO products (name, category, description, features, image_url)
VALUES (
  'New Product',
  'Cubicles',
  'Product description here',
  ARRAY['Feature 1', 'Feature 2'],
  'https://images.unsplash.com/photo-example'
);
```

### Adding Gallery Items

```sql
INSERT INTO projects (title, description, location, category, image_url, is_featured)
VALUES (
  'New Project',
  'Project description',
  'Chennai',
  'Corporate',
  'https://images.unsplash.com/photo-example',
  false
);
```

## Testing Checklist

Before considering the setup complete, test:

- [ ] Homepage loads correctly
- [ ] All navigation links work
- [ ] Products page shows items from Supabase
- [ ] Gallery page shows projects
- [ ] Contact form submits successfully
- [ ] Quote form submits successfully
- [ ] Forms show success/error messages
- [ ] Mobile responsive (resize browser)
- [ ] All images load
- [ ] Footer links work

## Next Steps

After successful setup:

1. **Customize Content**:
   - Update company information in Footer.js
   - Change contact details in Navbar.js
   - Update Google Maps location in Contact.js

2. **Add Real Data**:
   - Replace sample products with actual products
   - Add real project images to gallery
   - Update hero images and backgrounds

3. **Styling**:
   - Customize colors in `frontend/src/index.css`
   - Adjust layouts in respective CSS files
   - Add company logo

4. **Email Notifications** (Optional):
   - Install nodemailer: `npm install nodemailer`
   - Configure SMTP settings in backend
   - Add email sending functionality

## Getting Help

If you encounter issues:

1. **Check Console**:
   - Browser Console (F12) for frontend errors
   - Terminal output for backend errors

2. **Verify Prerequisites**:
   - Node.js version: `node --version`
   - npm version: `npm --version`
   - Backend running: http://localhost:5000
   - Frontend running: http://localhost:3000

3. **Check Supabase**:
   - Tables exist
   - RLS policies created
   - Sample data inserted

4. **Common Commands**:
   ```bash
   # Restart backend
   cd backend && npm start

   # Restart frontend
   cd frontend && npm start

   # Clean install
   rm -rf node_modules && npm install
   ```

## Production Deployment

When ready to deploy:

1. **Build Frontend**:
   ```bash
   cd frontend
   npm run build
   ```

2. **Deploy Backend**:
   - Use services like Heroku, Railway, or DigitalOcean
   - Set environment variables in hosting platform

3. **Deploy Frontend**:
   - Use Vercel or Netlify for easy deployment
   - Point to the `frontend/build` directory

4. **Update API URL**:
   - Change API URL in Contact.js from localhost to production URL

---

**Setup Time**: ~5-10 minutes
**Difficulty**: Beginner-friendly

Need help? Contact: info@novelsolutions.co.in

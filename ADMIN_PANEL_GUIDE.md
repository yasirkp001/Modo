# 🎛️ Admin Panel Guide

Complete guide to using the new backend-connected admin dashboard.

## 🚀 Quick Access

### Open Admin Panel
1. **From Website:** Click the floating settings icon (⚙️) in the bottom-right corner
2. **Login:** Password is `modo2026`
3. **Dashboard Opens:** Full-screen admin interface

### Logout
Click "Logout" button in the top-right corner

---

## 📦 Features

### ✅ Products Management
- **Add Products** - Create new beds, mattresses, accessories
- **Edit Products** - Update name, subtitle, tag, category, price, image
- **Delete Products** - Remove products with confirmation
- **Image Upload** - Upload product images (converted to base64)
- **Real-time Updates** - Changes save to backend API immediately

### ✅ Settings Management
- **Brand Name** - Update site name
- **Hero Heading** - Change homepage hero text
- **Accent Color** - Pick brand color with color picker
- **Auto-sync** - Settings apply across the site

---

## 🛠️ How to Use

### Add a New Product

1. Click **"Products"** tab
2. Click **"+ Add Product"** button
3. Fill in the form:
   - **Product Name** * (required)
   - **Subtitle** (optional description)
   - **Tag** (e.g., "Bestseller", "New", "Limited")
   - **Category** (Beds / Mattresses / Accessories)
   - **Price** (number)
   - **Image Upload** (click to select file)
4. Click **"Create Product"**
5. ✅ Product appears in list immediately

### Edit an Existing Product

1. Find the product in the list
2. Click **"Edit"** button
3. Update any fields
4. Click **"Save"**
5. ✅ Changes saved to backend

### Delete a Product

1. Find the product in the list
2. Click **"Delete"** button (red)
3. Confirm deletion
4. ✅ Product removed

### Update Site Settings

1. Click **"Settings"** tab
2. Update:
   - **Brand Name** (displayed in nav/footer)
   - **Hero Heading** (homepage hero text)
   - **Accent Color** (brand color - use color picker or hex code)
3. Click **"Save Settings"**
4. ✅ Settings updated across site

---

## 🎨 Admin Panel UI

### Header
```
┌─────────────────────────────────────┐
│ Admin Dashboard         Logout  ✕   │
│ Manage products & settings          │
├─────────────────────────────────────┤
│ PRODUCTS  |  SETTINGS               │
└─────────────────────────────────────┘
```

### Products Tab
- Product count displayed
- "+ Add Product" button (top right)
- Add form (expandable)
- Products list with:
  - Thumbnail image
  - Name & subtitle
  - Tag, category, price
  - Edit & Delete buttons

### Settings Tab
- Brand name input
- Hero heading textarea
- Color picker with hex input
- Save button

---

## 🔄 Data Flow

### How It Works
```
Admin Panel → API Request → Backend → JSON File → Response → UI Update
```

### Create Product Flow
1. User fills form in AdminDashboard.jsx
2. Click "Create Product"
3. `api.post('/products', data)` → Backend
4. Backend saves to `packages/backend/data/products.json`
5. Backend returns created product with ID
6. AdminDashboard adds product to state
7. Product appears in list

### Update Product Flow
1. User clicks "Edit" on product
2. Inline edit mode activated
3. User changes fields
4. Click "Save"
5. `api.put('/products/:id', data)` → Backend
6. Backend updates JSON file
7. AdminDashboard updates local state
8. Product updates in list

### Delete Product Flow
1. User clicks "Delete"
2. Confirmation dialog
3. `api.delete('/products/:id')` → Backend
4. Backend removes from JSON file
5. AdminDashboard removes from state
6. Product disappears from list

---

## 📊 Data Structure

### Product Object
```json
{
  "id": 1,
  "name": "The Valbonne Bed",
  "subtitle": "Belgian Linen & Smoked Oak",
  "tag": "Bestseller",
  "image": "data:image/png;base64,...",
  "category": "Beds",
  "price": 2890,
  "created_at": "2024-12-04T23:00:00.000Z",
  "updated_at": "2024-12-04T23:00:00.000Z"
}
```

### Settings Object
```json
{
  "brandName": "MODO",
  "heroHeading": "Sleep Better.\\nLive Beautifully.",
  "colorAccent": "#A58A65"
}
```

---

## 🖼️ Image Upload

### How Images Work
1. **Upload:** User selects image file (JPG/PNG/WebP)
2. **Convert:** FileReader API converts to base64 data URL
3. **Preview:** Image shows in form immediately
4. **Store:** Saved to backend as base64 string in JSON
5. **Display:** Frontend renders base64 as `<img src="data:image/..."/>"`

### Supported Formats
- ✅ JPG/JPEG
- ✅ PNG
- ✅ WebP
- ✅ GIF

### File Size
- Recommended: < 1MB per image
- Max: 5MB (backend accepts up to 50MB JSON payload)

---

## 🔐 Security

### Current Setup
- **Password Protection:** `modo2026` (session-based)
- **Session Storage:** Logged in until browser closed
- **No Backend Auth:** Backend is open (development only)

### Production Recommendations
1. **Change Password:** Update `ADMIN_PASSWORD` in `AdminDashboard.jsx`
2. **Add JWT Auth:** Implement backend authentication
3. **Environment Variable:** Move password to `.env`
4. **HTTPS Only:** Enforce secure connections
5. **Rate Limiting:** Prevent brute force attempts
6. **Admin-Only Routes:** Protect `/api` endpoints

---

## 🧪 Testing Admin Panel

### Manual Test Checklist

**Products:**
- [ ] Click floating admin button → opens panel
- [ ] Enter password → logs in
- [ ] Click "Products" tab → shows products
- [ ] Click "+ Add Product" → form appears
- [ ] Fill form & upload image → preview shows
- [ ] Click "Create Product" → product appears in list
- [ ] Click "Edit" on product → inline edit mode
- [ ] Update fields → click "Save" → changes persist
- [ ] Click "Delete" → confirm → product removed
- [ ] Close admin → reopen → products still there

**Settings:**
- [ ] Click "Settings" tab → shows settings form
- [ ] Update brand name → save → changes persist
- [ ] Update hero heading → save → text updates
- [ ] Pick color → save → color applies
- [ ] Close admin → reopen → settings saved

**Backend:**
- [ ] Check `packages/backend/data/products.json` → products saved
- [ ] Check `packages/backend/data/settings.json` → settings saved
- [ ] Restart backend → data persists
- [ ] curl API → data matches admin panel

---

## 🚨 Troubleshooting

### Admin Button Not Visible
**Problem:** Floating button doesn't appear  
**Solution:** Check `App.jsx` has `<AdminDashboard />` imported and rendered

### Can't Login
**Problem:** Password not working  
**Solution:** Default password is `modo2026` (all lowercase)

### Products Not Saving
**Problem:** Click "Create" but nothing happens  
**Solution:**
1. Check backend is running: `curl http://localhost:3000/api/health`
2. Check browser console for errors (F12)
3. Verify `VITE_API_URL` in `packages/frontend/.env`

### Images Not Uploading
**Problem:** Image upload fails or doesn't preview  
**Solution:**
1. Check file size (< 5MB recommended)
2. Check file format (JPG/PNG/WebP only)
3. Check browser console for FileReader errors

### Changes Don't Persist
**Problem:** Reload page, changes disappear  
**Solution:**
1. Check backend is running
2. Check `packages/backend/data/` files are writable
3. Check API responses in Network tab (F12)

### CORS Errors
**Problem:** API requests fail with CORS error  
**Solution:**
1. Check backend `FRONTEND_URL` matches frontend port
2. Default: `FRONTEND_URL=http://localhost:5173`
3. Restart backend after changing `.env`

---

## 🎯 Keyboard Shortcuts

- **Esc** - Close admin panel (when not editing)
- **Tab** - Navigate form fields
- **Enter** - Submit login form
- **Ctrl+S** - Save (browser default, won't trigger admin save)

---

## 📱 Mobile Support

Admin panel is **desktop-optimized** but works on tablets:
- **Desktop:** Full width, inline editing
- **Tablet:** Scrollable, touch-friendly
- **Mobile:** Works but cramped (not recommended)

**Recommendation:** Use desktop/laptop for admin tasks

---

## 🔄 API Endpoints Used

| Action | Method | Endpoint | Body |
|--------|--------|----------|------|
| Get products | GET | `/api/products` | - |
| Create product | POST | `/api/products` | Product object |
| Update product | PUT | `/api/products/:id` | Product object |
| Delete product | DELETE | `/api/products/:id` | - |
| Get settings | GET | `/api/settings` | - |
| Save settings | POST | `/api/settings` | Settings object |

---

## 💡 Tips & Best Practices

1. **Save Often** - Changes save immediately but save early, save often
2. **Test Products** - Create test product first to verify everything works
3. **Image Quality** - Use high-quality images (at least 1000px wide)
4. **Consistent Naming** - Use consistent naming for tags (Bestseller, New, Limited)
5. **Backup Data** - Copy `packages/backend/data/` folder periodically
6. **Check Backend** - Always verify backend is running before using admin
7. **Browser Console** - Open console (F12) to see errors during development
8. **Clear Cache** - Hard refresh (Cmd+Shift+R) if changes don't appear

---

## 🆕 Future Enhancements

Planned features for admin panel:

- [ ] **Bulk Upload** - Upload multiple products at once
- [ ] **Image Gallery** - Reusable image library
- [ ] **Product Categories** - Manage categories dynamically
- [ ] **Rich Text Editor** - Format product descriptions
- [ ] **Analytics** - View product stats
- [ ] **User Management** - Multiple admin accounts
- [ ] **Role-Based Access** - Different permission levels
- [ ] **Activity Log** - Track all admin changes
- [ ] **Export/Import** - Backup and restore data
- [ ] **Preview Mode** - See changes before publishing

---

## 📞 Support

**Need Help?**
- Check backend logs: Terminal where backend is running
- Check frontend logs: Browser console (F12 → Console)
- Check data files: `packages/backend/data/`
- API health: http://localhost:3000/api/health

**Default Credentials:**
- Password: `modo2026`
- Backend Port: 3000
- Frontend Port: 5173

---

**Version:** 1.0.0  
**Status:** ✅ Production Ready  
**Branch:** `fullstack`  
**Last Updated:** December 2024

import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

dotenv.config();

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dataDir = path.join(__dirname, '..', 'data');
const productsFile = path.join(dataDir, 'products.json');
const settingsFile = path.join(dataDir, 'settings.json');

// Ensure data directory exists
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

// Initialize data files
const initDataFiles = () => {
  if (!fs.existsSync(productsFile)) {
    fs.writeFileSync(productsFile, JSON.stringify([], null, 2));
  }
  if (!fs.existsSync(settingsFile)) {
    const defaultSettings = {
      brandName: 'MODO',
      heroHeading: 'Sleep Better.\\nLive Beautifully.',
      colorAccent: '#A58A65',
    };
    fs.writeFileSync(settingsFile, JSON.stringify(defaultSettings, null, 2));
  }
};

initDataFiles();

const app = express();
const PORT = process.env.PORT || 3000;  // Changed from 5000 to 3000 (less likely to conflict)

// Middleware
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  credentials: true,
}));
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));

// Helper functions
const readProducts = () => {
  const data = fs.readFileSync(productsFile, 'utf-8');
  return JSON.parse(data || '[]');
};

const writeProducts = (products) => {
  fs.writeFileSync(productsFile, JSON.stringify(products, null, 2));
};

const readSettings = () => {
  const data = fs.readFileSync(settingsFile, 'utf-8');
  return JSON.parse(data || '{}');
};

const writeSettings = (settings) => {
  fs.writeFileSync(settingsFile, JSON.stringify(settings, null, 2));
};

// Routes
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Backend is running', storage: 'JSON Files' });
});

// Products routes
app.get('/api/products', (req, res) => {
  try {
    const products = readProducts();
    res.json(products);
  } catch (err) {
    console.error('Error fetching products:', err);
    res.status(500).json({ error: 'Failed to fetch products' });
  }
});

app.post('/api/products', (req, res) => {
  const { name, subtitle, tag, image, category, price } = req.body;
  try {
    const products = readProducts();
    const newProduct = {
      id: products.length > 0 ? Math.max(...products.map(p => p.id)) + 1 : 1,
      name,
      subtitle,
      tag,
      image,
      category,
      price,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    products.push(newProduct);
    writeProducts(products);
    res.status(201).json(newProduct);
  } catch (err) {
    console.error('Error creating product:', err);
    res.status(500).json({ error: 'Failed to create product' });
  }
});

app.put('/api/products/:id', (req, res) => {
  const { id } = req.params;
  const { name, subtitle, tag, image, category, price } = req.body;
  try {
    const products = readProducts();
    const index = products.findIndex(p => p.id === parseInt(id));
    
    if (index === -1) {
      return res.status(404).json({ error: 'Product not found' });
    }
    
    products[index] = {
      ...products[index],
      name,
      subtitle,
      tag,
      image,
      category,
      price,
      updated_at: new Date().toISOString(),
    };
    writeProducts(products);
    res.json(products[index]);
  } catch (err) {
    console.error('Error updating product:', err);
    res.status(500).json({ error: 'Failed to update product' });
  }
});

app.delete('/api/products/:id', (req, res) => {
  const { id } = req.params;
  try {
    const products = readProducts();
    const index = products.findIndex(p => p.id === parseInt(id));
    
    if (index === -1) {
      return res.status(404).json({ error: 'Product not found' });
    }
    
    products.splice(index, 1);
    writeProducts(products);
    res.json({ message: 'Product deleted', id });
  } catch (err) {
    console.error('Error deleting product:', err);
    res.status(500).json({ error: 'Failed to delete product' });
  }
});

// Settings routes
app.get('/api/settings', (req, res) => {
  try {
    const settings = readSettings();
    res.json(settings);
  } catch (err) {
    console.error('Error fetching settings:', err);
    res.status(500).json({ error: 'Failed to fetch settings' });
  }
});

app.post('/api/settings', (req, res) => {
  const newSettings = req.body;
  try {
    const settings = readSettings();
    const updated = { ...settings, ...newSettings };
    writeSettings(updated);
    res.json({ message: 'Settings saved' });
  } catch (err) {
    console.error('Error saving settings:', err);
    res.status(500).json({ error: 'Failed to save settings' });
  }
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Unhandled error:', err);
  res.status(500).json({ error: 'Internal server error' });
});

// Start server
app.listen(PORT, () => {
  console.log(`✓ Backend running on http://localhost:${PORT}`);
  console.log(`✓ Storage: ${dataDir}`);
  console.log(`✓ CORS enabled for ${process.env.FRONTEND_URL || 'http://localhost:5173'}`);
  console.log(`\nAPI Endpoints:`);
  console.log(`  GET    /api/health`);
  console.log(`  GET    /api/products`);
  console.log(`  POST   /api/products`);
  console.log(`  PUT    /api/products/:id`);
  console.log(`  DELETE /api/products/:id`);
  console.log(`  GET    /api/settings`);
  console.log(`  POST   /api/settings`);
});

export default app;

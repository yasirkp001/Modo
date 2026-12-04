import React, { useState, useEffect } from 'react';
import api from './api';

/* ─────────────────────────────────────────
   ADMIN DASHBOARD - Backend Connected
───────────────────────────────────────── */

const ADMIN_PASSWORD = 'modo2026';

const AdminDashboard = ({ onClose }) => {
  const [authed, setAuthed] = useState(() => sessionStorage.getItem('admin-auth') === 'yes');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [tab, setTab] = useState('products');
  const [loading, setLoading] = useState(false);
  const [saved, setSaved] = useState(false);

  // State
  const [products, setProducts] = useState([]);
  const [settings, setSettings] = useState({});
  const [editingProduct, setEditingProduct] = useState(null);
  const [showProductForm, setShowProductForm] = useState(false);

  // Form state for new product
  const [productForm, setProductForm] = useState({
    name: '',
    subtitle: '',
    tag: '',
    image: '',
    category: 'Beds',
    price: '',
  });

  // Fetch data on mount
  useEffect(() => {
    if (authed) {
      fetchProducts();
      fetchSettings();
    }
  }, [authed]);

  const fetchProducts = async () => {
    try {
      const response = await api.get('/products');
      setProducts(response.data);
    } catch (err) {
      console.error('Failed to fetch products:', err);
    }
  };

  const fetchSettings = async () => {
    try {
      const response = await api.get('/settings');
      setSettings(response.data);
    } catch (err) {
      console.error('Failed to fetch settings:', err);
    }
  };

  const handleLogin = () => {
    if (password === ADMIN_PASSWORD) {
      sessionStorage.setItem('admin-auth', 'yes');
      setAuthed(true);
      setError('');
    } else {
      setError('Incorrect password');
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem('admin-auth');
    setAuthed(false);
    onClose?.();
  };

  const handleCreateProduct = async () => {
    if (!productForm.name) {
      alert('Product name is required');
      return;
    }

    setLoading(true);
    try {
      const response = await api.post('/products', {
        ...productForm,
        price: parseFloat(productForm.price) || 0,
      });
      setProducts([response.data, ...products]);
      setProductForm({ name: '', subtitle: '', tag: '', image: '', category: 'Beds', price: '' });
      setShowProductForm(false);
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    } catch (err) {
      console.error('Failed to create product:', err);
      alert('Failed to create product');
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateProduct = async (id) => {
    setLoading(true);
    try {
      const response = await api.put(`/products/${id}`, editingProduct);
      setProducts(products.map(p => p.id === id ? response.data : p));
      setEditingProduct(null);
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    } catch (err) {
      console.error('Failed to update product:', err);
      alert('Failed to update product');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteProduct = async (id) => {
    if (!window.confirm('Delete this product?')) return;

    setLoading(true);
    try {
      await api.delete(`/products/${id}`);
      setProducts(products.filter(p => p.id !== id));
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    } catch (err) {
      console.error('Failed to delete product:', err);
      alert('Failed to delete product');
    } finally {
      setLoading(false);
    }
  };

  const handleSaveSettings = async () => {
    setLoading(true);
    try {
      await api.post('/settings', settings);
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    } catch (err) {
      console.error('Failed to save settings:', err);
      alert('Failed to save settings');
    } finally {
      setLoading(false);
    }
  };

  const handleImageUpload = (e, callback) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => callback(event.target?.result);
      reader.readAsDataURL(file);
    }
  };

  // Login screen
  if (!authed) {
    return (
      <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/60 backdrop-blur-sm">
        <div className="bg-white w-full max-w-md mx-4 p-8 shadow-2xl">
          <h2 className="text-2xl font-serif text-[#252522] mb-2">Admin Login</h2>
          <p className="text-sm text-[#77736C] mb-6">Enter your password to continue</p>
          <input
            type="password"
            value={password}
            onChange={(e) => { setPassword(e.target.value); setError(''); }}
            onKeyDown={(e) => e.key === 'Enter' && handleLogin()}
            placeholder="Password"
            autoFocus
            className={`w-full border px-4 py-3 text-sm mb-1 ${error ? 'border-red-400' : 'border-[#DDD8D0]'}`}
          />
          {error && <p className="text-xs text-red-500 mb-4">{error}</p>}
          <div className="flex gap-3 mt-4">
            <button onClick={onClose} className="flex-1 py-3 text-xs uppercase border border-[#DDD8D0] text-[#77736C] hover:bg-[#F8F6F1]">
              Cancel
            </button>
            <button onClick={handleLogin} className="flex-1 py-3 text-xs uppercase bg-[#252522] text-white hover:bg-[#3a3a36]">
              Login
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Main dashboard
  return (
    <div className="fixed inset-0 z-[9999] bg-[#F8F6F1] overflow-hidden flex flex-col">
      {/* Header */}
      <div className="bg-white border-b border-[#E2DDD7] px-6 py-4 flex items-center justify-between shadow-sm">
        <div>
          <h1 className="text-xl font-serif text-[#252522]">Admin Dashboard</h1>
          <p className="text-xs text-[#77736C] mt-1">Manage products & settings</p>
        </div>
        <div className="flex items-center gap-3">
          {saved && (
            <span className="text-xs text-green-600 font-medium">✓ Saved</span>
          )}
          <button onClick={handleLogout} className="text-xs uppercase text-[#77736C] hover:text-[#252522] border border-[#DDD8D0] px-4 py-2">
            Logout
          </button>
          <button onClick={onClose} className="text-[#77736C] hover:text-[#252522]">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white border-b border-[#E2DDD7] px-6 flex gap-6">
        {['products', 'settings'].map(t => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`py-3 text-xs uppercase font-medium border-b-2 transition-colors ${
              tab === t
                ? 'border-[#252522] text-[#252522]'
                : 'border-transparent text-[#77736C] hover:text-[#252522]'
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-6">
        {tab === 'products' && (
          <div className="max-w-5xl">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-serif text-[#252522]">Products ({products.length})</h2>
              <button
                onClick={() => setShowProductForm(!showProductForm)}
                className="bg-[#252522] text-white px-4 py-2 text-xs uppercase hover:bg-[#3a3a36]"
              >
                {showProductForm ? 'Cancel' : '+ Add Product'}
              </button>
            </div>

            {/* Add Product Form */}
            {showProductForm && (
              <div className="bg-white p-6 mb-6 border border-[#E2DDD7] shadow-sm">
                <h3 className="text-sm font-medium text-[#252522] mb-4 uppercase tracking-wide">New Product</h3>
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <input
                    type="text"
                    placeholder="Product Name *"
                    value={productForm.name}
                    onChange={(e) => setProductForm({ ...productForm, name: e.target.value })}
                    className="border border-[#DDD8D0] px-3 py-2 text-sm"
                  />
                  <input
                    type="text"
                    placeholder="Subtitle"
                    value={productForm.subtitle}
                    onChange={(e) => setProductForm({ ...productForm, subtitle: e.target.value })}
                    className="border border-[#DDD8D0] px-3 py-2 text-sm"
                  />
                  <input
                    type="text"
                    placeholder="Tag (e.g. Bestseller)"
                    value={productForm.tag}
                    onChange={(e) => setProductForm({ ...productForm, tag: e.target.value })}
                    className="border border-[#DDD8D0] px-3 py-2 text-sm"
                  />
                  <select
                    value={productForm.category}
                    onChange={(e) => setProductForm({ ...productForm, category: e.target.value })}
                    className="border border-[#DDD8D0] px-3 py-2 text-sm"
                  >
                    <option value="Beds">Beds</option>
                    <option value="Mattresses">Mattresses</option>
                    <option value="Accessories">Accessories</option>
                  </select>
                  <input
                    type="number"
                    placeholder="Price"
                    value={productForm.price}
                    onChange={(e) => setProductForm({ ...productForm, price: e.target.value })}
                    className="border border-[#DDD8D0] px-3 py-2 text-sm"
                  />
                  <div>
                    <label className="block text-xs text-[#77736C] mb-1">Image Upload</label>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleImageUpload(e, (img) => setProductForm({ ...productForm, image: img }))}
                      className="border border-[#DDD8D0] px-3 py-2 text-xs w-full"
                    />
                  </div>
                </div>
                {productForm.image && (
                  <img src={productForm.image} alt="Preview" className="h-24 w-auto object-cover mb-4 border border-[#E2DDD7]" />
                )}
                <button
                  onClick={handleCreateProduct}
                  disabled={loading}
                  className="bg-[#252522] text-white px-6 py-2 text-xs uppercase hover:bg-[#3a3a36] disabled:opacity-50"
                >
                  {loading ? 'Creating...' : 'Create Product'}
                </button>
              </div>
            )}

            {/* Products List */}
            <div className="space-y-4">
              {products.length === 0 ? (
                <div className="bg-white p-12 text-center border border-[#E2DDD7]">
                  <p className="text-sm text-[#77736C]">No products yet. Add your first product above.</p>
                </div>
              ) : (
                products.map(product => (
                  <div key={product.id} className="bg-white p-4 border border-[#E2DDD7] shadow-sm">
                    {editingProduct?.id === product.id ? (
                      // Edit mode
                      <div>
                        <div className="grid grid-cols-2 gap-4 mb-4">
                          <input
                            type="text"
                            value={editingProduct.name}
                            onChange={(e) => setEditingProduct({ ...editingProduct, name: e.target.value })}
                            className="border border-[#DDD8D0] px-3 py-2 text-sm"
                          />
                          <input
                            type="text"
                            value={editingProduct.subtitle}
                            onChange={(e) => setEditingProduct({ ...editingProduct, subtitle: e.target.value })}
                            className="border border-[#DDD8D0] px-3 py-2 text-sm"
                          />
                          <input
                            type="text"
                            value={editingProduct.tag}
                            onChange={(e) => setEditingProduct({ ...editingProduct, tag: e.target.value })}
                            className="border border-[#DDD8D0] px-3 py-2 text-sm"
                            placeholder="Tag"
                          />
                          <select
                            value={editingProduct.category}
                            onChange={(e) => setEditingProduct({ ...editingProduct, category: e.target.value })}
                            className="border border-[#DDD8D0] px-3 py-2 text-sm"
                          >
                            <option value="Beds">Beds</option>
                            <option value="Mattresses">Mattresses</option>
                            <option value="Accessories">Accessories</option>
                          </select>
                          <input
                            type="number"
                            value={editingProduct.price}
                            onChange={(e) => setEditingProduct({ ...editingProduct, price: e.target.value })}
                            className="border border-[#DDD8D0] px-3 py-2 text-sm"
                          />
                          <div>
                            <label className="block text-xs text-[#77736C] mb-1">Change Image</label>
                            <input
                              type="file"
                              accept="image/*"
                              onChange={(e) => handleImageUpload(e, (img) => setEditingProduct({ ...editingProduct, image: img }))}
                              className="border border-[#DDD8D0] px-3 py-2 text-xs w-full"
                            />
                          </div>
                        </div>
                        <div className="flex gap-3">
                          <button
                            onClick={() => handleUpdateProduct(product.id)}
                            disabled={loading}
                            className="bg-[#252522] text-white px-4 py-2 text-xs uppercase hover:bg-[#3a3a36] disabled:opacity-50"
                          >
                            {loading ? 'Saving...' : 'Save'}
                          </button>
                          <button
                            onClick={() => setEditingProduct(null)}
                            className="border border-[#DDD8D0] text-[#77736C] px-4 py-2 text-xs uppercase hover:bg-[#F8F6F1]"
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    ) : (
                      // View mode
                      <div className="flex gap-4">
                        {product.image && (
                          <img src={product.image} alt={product.name} className="h-24 w-24 object-cover border border-[#E2DDD7]" />
                        )}
                        <div className="flex-1">
                          <div className="flex items-start justify-between">
                            <div>
                              <h3 className="text-base font-serif text-[#252522]">{product.name}</h3>
                              <p className="text-xs text-[#77736C] mt-1">{product.subtitle}</p>
                              <div className="flex items-center gap-3 mt-2">
                                {product.tag && (
                                  <span className="text-xs bg-[#252522] text-white px-2 py-0.5">{product.tag}</span>
                                )}
                                <span className="text-xs text-[#77736C]">{product.category}</span>
                                {product.price > 0 && (
                                  <span className="text-xs font-medium text-[#252522]">${product.price}</span>
                                )}
                              </div>
                            </div>
                            <div className="flex gap-2">
                              <button
                                onClick={() => setEditingProduct(product)}
                                className="text-xs uppercase text-[#77736C] hover:text-[#252522] px-3 py-1 border border-[#DDD8D0]"
                              >
                                Edit
                              </button>
                              <button
                                onClick={() => handleDeleteProduct(product.id)}
                                className="text-xs uppercase text-red-500 hover:text-red-700 px-3 py-1 border border-red-200"
                              >
                                Delete
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {tab === 'settings' && (
          <div className="max-w-2xl">
            <h2 className="text-lg font-serif text-[#252522] mb-6">Site Settings</h2>
            <div className="bg-white p-6 border border-[#E2DDD7] space-y-4">
              <div>
                <label className="block text-xs uppercase text-[#77736C] mb-2">Brand Name</label>
                <input
                  type="text"
                  value={settings.brandName || ''}
                  onChange={(e) => setSettings({ ...settings, brandName: e.target.value })}
                  className="w-full border border-[#DDD8D0] px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs uppercase text-[#77736C] mb-2">Hero Heading</label>
                <textarea
                  value={settings.heroHeading || ''}
                  onChange={(e) => setSettings({ ...settings, heroHeading: e.target.value })}
                  rows={3}
                  className="w-full border border-[#DDD8D0] px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs uppercase text-[#77736C] mb-2">Accent Color</label>
                <div className="flex gap-3 items-center">
                  <input
                    type="color"
                    value={settings.colorAccent || '#A58A65'}
                    onChange={(e) => setSettings({ ...settings, colorAccent: e.target.value })}
                    className="h-10 w-20 border border-[#DDD8D0]"
                  />
                  <input
                    type="text"
                    value={settings.colorAccent || '#A58A65'}
                    onChange={(e) => setSettings({ ...settings, colorAccent: e.target.value })}
                    className="flex-1 border border-[#DDD8D0] px-3 py-2 text-sm"
                  />
                </div>
              </div>
              <button
                onClick={handleSaveSettings}
                disabled={loading}
                className="bg-[#252522] text-white px-6 py-2 text-xs uppercase hover:bg-[#3a3a36] disabled:opacity-50"
              >
                {loading ? 'Saving...' : 'Save Settings'}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;

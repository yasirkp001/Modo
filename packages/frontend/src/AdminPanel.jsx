import React, { useState, useEffect } from 'react';

/* ─────────────────────────────────────────
   STORAGE KEYS & DEFAULTS
───────────────────────────────────────── */
const STORAGE_KEY   = 'modo-admin-settings';
const ADMIN_PASS    = 'modo2026'; // change this password

export const DEFAULT_SETTINGS = {
  // Brand
  brandName: 'MODO',
  footerText: '© 2026 MODO Mattress. All rights reserved.',
  whatsappNumber: '919876543210',

  // Hero
  heroHeading: 'Sleep Better.\nLive Beautifully.',
  heroSubtext: 'Discover thoughtfully crafted beds designed to transform your bedroom into a sanctuary of comfort and elegance.',
  heroTagline: 'Exceptional Comfort. Timeless Design.',

  // Colors
  colorAccent: '#A58A65',
  colorDark: '#252522',
  colorBg: '#F8F6F1',

  // Beds (expanded to 15)
  bed_1_name: 'The Valbonne Bed',       bed_1_subtitle: 'Belgian Linen & Smoked Oak',       bed_1_tag: 'Bestseller', bed_1_image: '/Untitled Design.png', bed_1_phone: '',
  bed_2_name: 'The Lyon Oak Bed',       bed_2_subtitle: 'Solid European White Oak',          bed_2_tag: 'New',        bed_2_image: '/Untitled Design (1).png', bed_2_phone: '',
  bed_3_name: 'The Monaco Bed',         bed_3_subtitle: 'Sand Bouclé & Hydraulic Base',      bed_3_tag: '',           bed_3_image: '/Untitled Design (2).png', bed_3_phone: '',
  bed_4_name: "The Côte d'Azur",        bed_4_subtitle: 'Hand-Tufted Velvet & Walnut',       bed_4_tag: 'Signature',  bed_4_image: '/Untitled Design (3).png', bed_4_phone: '',
  bed_5_name: 'The Normandie',          bed_5_subtitle: 'Linen & Reclaimed Pine',            bed_5_tag: '',           bed_5_image: '/Untitled Design (4).png', bed_5_phone: '',
  bed_6_name: 'The Riviera King',       bed_6_subtitle: 'Cashmere Bouclé & Bronze Legs',     bed_6_tag: 'Limited',    bed_6_image: '/Untitled Design (5).png', bed_6_phone: '',
  bed_7_name: 'The Avignon Storage',    bed_7_subtitle: 'Wool Blend & Oak Frame',            bed_7_tag: '',           bed_7_image: '/Untitled Design (6).png', bed_7_phone: '',
  bed_8_name: 'The Cannes Queen',       bed_8_subtitle: 'Belgian Linen & Matte Black',       bed_8_tag: '',           bed_8_image: '/Untitled Design (7).png', bed_8_phone: '',
  bed_9_name: 'The Provence Platform',  bed_9_subtitle: 'Natural Oak & Rattan Accent',       bed_9_tag: 'New',        bed_9_image: '/Untitled Design (8).png', bed_9_phone: '',
  bed_10_name: '', bed_10_subtitle: '', bed_10_tag: '', bed_10_image: '', bed_10_phone: '',
  bed_11_name: '', bed_11_subtitle: '', bed_11_tag: '', bed_11_image: '', bed_11_phone: '',
  bed_12_name: '', bed_12_subtitle: '', bed_12_tag: '', bed_12_image: '', bed_12_phone: '',
  bed_13_name: '', bed_13_subtitle: '', bed_13_tag: '', bed_13_image: '', bed_13_phone: '',
  bed_14_name: '', bed_14_subtitle: '', bed_14_tag: '', bed_14_image: '', bed_14_phone: '',
  bed_15_name: '', bed_15_subtitle: '', bed_15_tag: '', bed_15_image: '', bed_15_phone: '',

  // Mattresses (expanded to 10)
  mat_1_name: 'The Lune Natural',   mat_1_subtitle: 'Natural Latex & Wool',           mat_1_tag: 'Bestseller', mat_1_image: '/Untitled Design (3).png', mat_1_phone: '',
  mat_2_name: 'The Somme Hybrid',   mat_2_subtitle: 'Pocket Springs & Memory Foam',   mat_2_tag: 'New',        mat_2_image: '/Untitled Design (4).png', mat_2_phone: '',
  mat_3_name: 'The Côte Firm',      mat_3_subtitle: 'High-Density Foam & Cotton',     mat_3_tag: '',           mat_3_image: '/Untitled Design (5).png', mat_3_phone: '',
  mat_4_name: 'The Riviera Plush',  mat_4_subtitle: 'Cashmere Blend & Latex',         mat_4_tag: 'Limited',    mat_4_image: '/Untitled Design (6).png', mat_4_phone: '',
  mat_5_name: 'The Provence Kids',  mat_5_subtitle: 'Natural Foam & Organic Cotton',  mat_5_tag: '',           mat_5_image: '/Untitled Design (7).png', mat_5_phone: '',
  mat_6_name: 'The Grand Hôtel',    mat_6_subtitle: 'Double Pocket Springs & Silk',   mat_6_tag: 'Signature',  mat_6_image: '/Untitled Design (8).png', mat_6_phone: '',
  mat_7_name: '', mat_7_subtitle: '', mat_7_tag: '', mat_7_image: '', mat_7_phone: '',
  mat_8_name: '', mat_8_subtitle: '', mat_8_tag: '', mat_8_image: '', mat_8_phone: '',
  mat_9_name: '', mat_9_subtitle: '', mat_9_tag: '', mat_9_image: '', mat_9_phone: '',
  mat_10_name: '', mat_10_subtitle: '', mat_10_tag: '', mat_10_image: '', mat_10_phone: '',

  // Featured Collections (expanded to 10)
  col_1_title: 'Upholstered Beds',   col_1_subtitle: 'Belgian linen, bouclé & brushed wool',       col_1_image: '/Untitled Design (9).png',
  col_2_title: 'Wooden Beds',        col_2_subtitle: 'Kiln-dried European oak & walnut',            col_2_image: '/Untitled Design (10).png',
  col_3_title: 'Storage Beds',       col_3_subtitle: 'Whisper-quiet hydraulic ottoman bases',       col_3_image: '/Untitled Design (1).png',
  col_4_title: 'King Size Beds',     col_4_subtitle: 'Generous proportions for master suites',      col_4_image: '/Untitled Design (2).png',
  col_5_title: 'Queen Size Beds',    col_5_subtitle: 'Tailored balance for city residences',        col_5_image: '/Untitled Design (3).png',
  col_6_title: 'Designer Beds',      col_6_subtitle: 'Architectural editions & limited runs',       col_6_image: '/Untitled Design (4).png',
  col_7_title: '', col_7_subtitle: '', col_7_image: '',
  col_8_title: '', col_8_subtitle: '', col_8_image: '',
  col_9_title: '', col_9_subtitle: '', col_9_image: '',
  col_10_title: '', col_10_subtitle: '', col_10_image: '',
};

/* ── Helper to read a single key ── */
export function getSetting(key) {
  try {
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
    return stored[key] ?? DEFAULT_SETTINGS[key] ?? '';
  } catch { return DEFAULT_SETTINGS[key] ?? ''; }
}

/* ── Hook for reactive settings (re-reads on storage event) ── */
export function useSettings() {
  const [s, setS] = useState(() => {
    try { return { ...DEFAULT_SETTINGS, ...JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}') }; }
    catch { return { ...DEFAULT_SETTINGS }; }
  });
  useEffect(() => {
    const onStorage = () => {
      try { setS({ ...DEFAULT_SETTINGS, ...JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}') }); }
      catch {}
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);
  return s;
}

/* ─────────────────────────────────────────
   TABS - ORGANIZED BY SECTION
───────────────────────────────────────── */
const TABS = [
  { id: 'brand',       label: 'Brand Settings', icon: '⚙️' },
  { id: 'hero',        label: 'Homepage Hero', icon: '🎨' },
  { id: 'beds',        label: 'Beds Catalog', icon: '🛏️' },
  { id: 'mattress',    label: 'Mattresses', icon: '💤' },
  { id: 'collections', label: 'Collections', icon: '📦' },
  { id: 'colors',      label: 'Color Scheme', icon: '🎨' },
];

/* ─────────────────────────────────────────
   FIELD COMPONENTS
───────────────────────────────────────── */
const Field = ({ label, value, onChange, type = 'text', placeholder = '' }) => (
  <div>
    <label className="block text-[10px] text-[#77736C] font-sans mb-1 tracking-wide uppercase">{label}</label>
    {type === 'textarea' ? (
      <textarea
        rows={3}
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full border border-[#DDD8D0] px-3 py-2 text-[13px] font-sans text-[#252522] focus:outline-none focus:border-[#A58A65] bg-[#FAFAF8] resize-none"
      />
    ) : type === 'color' ? (
      <div className="flex items-center gap-3">
        <input type="color" value={value} onChange={e => onChange(e.target.value)}
          className="w-10 h-10 border border-[#DDD8D0] cursor-pointer bg-transparent p-0.5" />
        <input type="text" value={value} onChange={e => onChange(e.target.value)}
          className="flex-1 border border-[#DDD8D0] px-3 py-2 text-[13px] font-sans text-[#252522] focus:outline-none focus:border-[#A58A65] bg-[#FAFAF8]" />
      </div>
    ) : type === 'file' ? (
      <input
        type="file"
        accept="image/*"
        onChange={e => {
          const file = e.target.files?.[0];
          if (file) {
            const reader = new FileReader();
            reader.onload = (event) => {
              onChange(event.target?.result);
            };
            reader.readAsDataURL(file);
          }
        }}
        className="w-full border border-[#DDD8D0] px-3 py-2 text-[12px] font-sans text-[#252522] focus:outline-none focus:border-[#A58A65] bg-[#FAFAF8] cursor-pointer"
      />
    ) : (
      <input
        type={type}
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full border border-[#DDD8D0] px-3 py-2 text-[13px] font-sans text-[#252522] focus:outline-none focus:border-[#A58A65] bg-[#FAFAF8]"
      />
    )}
  </div>
);

const ProductRow = ({ prefix, label, values, onChange, onDelete }) => (
  <div className="border border-[#E2DDD7] p-4 space-y-3 bg-white">
    <div className="flex items-center justify-between mb-2">
      <p className="text-[10px] tracking-[0.18em] uppercase text-[#A58A65] font-sans font-medium">{label}</p>
      {onDelete && (
        <button
          onClick={onDelete}
          className="text-[10px] tracking-[0.14em] uppercase font-sans text-red-500 hover:text-red-700 transition-colors"
        >
          Delete
        </button>
      )}
    </div>
    <div className="grid grid-cols-2 gap-3">
      <Field label="Name" value={values[`${prefix}_name`]} onChange={v => onChange(`${prefix}_name`, v)} />
      <Field label="Subtitle" value={values[`${prefix}_subtitle`]} onChange={v => onChange(`${prefix}_subtitle`, v)} />
    </div>
    <div className="grid grid-cols-2 gap-3">
      <Field label="Tag (e.g. Bestseller)" value={values[`${prefix}_tag`]} onChange={v => onChange(`${prefix}_tag`, v)} placeholder="Leave blank to hide" />
      <Field label="Phone" value={values[`${prefix}_phone`]} onChange={v => onChange(`${prefix}_phone`, v)} placeholder="+91 98765 43210" />
    </div>
    <div>
      <label className="block text-[10px] text-[#77736C] font-sans mb-1 tracking-wide uppercase">Image Upload</label>
      <Field type="file" value="" onChange={v => onChange(`${prefix}_image`, v)} />
      <p className="text-[10px] text-[#A58A65] font-light mt-1">Accepts JPG, PNG, WebP (max 5MB)</p>
    </div>
    {values[`${prefix}_image`] && (
      <div>
        <p className="text-[10px] text-[#77736C] font-sans mb-2 tracking-wide uppercase">Preview</p>
        <img src={values[`${prefix}_image`]} alt="" className="h-24 w-full object-cover border border-[#E2DDD7]" onError={e => { e.target.style.display = 'none'; }} />
      </div>
    )}
  </div>
);

const CollectionRow = ({ prefix, label, values, onChange, onDelete }) => (
  <div className="border border-[#E2DDD7] p-4 space-y-3 bg-white">
    <div className="flex items-center justify-between mb-2">
      <p className="text-[10px] tracking-[0.18em] uppercase text-[#A58A65] font-sans font-medium">{label}</p>
      {onDelete && (
        <button
          onClick={onDelete}
          className="text-[10px] tracking-[0.14em] uppercase font-sans text-red-500 hover:text-red-700 transition-colors"
        >
          Delete
        </button>
      )}
    </div>
    <div className="grid grid-cols-2 gap-3">
      <Field label="Title" value={values[`${prefix}_title`]} onChange={v => onChange(`${prefix}_title`, v)} />
      <Field label="Subtitle" value={values[`${prefix}_subtitle`]} onChange={v => onChange(`${prefix}_subtitle`, v)} />
    </div>
    <div>
      <label className="block text-[10px] text-[#77736C] font-sans mb-1 tracking-wide uppercase">Image Upload</label>
      <Field type="file" value="" onChange={v => onChange(`${prefix}_image`, v)} />
      <p className="text-[10px] text-[#A58A65] font-light mt-1">Accepts JPG, PNG, WebP (max 5MB)</p>
    </div>
    {values[`${prefix}_image`] && (
      <div>
        <p className="text-[10px] text-[#77736C] font-sans mb-2 tracking-wide uppercase">Preview</p>
        <img src={values[`${prefix}_image`]} alt="" className="h-24 w-full object-cover border border-[#E2DDD7]" onError={e => { e.target.style.display = 'none'; }} />
      </div>
    )}
  </div>
);

/* ─────────────────────────────────────────
   MAIN COMPONENT
───────────────────────────────────────── */
const AdminPanel = ({ onClose }) => {
  const [authed, setAuthed]       = useState(() => sessionStorage.getItem('modo-admin-auth') === 'yes');
  const [passInput, setPassInput] = useState('');
  const [passError, setPassError] = useState(false);
  const [tab, setTab]             = useState('brand');
  const [saved, setSaved]         = useState(false);
  const [values, setValues]       = useState(() => {
    try { return { ...DEFAULT_SETTINGS, ...JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}') }; }
    catch { return { ...DEFAULT_SETTINGS }; }
  });

  const set = (key, val) => setValues(prev => ({ ...prev, [key]: val }));

  const handleLogin = () => {
    if (passInput === ADMIN_PASS) {
      sessionStorage.setItem('modo-admin-auth', 'yes');
      setAuthed(true);
      setPassError(false);
    } else {
      setPassError(true);
    }
  };

  const handleSave = () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(values));
    setSaved(true);
    setTimeout(() => { setSaved(false); window.location.reload(); }, 1000);
  };

  const handleReset = () => {
    if (window.confirm('Reset ALL settings to defaults?')) {
      localStorage.removeItem(STORAGE_KEY);
      window.location.reload();
    }
  };

  const handleClose = () => { if (onClose) onClose(); };

  /* ── Password screen ── */
  if (!authed) return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center" style={{ backgroundColor: 'rgba(0,0,0,0.65)', backdropFilter: 'blur(6px)' }}>
      <div className="bg-white w-full max-w-sm mx-4 p-8" style={{ boxShadow: '0 25px 60px rgba(0,0,0,0.25)' }}>
        <p className="text-[9px] tracking-[0.2em] uppercase text-[#A58A65] font-sans font-medium mb-1">Admin Access</p>
        <h2 className="font-serif text-[#252522] text-xl mb-6">Enter Password</h2>
        <input
          type="password"
          value={passInput}
          onChange={e => { setPassInput(e.target.value); setPassError(false); }}
          onKeyDown={e => e.key === 'Enter' && handleLogin()}
          placeholder="Password"
          autoFocus
          className={`w-full border px-4 py-3 text-[13px] font-sans text-[#252522] focus:outline-none mb-1 bg-[#FAFAF8] ${passError ? 'border-red-400' : 'border-[#DDD8D0] focus:border-[#A58A65]'}`}
        />
        {passError && <p className="text-[11px] text-red-500 font-sans mb-3">Incorrect password</p>}
        <div className="flex gap-3 mt-4">
          <button onClick={handleClose} className="flex-1 py-3 text-[11px] tracking-[0.14em] uppercase font-sans border border-[#DDD8D0] text-[#77736C] hover:bg-[#F8F6F1] transition-colors">Cancel</button>
          <button onClick={handleLogin} className="flex-1 py-3 text-[11px] tracking-[0.14em] uppercase font-sans bg-[#252522] text-white hover:bg-[#3a3a36] transition-colors">Login</button>
        </div>
      </div>
    </div>
  );

  /* ── Main panel ── */
  return (
    <div className="fixed inset-0 z-[9999] flex items-end sm:items-center justify-center"
      style={{ backgroundColor: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)' }}
      onClick={e => { if (e.target === e.currentTarget) handleClose(); }}>

      <div className="bg-[#F8F6F1] w-full max-w-3xl mx-0 sm:mx-4 h-[92vh] sm:h-[88vh] flex flex-col"
        style={{ boxShadow: '0 25px 60px rgba(0,0,0,0.3)' }}>

        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-white border-b border-[#E2DDD7] shrink-0">
          <div className="flex items-center gap-3">
            <div>
              <p className="text-[9px] tracking-[0.2em] uppercase text-[#A58A65] font-sans font-medium">Admin Panel</p>
              <h2 className="font-serif text-[#252522] text-lg leading-tight">Site Settings</h2>
            </div>
          </div>
          <button onClick={handleClose} className="text-[#77736C] hover:text-[#252522] transition-colors p-1" aria-label="Close">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-[#E2DDD7] bg-white shrink-0 overflow-x-auto">
          {TABS.map(t => (
            <button key={t.id} onClick={() => setTab(t.id)}
              className="px-4 py-3 text-[11px] tracking-[0.16em] uppercase font-sans font-medium whitespace-nowrap transition-colors border-b-2 flex items-center gap-2"
              style={{
                color: tab === t.id ? '#252522' : '#77736C',
                borderBottomColor: tab === t.id ? '#252522' : 'transparent',
              }}>
              <span>{t.icon}</span>
              {t.label}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6 bg-white">

          {/* ── BRAND ── */}
          {tab === 'brand' && (
            <>
              <div>
                <h3 className="text-[12px] tracking-[0.2em] uppercase text-[#A58A65] font-sans font-bold mb-4">Brand Information</h3>
                <div className="space-y-4 pl-4 border-l-2 border-[#A58A65]">
                  <Field label="Brand Name" value={values.brandName} onChange={v => set('brandName', v)} />
                  <Field label="WhatsApp Number (with country code)" value={values.whatsappNumber} onChange={v => set('whatsappNumber', v)} placeholder="919876543210" />
                </div>
              </div>
              <hr className="border-[#DDD8D0]" />
              <div>
                <h3 className="text-[12px] tracking-[0.2em] uppercase text-[#A58A65] font-sans font-bold mb-4">Footer</h3>
                <div className="space-y-4 pl-4 border-l-2 border-[#A58A65]">
                  <Field label="Copyright Text" value={values.footerText} onChange={v => set('footerText', v)} />
                </div>
              </div>
              <div className="bg-[#F0EDE8] border-l-4 border-[#A58A65] p-4 text-[12px] text-[#77736C] font-sans font-light rounded">
                <p className="font-medium text-[#252522] mb-1">💡 Tip:</p>
                WhatsApp link will be: <span className="font-medium text-[#252522]">https://wa.me/{values.whatsappNumber}</span>
              </div>
            </>
          )}

          {/* ── HERO ── */}
          {tab === 'hero' && (
            <>
              <div>
                <h3 className="text-[12px] tracking-[0.2em] uppercase text-[#A58A65] font-sans font-bold mb-4">Homepage Hero Section</h3>
                <div className="space-y-4 pl-4 border-l-2 border-[#A58A65]">
                  <Field label="Tagline (above heading)" value={values.heroTagline} onChange={v => set('heroTagline', v)} />
                  <Field label="Main Heading (use \n for line break)" value={values.heroHeading} onChange={v => set('heroHeading', v)} type="textarea" />
                  <Field label="Subtext paragraph" value={values.heroSubtext} onChange={v => set('heroSubtext', v)} type="textarea" />
                </div>
              </div>
            </>
          )}

          {/* ── BEDS ── */}
          {tab === 'beds' && (
            <div>
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-[12px] tracking-[0.2em] uppercase text-[#A58A65] font-sans font-bold">Beds Catalog</h3>
                <button
                  onClick={() => {
                    // Find first empty slot and populate it
                    for (let i = 1; i <= 15; i++) {
                      if (!values[`bed_${i}_name`]) {
                        set(`bed_${i}_name`, 'New Bed');
                        set(`bed_${i}_subtitle`, '');
                        set(`bed_${i}_tag`, '');
                        set(`bed_${i}_image`, '');
                        set(`bed_${i}_phone`, '');
                        break;
                      }
                    }
                  }}
                  className="text-[10px] tracking-[0.14em] uppercase font-sans px-3 py-1.5 bg-[#252522] text-white hover:bg-[#3a3a36] transition-colors"
                >
                  + Add New
                </button>
              </div>
              <div className="space-y-4">
                {[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15].map(n => (
                  values[`bed_${n}_name`] !== undefined && (
                    <ProductRow
                      key={n}
                      prefix={`bed_${n}`}
                      label={`Bed ${n}`}
                      values={values}
                      onChange={set}
                      onDelete={() => {
                        if (window.confirm(`Delete Bed ${n}?`)) {
                          set(`bed_${n}_name`, '');
                          set(`bed_${n}_subtitle`, '');
                          set(`bed_${n}_tag`, '');
                          set(`bed_${n}_image`, '');
                          set(`bed_${n}_phone`, '');
                        }
                      }}
                    />
                  )
                ))}
              </div>
            </div>
          )}

          {/* ── MATTRESSES ── */}
          {tab === 'mattress' && (
            <div>
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-[12px] tracking-[0.2em] uppercase text-[#A58A65] font-sans font-bold">Mattresses Catalog</h3>
                <button
                  onClick={() => {
                    // Find first empty slot and populate it
                    for (let i = 1; i <= 10; i++) {
                      if (!values[`mat_${i}_name`]) {
                        set(`mat_${i}_name`, 'New Mattress');
                        set(`mat_${i}_subtitle`, '');
                        set(`mat_${i}_tag`, '');
                        set(`mat_${i}_image`, '');
                        set(`mat_${i}_phone`, '');
                        break;
                      }
                    }
                  }}
                  className="text-[10px] tracking-[0.14em] uppercase font-sans px-3 py-1.5 bg-[#252522] text-white hover:bg-[#3a3a36] transition-colors"
                >
                  + Add New
                </button>
              </div>
              <div className="space-y-4">
                {[1,2,3,4,5,6,7,8,9,10].map(n => (
                  values[`mat_${n}_name`] !== undefined && (
                    <ProductRow
                      key={n}
                      prefix={`mat_${n}`}
                      label={`Mattress ${n}`}
                      values={values}
                      onChange={set}
                      onDelete={() => {
                        if (window.confirm(`Delete Mattress ${n}?`)) {
                          set(`mat_${n}_name`, '');
                          set(`mat_${n}_subtitle`, '');
                          set(`mat_${n}_tag`, '');
                          set(`mat_${n}_image`, '');
                          set(`mat_${n}_phone`, '');
                        }
                      }}
                    />
                  )
                ))}
              </div>
            </div>
          )}

          {/* ── COLLECTIONS ── */}
          {tab === 'collections' && (
            <div>
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-[12px] tracking-[0.2em] uppercase text-[#A58A65] font-sans font-bold">Featured Collections</h3>
                <button
                  onClick={() => {
                    // Find first empty slot and populate it
                    for (let i = 1; i <= 10; i++) {
                      if (!values[`col_${i}_title`]) {
                        set(`col_${i}_title`, 'New Collection');
                        set(`col_${i}_subtitle`, '');
                        set(`col_${i}_image`, '');
                        break;
                      }
                    }
                  }}
                  className="text-[10px] tracking-[0.14em] uppercase font-sans px-3 py-1.5 bg-[#252522] text-white hover:bg-[#3a3a36] transition-colors"
                >
                  + Add New
                </button>
              </div>
              <div className="space-y-4">
                {[1,2,3,4,5,6,7,8,9,10].map(n => (
                  values[`col_${n}_title`] !== undefined && (
                    <CollectionRow 
                      key={n} 
                      prefix={`col_${n}`} 
                      label={`Collection ${n}`} 
                      values={values} 
                      onChange={set}
                      onDelete={() => {
                        if (window.confirm(`Delete Collection ${n}?`)) {
                          set(`col_${n}_title`, '');
                          set(`col_${n}_subtitle`, '');
                          set(`col_${n}_image`, '');
                        }
                      }}
                    />
                  )
                ))}
              </div>
            </div>
          )}

          {/* ── COLORS ── */}
          {tab === 'colors' && (
            <div>
              <h3 className="text-[12px] tracking-[0.2em] uppercase text-[#A58A65] font-sans font-bold mb-4">Brand Color Scheme</h3>
              <div className="space-y-4 pl-4 border-l-2 border-[#A58A65]">
                <Field label="Accent Color (bronze/gold)" value={values.colorAccent} onChange={v => set('colorAccent', v)} type="color" />
                <Field label="Dark / Text Color" value={values.colorDark} onChange={v => set('colorDark', v)} type="color" />
                <Field label="Background Color" value={values.colorBg} onChange={v => set('colorBg', v)} type="color" />
              </div>
              <div className="mt-6 bg-white border border-[#E2DDD7] p-6">
                <p className="font-medium text-[#252522] text-[12px] mb-4 tracking-wide uppercase">Color Preview</p>
                <div className="flex gap-6">
                  <div className="text-center">
                    <div className="w-20 h-20 border-2 border-[#E2DDD7] mb-2" style={{ backgroundColor: values.colorAccent }} />
                    <p className="text-[10px] text-[#77736C] tracking-wide uppercase">Accent</p>
                  </div>
                  <div className="text-center">
                    <div className="w-20 h-20 border-2 border-[#E2DDD7] mb-2" style={{ backgroundColor: values.colorDark }} />
                    <p className="text-[10px] text-[#77736C] tracking-wide uppercase">Dark</p>
                  </div>
                  <div className="text-center">
                    <div className="w-20 h-20 border-2 border-[#E2DDD7] mb-2" style={{ backgroundColor: values.colorBg }} />
                    <p className="text-[10px] text-[#77736C] tracking-wide uppercase">Background</p>
                  </div>
                </div>
                <p className="text-[11px] text-[#A58A65] font-light mt-4">Save & reload to see color changes applied site-wide.</p>
              </div>
            </div>
          )}

        </div>

        {/* Footer actions */}
        <div className="flex items-center justify-between px-6 py-4 border-t border-[#E2DDD7] bg-white shrink-0">
          <button onClick={handleReset} className="text-[11px] text-[#77736C] hover:text-red-500 font-sans tracking-wide transition-colors">
            Reset to Defaults
          </button>
          <div className="flex items-center gap-3">
            <button onClick={handleClose} className="px-5 py-2.5 text-[11px] tracking-[0.14em] uppercase font-sans border border-[#DDD8D0] text-[#77736C] hover:bg-[#F8F6F1] transition-colors">
              Cancel
            </button>
            <button onClick={handleSave}
              className="px-7 py-2.5 text-[11px] tracking-[0.18em] uppercase font-sans font-medium text-white transition-colors"
              style={{ backgroundColor: saved ? '#A58A65' : '#252522' }}>
              {saved ? '✓ Saved!' : 'Save & Apply'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminPanel;

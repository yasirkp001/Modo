import React, { useState, useMemo } from 'react';

// Static product list - no dynamic admin settings
const allProducts = [
  {
    id: 1,
    name: 'Valbonne Upholstered Bed',
    subtitle: 'Belgian linen, smoked oak',
    tag: 'Bestseller',
    image: '/Untitled Design (7).png',
    phone: '+91 98765 43210',
    category: 'Beds',
    material: 'Linen',
    color: 'Sand',
    storage: false,
    sizes: ['Double', 'Queen', 'King', 'Cal King'],
    rating: 4.9,
    reviews: 128,
    fromPrice: 3890,
    layers: [
      { name: 'Belgian linen upholstery', color: '#E8DFD0' },
      { name: 'High-density foam padding', color: '#D4C8B8' },
      { name: 'Smoked oak frame', color: '#B8A080' },
      { name: 'Slat base', color: '#A08860' },
    ],
    layerLabel: 'Valbonne Construction',
  },
  {
    id: 2,
    name: 'Lyon Oak Platform Bed',
    subtitle: 'European white oak veneer',
    tag: 'New Arrival',
    image: '/Untitled Design (8).png',
    phone: '+91 98765 43210',
    category: 'Beds',
    material: 'Oak',
    color: 'Natural',
    storage: false,
    sizes: ['Single', 'Double', 'Queen', 'King'],
    rating: 4.8,
    reviews: 94,
    fromPrice: 2890,
    layers: [
      { name: 'European white oak veneer', color: '#D4B896' },
      { name: 'Solid oak frame', color: '#B89870' },
      { name: 'Mortise & tenon joinery', color: '#A08050' },
      { name: 'Hardwood slat base', color: '#887040' },
    ],
    layerLabel: 'Lyon Oak Construction',
  },
  {
    id: 3,
    name: 'Monaco Storage Bed',
    subtitle: 'Bouclé upholstery, hydraulic lift',
    tag: 'Featured',
    image: '/Untitled Design (9).png',
    phone: '+91 98765 43210',
    category: 'Beds',
    material: 'Bouclé',
    color: 'Cream',
    storage: true,
    sizes: ['Queen', 'King', 'Super King'],
    rating: 4.9,
    reviews: 76,
    fromPrice: 4290,
    layers: [
      { name: 'Sand bouclé upholstery', color: '#E0D8C8' },
      { name: 'Foam & wadding layer', color: '#C8C0B0' },
      { name: 'Steel hydraulic mechanism', color: '#A0A8B0' },
      { name: 'Storage ottoman base', color: '#808890' },
    ],
    layerLabel: 'Monaco Storage Construction',
  },
];

const CATEGORIES = ['All', 'Beds'];
const BED_SIZES  = ['All', 'Single', 'Double', 'Queen', 'King', 'Super King', 'Cal King'];
const MATERIALS  = ['All', 'Linen', 'Oak', 'Bouclé', 'Velvet', 'Wool', 'Pine'];
const COLORS     = ['All', 'Sand', 'Natural', 'Sage', 'Ivory', 'Cream', 'Taupe', 'Charcoal'];
const SORT_OPTIONS = [
  { value: 'popular',    label: 'Most Popular' },
  { value: 'newest',     label: 'Newest' },
  { value: 'price-asc',  label: 'Price: Low → High' },
  { value: 'price-desc', label: 'Price: High → Low' },
  { value: 'rating',     label: 'Top Rated' },
];

/* ─────────────────────────────────────────
   HERO
───────────────────────────────────────── */
const CollectionHero = () => (
  <div className="relative w-full overflow-hidden" style={{ height: '32vh', minHeight: '240px' }}>
    <div
      className="absolute inset-0 bg-cover bg-center"
      style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1631049307264-da0ec9d70304?q=80&w=2400&auto=format&fit=crop")' }}
    />
    <div className="absolute inset-0" style={{ background: 'rgba(20,18,15,0.48)' }} />
    <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6">
      <p className="text-[10px] tracking-[0.3em] uppercase text-white/60 mb-4 font-sans font-medium">
        Handcrafted in Our Atelier
      </p>
      <h1 className="font-serif text-white leading-tight" style={{ fontSize: 'clamp(2.34rem, 4.95vw, 4.05rem)' }}>
        All Collections
      </h1>
    </div>
  </div>
);

/* ─────────────────────────────────────────
   STAR
───────────────────────────────────────── */
const Star = () => (
  <svg className="w-3 h-3" viewBox="0 0 20 20" fill="#A58A65">
    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
  </svg>
);

/* ─────────────────────────────────────────
   PRODUCT CARD
───────────────────────────────────────── */
const ProductCard = ({ item, onViewProduct }) => {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className="flex flex-col bg-white border border-[#E2DDD7]"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Image */}
      <div className="relative overflow-hidden bg-[#EDE7DE]">
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-auto object-contain transition-transform duration-700 ease-out"
          style={{ transform: hovered ? 'scale(1.04)' : 'scale(1)' }}
          loading="lazy"
        />
        {item.tag && (
          <span className="absolute top-3.5 left-3.5 bg-[#252522] text-white text-[9px] tracking-[0.18em] uppercase font-sans px-2.5 py-1">
            {item.tag}
          </span>
        )}
        {item.storage && (
          <span className="absolute bottom-3.5 left-3.5 bg-[#A58A65]/90 text-white text-[9px] tracking-[0.14em] uppercase font-sans px-2 py-0.5">
            Storage
          </span>
        )}
      </div>

      {/* Info */}
      <div className="px-5 pt-4 pb-3 border-b border-[#E2DDD7]">
        <div>
          <h3 className="text-[15px] font-serif text-[#252522] leading-snug">{item.name}</h3>
          <p className="text-[12px] text-[#77736C] font-sans font-light mt-0.5">{item.subtitle}</p>
        </div>

        <div className="flex items-center justify-between mt-3">
          <p className="text-[11px] text-[#77736C] font-sans font-light">
            {item.sizes.join(', ')}
          </p>
          <div className="flex items-center gap-1">
            <Star />
            <span className="text-[11px] text-[#252522] font-sans font-medium">{item.rating}</span>
            <span className="text-[10px] text-[#77736C] font-sans font-light">({item.reviews})</span>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center justify-between px-5 py-3.5">
        <button onClick={() => onViewProduct && onViewProduct(item)} className="flex items-center gap-1.5 text-[10px] tracking-[0.18em] uppercase text-[#252522] hover:text-[#A58A65] transition-colors font-sans font-medium">
          View Details <span className="text-sm leading-none">→</span>
        </button>
      </div>
    </div>
  );
};

/* ─────────────────────────────────────────
   FILTER SIDEBAR
───────────────────────────────────────── */
const FilterSection = ({ title, options, active, onChange }) => {
  const [open, setOpen] = useState(true);
  return (
    <div className="border-b border-[#E2DDD7] pb-5 mb-5">
      <button
        className="flex items-center justify-between w-full mb-4"
        onClick={() => setOpen(!open)}
      >
        <span className="text-[10px] tracking-[0.2em] uppercase text-[#252522] font-sans font-medium">{title}</span>
        <span className="text-[#77736C] text-sm">{open ? '−' : '+'}</span>
      </button>
      {open && (
        <div className="flex flex-col gap-2">
          {options.map((opt) => (
            <button
              key={opt}
              onClick={() => onChange(opt)}
              className="flex items-center gap-2.5 text-[12px] font-sans font-light transition-colors text-left"
              style={{ color: active === opt ? '#252522' : '#77736C' }}
            >
              <span
                className="w-3.5 h-3.5 border flex items-center justify-center shrink-0 transition-colors"
                style={{ borderColor: active === opt ? '#252522' : '#DDD8D0', backgroundColor: active === opt ? '#252522' : 'transparent' }}
              >
                {active === opt && <span className="w-1.5 h-1.5 bg-white block" />}
              </span>
              {opt}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

/* ─────────────────────────────────────────
   PRICE RANGE
───────────────────────────────────────── */
const PriceFilter = ({ min, max, value, onChange }) => (
  <div className="border-b border-[#E2DDD7] pb-5 mb-5">
    <p className="text-[10px] tracking-[0.2em] uppercase text-[#252522] font-sans font-medium mb-4">Price Range</p>
    <input
      type="range"
      min={min}
      max={max}
      value={value}
      onChange={(e) => onChange(Number(e.target.value))}
      className="w-full accent-[#252522] cursor-pointer"
    />
    <div className="flex justify-between mt-2">
      <span className="text-[11px] text-[#77736C] font-sans font-light">${min.toLocaleString()}</span>
      <span className="text-[11px] text-[#252522] font-sans font-medium">Up to ${value.toLocaleString()}</span>
    </div>
  </div>
);

/* ─────────────────────────────────────────
   MAIN COLLECTION PAGE
───────────────────────────────────────── */
const CollectionsPage = ({ onViewProduct }) => {
  const [category,  setCategory]  = useState('All');
  const [bedSize,   setBedSize]   = useState('All');
  const [material,  setMaterial]  = useState('All');
  const [color,     setColor]     = useState('All');
  const [storage,   setStorage]   = useState(false);
  const [maxPrice,  setMaxPrice]  = useState(6000);
  const [sort,      setSort]      = useState('popular');
  const [drawerOpen, setDrawerOpen] = useState(false);

  const filtered = useMemo(() => {
    let list = allProducts.filter((p) => {
      if (category !== 'All' && p.category !== category) return false;
      if (bedSize  !== 'All' && !p.sizes.includes(bedSize)) return false;
      if (material !== 'All' && p.material !== material)   return false;
      if (color    !== 'All' && p.color !== color)         return false;
      if (storage  && !p.storage)                          return false;
      if (p.fromPrice > maxPrice)                          return false;
      return true;
    });

    return list.sort((a, b) => {
      if (sort === 'price-asc')  return a.fromPrice - b.fromPrice;
      if (sort === 'price-desc') return b.fromPrice - a.fromPrice;
      if (sort === 'rating')     return b.rating - a.rating;
      if (sort === 'newest')     return b.id - a.id;
      return b.reviews - a.reviews;
    });
  }, [category, bedSize, material, color, storage, maxPrice, sort]);

  const resetAll = () => {
    setCategory('All'); setBedSize('All'); setMaterial('All');
    setColor('All'); setStorage(false); setMaxPrice(6000); setSort('popular');
  };

  const renderSidebarContent = () => (
    <div>
      <div className="flex items-center justify-between mb-6">
        <p className="text-[11px] tracking-[0.2em] uppercase text-[#252522] font-sans font-medium">Filters</p>
        <button onClick={resetAll} className="text-[10px] tracking-[0.14em] uppercase text-[#A58A65] hover:text-[#252522] font-sans transition-colors">
          Clear All
        </button>
      </div>

      <FilterSection title="Category"  options={CATEGORIES} active={category}  onChange={setCategory} />
      <FilterSection title="Bed Size"  options={BED_SIZES}  active={bedSize}   onChange={setBedSize} />
      <FilterSection title="Material"  options={MATERIALS}  active={material}  onChange={setMaterial} />
      <FilterSection title="Colour"    options={COLORS}     active={color}     onChange={setColor} />
      <PriceFilter   min={800} max={6000} value={maxPrice} onChange={setMaxPrice} />

      {/* Storage toggle */}
      <div>
        <p className="text-[10px] tracking-[0.2em] uppercase text-[#252522] font-sans font-medium mb-4">Storage</p>
        <button
          onClick={() => setStorage(!storage)}
          className="flex items-center gap-2.5 text-[12px] font-sans font-light"
          style={{ color: storage ? '#252522' : '#77736C' }}
        >
          <span
            className="w-3.5 h-3.5 border flex items-center justify-center shrink-0 transition-colors"
            style={{ borderColor: storage ? '#252522' : '#DDD8D0', backgroundColor: storage ? '#252522' : 'transparent' }}
          >
            {storage && <span className="w-1.5 h-1.5 bg-white block" />}
          </span>
          With Storage Only
        </button>
      </div>
    </div>
  );

  return (
    <div>
      <CollectionHero />

      <section className="bg-[#F8F6F1] px-6 md:px-10 lg:px-16 py-14">
        <div className="max-w-screen-xl mx-auto">

          {/* Top bar */}
          <div className="flex items-center justify-between mb-8 gap-4">
            <div className="flex items-center gap-4">
              {/* Mobile filter toggle */}
              <button
                className="lg:hidden flex items-center gap-2 border border-[#E2DDD7] px-4 py-2.5 text-[10px] tracking-[0.18em] uppercase font-sans font-medium text-[#252522]"
                onClick={() => setDrawerOpen(true)}
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={1.6} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 6h9.75M10.5 6a1.5 1.5 0 11-3 0m3 0a1.5 1.5 0 10-3 0M3.75 6H7.5m3 12h9.75m-9.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-3.75 0H7.5m9-6h3.75m-3.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-9.75 0h9.75" />
                </svg>
                Filters
              </button>
              <p className="text-[12px] text-[#77736C] font-sans font-light">
                {filtered.length} piece{filtered.length !== 1 ? 's' : ''}
              </p>
            </div>

            {/* Sort */}
            <div className="flex items-center gap-3">
              <span className="hidden sm:block text-[11px] text-[#77736C] font-sans font-light">Sort by:</span>
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="text-[11px] font-sans text-[#252522] bg-transparent border border-[#DDD8D0] px-3 py-2 outline-none cursor-pointer"
              >
                {SORT_OPTIONS.map((o) => (
                  <option key={o.value} value={o.value}>{o.label}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Layout: sidebar + grid */}
          <div className="flex gap-10">

            {/* Desktop Sidebar */}
            <aside className="hidden lg:block w-56 shrink-0">
              {renderSidebarContent()}
            </aside>

            {/* Grid */}
            <div className="flex-1 min-w-0">
              {filtered.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-24 text-center">
                  <p className="font-serif text-[#252522] text-2xl mb-3">No results found</p>
                  <p className="text-[13px] text-[#77736C] font-sans font-light mb-6">Try adjusting your filters.</p>
                  <button
                    onClick={resetAll}
                    className="text-[10px] tracking-[0.2em] uppercase text-[#252522] border border-[#252522] px-6 py-3 hover:bg-[#252522] hover:text-white transition-colors font-sans font-medium"
                  >
                    Clear Filters
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
                  {filtered.map((p) => <ProductCard key={p.id} item={p} onViewProduct={onViewProduct} />)}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Mobile filter drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 flex">
          {/* Backdrop */}
          <div className="absolute inset-0 bg-black/40" onClick={() => setDrawerOpen(false)} />
          {/* Panel */}
          <div className="relative ml-auto w-72 h-full bg-white overflow-y-auto px-6 py-8 shadow-xl">
            <div className="flex items-center justify-between mb-6">
              <p className="text-[13px] font-serif text-[#252522]">Filters</p>
              <button onClick={() => setDrawerOpen(false)} className="text-[#77736C] hover:text-[#252522]">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            {renderSidebarContent()}
            <button
              onClick={() => setDrawerOpen(false)}
              className="mt-6 w-full bg-[#252522] text-white text-[10px] tracking-[0.2em] uppercase font-sans py-3.5 hover:bg-[#3a3a36] transition-colors font-medium"
            >
              View {filtered.length} Result{filtered.length !== 1 ? 's' : ''}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default CollectionsPage;

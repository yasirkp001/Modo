import React, { useState } from 'react';
import { getSetting } from './AdminPanel';

const products = [
  {
    id: 1,
    name: getSetting('bed_1_name'),
    subtitle: getSetting('bed_1_subtitle'),
    tag: getSetting('bed_1_tag'),
    sizes: ['Double', 'Queen', 'King', 'Cal King'],
    rating: 4.9, reviews: 128,
    image: getSetting('bed_1_image'),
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
    name: getSetting('bed_2_name'),
    subtitle: getSetting('bed_2_subtitle'),
    tag: getSetting('bed_2_tag'),
    sizes: ['Single', 'Double', 'Queen', 'King'],
    rating: 4.8, reviews: 94,
    image: getSetting('bed_2_image'),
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
    name: getSetting('bed_3_name'),
    subtitle: getSetting('bed_3_subtitle'),
    tag: getSetting('bed_3_tag'),
    sizes: ['Queen', 'King', 'Super King'],
    rating: 4.9, reviews: 76,
    image: getSetting('bed_3_image'),
    layers: [
      { name: 'Sand bouclé upholstery', color: '#E0D8C8' },
      { name: 'Foam & wadding layer', color: '#C8C0B0' },
      { name: 'Steel hydraulic mechanism', color: '#A0A8B0' },
      { name: 'Storage ottoman base', color: '#808890' },
    ],
    layerLabel: 'Monaco Storage Construction',
  },
];

const StarIcon = () => (
  <svg className="w-3.5 h-3.5" viewBox="0 0 20 20" fill="#A58A65">
    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
  </svg>
);


const ProductCard = ({ product, onViewProduct }) => {
  const [hovered, setHovered] = useState(false);

  return (
    <div className="flex flex-col bg-white border border-[#E2DDD7]"
         onMouseEnter={() => setHovered(true)}
         onMouseLeave={() => setHovered(false)}>
      {/* Image */}
      <div className="relative overflow-hidden bg-[#EDE7DE]">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-auto object-contain transition-transform duration-700 ease-out"
          style={{ transform: hovered ? 'scale(1.04)' : 'scale(1)' }}
          loading="lazy"
        />
      </div>

      {/* Info */}
      <div className="px-5 pt-4 pb-3 border-b border-[#E2DDD7]">
        <div>
          <h3 className="text-[16px] font-serif text-[#252522] leading-snug">{product.name}</h3>
          <p className="text-[13px] text-[#77736C] font-sans font-light mt-0.5">{product.subtitle}</p>
        </div>
        <div className="flex items-center justify-between mt-3">
          <p className="text-[12px] text-[#77736C] font-sans font-light">{product.sizes.join(', ')}</p>
          <div className="flex items-center gap-1">
            <StarIcon />
            <span className="text-[12px] text-[#252522] font-sans font-medium">{product.rating}</span>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center justify-between px-5 py-3.5">
        <button onClick={() => onViewProduct && onViewProduct(product)} className="flex items-center gap-1.5 text-[10px] tracking-[0.18em] uppercase text-[#252522] hover:text-[#A58A65] transition-colors font-sans font-medium">
          View Details <span className="text-sm">→</span>
        </button>
      </div>
    </div>
  );
};

const BestsellingBeds = ({ onViewProduct, onNavigate }) => (
  <section className="bg-[#EDE7DE] px-6 md:px-10 lg:px-16 py-24">
    <div className="max-w-screen-xl mx-auto">
      <div className="flex items-end justify-between mb-12">
        <div>
          <p className="text-[10px] tracking-[0.24em] uppercase text-[#A58A65] mb-3 font-sans font-medium">Signature Pieces</p>
          <h2 className="font-serif text-[#252522] leading-tight" style={{ fontSize: 'clamp(1.98rem, 3.6vw, 2.88rem)' }}>
            Bestselling Beds
          </h2>
        </div>
        <button onClick={() => onNavigate('collections')} className="hidden md:flex items-center gap-1.5 text-[10px] tracking-[0.18em] uppercase text-[#252522] hover:text-[#A58A65] transition-colors font-sans font-medium mb-1">
          View All Beds <span className="text-sm">→</span>
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {products.map((p) => <ProductCard key={p.id} product={p} onViewProduct={onViewProduct} />)}
      </div>

      <div className="mt-10 flex justify-center md:hidden">
        <button onClick={() => onNavigate('collections')} className="flex items-center gap-1.5 text-[10px] tracking-[0.18em] uppercase text-[#252522] hover:text-[#A58A65] transition-colors font-sans font-medium">
          View All Beds <span className="text-sm">→</span>
        </button>
      </div>
    </div>
  </section>
);

export default BestsellingBeds;

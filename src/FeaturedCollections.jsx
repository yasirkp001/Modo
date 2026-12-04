import React, { useState } from 'react';
import { getSetting } from './AdminPanel';

const collections = [
  { id: 1, title: getSetting('col_1_title'), subtitle: getSetting('col_1_subtitle'), image: getSetting('col_1_image') },
  { id: 2, title: getSetting('col_2_title'), subtitle: getSetting('col_2_subtitle'), image: getSetting('col_2_image') },
  { id: 3, title: getSetting('col_3_title'), subtitle: getSetting('col_3_subtitle'), image: getSetting('col_3_image') },
  { id: 4, title: getSetting('col_4_title'), subtitle: getSetting('col_4_subtitle'), image: getSetting('col_4_image') },
  { id: 5, title: getSetting('col_5_title'), subtitle: getSetting('col_5_subtitle'), image: getSetting('col_5_image') },
  { id: 6, title: getSetting('col_6_title'), subtitle: getSetting('col_6_subtitle'), image: getSetting('col_6_image') },
];

const CollectionCard = ({ item, onNavigate }) => {
  const [hovered, setHovered] = useState(false);

  return (
    <button
      type="button"
      onClick={() => onNavigate('collections')}
      className="group flex flex-col cursor-pointer text-left"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="relative overflow-hidden bg-[#EDE7DE]">
        <img
          src={item.image}
          alt={item.title}
          className="w-full h-auto object-contain transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          loading="lazy"
        />
      </div>
      <div className="flex items-center justify-between bg-white px-5 py-4 border border-t-0 border-[#E2DDD7]">
        <div>
          <h3 className="text-[16px] font-serif text-[#252522] leading-snug">{item.title}</h3>
          <p className="text-[13px] text-[#77736C] mt-0.5 font-sans font-light">{item.subtitle}</p>
        </div>
        <span
          className="text-lg text-[#252522] transition-transform duration-300 ease-out shrink-0 ml-4"
          style={{ transform: hovered ? 'translateX(5px)' : 'translateX(0)' }}
        >
          →
        </span>
      </div>
    </button>
  );
};

const FeaturedCollections = ({ onNavigate }) => (
  <section className="bg-[#F8F6F1] px-6 md:px-10 lg:px-16 py-24">
    <div className="max-w-screen-xl mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12">
        <div>
          <p className="text-[10px] tracking-[0.24em] uppercase text-[#A58A65] mb-3 font-sans font-medium">Curated Silhouettes</p>
          <h2 className="font-serif text-[#252522] leading-tight" style={{ fontSize: 'clamp(1.98rem, 3.6vw, 2.88rem)' }}>
            Featured Collections
          </h2>
        </div>
        <p className="text-[13px] text-[#77736C] font-sans font-light leading-relaxed max-w-sm md:text-right">
          Each frame is made to order in our workshop, proportioned for architectural calm and enduring nightly rest.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {collections.map((item) => <CollectionCard key={item.id} item={item} onNavigate={onNavigate} />)}
      </div>
    </div>
  </section>
);

export default FeaturedCollections;

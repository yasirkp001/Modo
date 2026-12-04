import React, { useState } from 'react';

const Star = ({ filled = true }) => (
  <svg className="w-3.5 h-3.5" viewBox="0 0 20 20" fill={filled ? '#A58A65' : '#DDD8D0'}>
    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
  </svg>
);

const reviews = [
  { name: 'Claire V.', rating: 5, date: 'Nov 2026', text: 'Absolutely stunning quality. The linen is soft yet structured — exactly what I expected from an atelier piece.' },
  { name: 'Henrik L.', rating: 5, date: 'Oct 2026', text: 'Zero flex, zero creak. The joinery is exceptional and the delivery team were meticulous.' },
  { name: 'Nadia M.', rating: 4, date: 'Sep 2026', text: 'Beautiful design, great comfort. Delivery was slightly delayed but the product is worth every penny.' },
];

const ProductDetail = ({ product, onBack, onNavigate }) => {
  const [openFaq,          setOpenFaq]          = useState(null);


  // Build gallery
  const gallery = product.gallery?.length ? product.gallery : [product.image];

  const faqs = [
    { q: 'What is included in the price?',    a: 'The bed frame, headboard, and slat base are included. Mattress is sold separately.' },
    { q: 'Can I customise the dimensions?',   a: 'Yes. All pieces are made to order. Contact us for bespoke sizing.' },
    { q: 'How long does delivery take?',      a: 'Standard delivery is 3–5 business days with white-glove in-room assembly.' },
    { q: 'What is the warranty period?',      a: 'All frames carry a 15-year structural warranty against manufacturing defects.' },
  ];

  return (
    <div className="bg-[#F8F6F1] min-h-screen">

      {/* Breadcrumb */}
      <div className="max-w-screen-xl mx-auto px-6 md:px-10 lg:px-16 pt-8 pb-4">
        <div className="flex items-center gap-2 text-[11px] font-sans text-[#77736C]">
          <button onClick={() => onBack()} className="hover:text-[#252522] transition-colors">{product._from === 'mattresses' ? 'Mattresses' : 'Collections'}</button>
          <span>/</span>
          <span className="text-[#252522]">{product.name}</span>
        </div>
      </div>

      {/* Main detail layout */}
      <div className="max-w-screen-xl mx-auto px-6 md:px-10 lg:px-16 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">

          {/* ── LEFT: Gallery ── */}
          <div className="flex flex-col gap-4">
            {/* Main image */}
            <div className="overflow-hidden bg-[#EDE7DE] w-full">
              <img
                src={gallery[0]}
                alt={product.name}
                className="w-full h-auto object-contain transition-opacity duration-300"
                loading="eager"
              />
            </div>

          </div>

          {/* ── RIGHT: Purchase panel ── */}
          <div className="flex flex-col">

            {/* Tag */}
            {product.tag && (
              <span className="self-start bg-[#252522] text-white text-[9px] tracking-[0.18em] uppercase font-sans px-2.5 py-1 mb-4">
                {product.tag}
              </span>
            )}

            {/* Name */}
            <h1 className="font-serif text-[#252522] leading-tight mb-1" style={{ fontSize: 'clamp(1.62rem, 2.7vw, 2.34rem)' }}>
              {product.name}
            </h1>
            <p className="text-[13px] text-[#77736C] font-sans font-light mb-4">{product.subtitle || product.material}</p>

            {/* Rating */}
            <div className="flex items-center gap-2 mb-6">
              <div className="flex gap-0.5">
                {[1,2,3,4,5].map(i => <Star key={i} filled={i <= Math.round(product.rating)} />)}
              </div>
              <span className="text-[12px] text-[#252522] font-sans font-medium">{product.rating}</span>
              <span className="text-[11px] text-[#77736C] font-sans font-light">({product.reviews} reviews)</span>
            </div>

            <hr className="border-[#DDD8D0] mb-6" />

            <hr className="border-[#DDD8D0]" />
          </div>
        </div>

        {/* ── BELOW FOLD ── */}
        <div className="mt-20 grid grid-cols-1 lg:grid-cols-3 gap-12">

          {/* Product details */}
          <div className="lg:col-span-2 space-y-14">

            {/* Description */}
            <div>
              <h2 className="font-serif text-[#252522] text-2xl mb-5">About This Piece</h2>
              <p className="text-[14px] text-[#77736C] font-sans font-light leading-relaxed">
                The {product.name} represents the pinnacle of our atelier craft — each component is milled to sub-millimetre tolerances and hand-finished by our master craftspeople. Upholstered in {product.material || 'premium fabric'}, it brings both architectural presence and everyday comfort to your bedroom sanctuary.
              </p>
            </div>

            {/* Features list */}
            {product.features && (
              <div>
                <h2 className="font-serif text-[#252522] text-2xl mb-5">Key Features</h2>
                <ul className="space-y-3">
                  {product.features.map(f => (
                    <li key={f} className="flex items-start gap-3 text-[13px] text-[#77736C] font-sans font-light">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#A58A65] mt-1.5 shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Layer Construction — shown for mattress products */}
            {product.layers && product.layers.length > 0 && (
              <div>
                <p className="text-[10px] tracking-[0.2em] uppercase text-[#77736C] font-sans font-medium mb-6">Layer Construction</p>
                <div className="flex flex-col sm:flex-row items-start gap-8">

                  {/* SVG diagram */}
                  <div className="shrink-0">
                    <svg width="160" height="140" viewBox="0 0 160 140">
                      {/* Border */}
                      <rect x="4" y="4" width="152" height="132" rx="12" ry="12"
                        fill="none" stroke="#C8BFB4" strokeWidth="2" />
                      {/* Layer bands */}
                      {product.layers.map((layer, i) => {
                        const h = Math.floor(128 / product.layers.length);
                        const y = 8 + i * h;
                        return (
                          <rect key={i} x="8" y={y} width="144" height={h - 2}
                            fill={layer.color} opacity="0.85"
                            rx={i === 0 ? 10 : i === product.layers.length - 1 ? 10 : 0}
                          />
                        );
                      })}
                    </svg>
                  </div>

                  {/* Layer list */}
                  <div className="flex flex-col gap-3 flex-1">
                    {product.layers.map((layer, i) => (
                      <div key={i} className="flex items-center gap-3">
                        <div className="w-4 h-4 rounded-full shrink-0" style={{ backgroundColor: layer.color }} />
                        <span className="text-[12px] text-[#77736C] font-sans font-light">{i + 1}</span>
                        <span className="text-[13px] text-[#252522] font-sans font-light">{layer.name}</span>
                      </div>
                    ))}
                    {product.layerLabel && (
                      <p className="text-[10px] tracking-[0.18em] uppercase text-[#A58A65] font-sans font-medium mt-2 text-right">
                        {product.layerLabel}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* Customer reviews */}
            <div>
              <div className="flex items-end justify-between mb-6">
                <h2 className="font-serif text-[#252522] text-2xl">Customer Reviews</h2>
                <div className="flex items-center gap-2">
                  <div className="flex gap-0.5">{[1,2,3,4,5].map(i => <Star key={i} />)}</div>
                  <span className="text-[13px] font-sans font-medium text-[#252522]">{product.rating} / 5</span>
                </div>
              </div>
              <div className="space-y-5">
                {reviews.map((r, i) => (
                  <div key={i} className="bg-white border border-[#E2DDD7] px-6 py-5">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <p className="text-[13px] font-serif text-[#252522]">{r.name}</p>
                        <p className="text-[11px] text-[#77736C] font-sans font-light">{r.date}</p>
                      </div>
                      <div className="flex gap-0.5">{[1,2,3,4,5].map(j => <Star key={j} filled={j <= r.rating} />)}</div>
                    </div>
                    <p className="text-[13px] text-[#77736C] font-sans font-light leading-relaxed">{r.text}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* FAQ */}
            <div>
              <h2 className="font-serif text-[#252522] text-2xl mb-6">Frequently Asked</h2>
              <div className="space-y-0">
                {faqs.map((faq, i) => (
                  <div key={i} className="border-b border-[#E2DDD7]">
                    <button
                      onClick={() => setOpenFaq(openFaq === i ? null : i)}
                      className="w-full flex items-center justify-between py-4 text-left gap-6"
                    >
                      <span className="text-[14px] font-serif text-[#252522]">{faq.q}</span>
                      <span
                        className="text-[#77736C] text-lg shrink-0 transition-transform duration-200"
                        style={{ transform: openFaq === i ? 'rotate(45deg)' : 'rotate(0)' }}
                      >+</span>
                    </button>
                    {openFaq === i && (
                      <p className="text-[13px] text-[#77736C] font-sans font-light leading-relaxed pb-4 max-w-xl">{faq.a}</p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sticky aside — care instructions */}
          <div>
            <div className="sticky top-24 bg-white border border-[#E2DDD7] px-6 py-7 space-y-6">
              <div>
                <p className="text-[10px] tracking-[0.2em] uppercase text-[#A58A65] font-sans font-medium mb-3">Care Instructions</p>
                <ul className="space-y-2">
                  {[
                    'Vacuum fabric regularly with a soft brush attachment',
                    'Spot clean only — do not use harsh chemicals',
                    'Keep away from direct sunlight to preserve colour',
                    'Tighten frame bolts every 12 months',
                    'Use felt pads under legs to protect flooring',
                  ].map(c => (
                    <li key={c} className="flex items-start gap-2 text-[12px] text-[#77736C] font-sans font-light leading-snug">
                      <span className="w-1 h-1 rounded-full bg-[#A58A65] mt-1.5 shrink-0" />{c}
                    </li>
                  ))}
                </ul>
              </div>
              <hr className="border-[#E2DDD7]" />
              <div>
                <p className="text-[10px] tracking-[0.2em] uppercase text-[#A58A65] font-sans font-medium mb-3">Need Help?</p>
                <p className="text-[12px] text-[#77736C] font-sans font-light leading-relaxed mb-4">
                  Our sleep consultants are available Mon–Sat, 9am–7pm to help you choose the perfect configuration.
                </p>
                <button
                  onClick={() => onNavigate('contact')}
                  className="w-full border border-[#252522] text-[#252522] text-[10px] tracking-[0.2em] uppercase font-sans font-medium py-3 hover:bg-[#252522] hover:text-white transition-colors"
                >
                  Contact Us
                </button>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default ProductDetail;

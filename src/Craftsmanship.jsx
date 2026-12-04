import React from 'react';

const stats = [
  { value: '38 yrs', label: 'Workshop Heritage' },
  { value: '100%', label: 'FSC Hardwood' },
  { value: '15 yr', label: 'Frame Warranty' },
];

const Craftsmanship = () => (
  <section className="bg-[#F8F6F1] px-6 md:px-10 lg:px-16 py-24">
    <div className="max-w-screen-xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">

        {/* Left */}
        <div className="flex flex-col h-full">
          <div>
            <p className="text-[10px] tracking-[0.24em] uppercase text-[#A58A65] mb-5 font-sans font-medium">
              Our Manufacturing Heritage
            </p>
            <h2 className="font-serif text-[#252522] leading-tight mb-6" style={{ fontSize: 'clamp(1.98rem, 3.6vw, 2.88rem)' }}>
              Crafted with Precision.<br />Designed for Life.
            </h2>
            <p className="text-[13px] text-[#77736C] font-sans font-light leading-relaxed mb-10 max-w-sm">
              Every Atelier Sommeil bed begins as kiln-dried European timber in our family-run workshop. Our cabinetmakers mill each rail to sub-millimetre tolerances before our upholsterers hand-pleat natural Belgian linen over breathable wool layers.
            </p>
          </div>
          <div className="mt-auto">
            <hr className="border-[#DDD8D0] mb-8" />
            <div className="flex items-start gap-10 mb-10">
              {stats.map((s) => (
                <div key={s.label}>
                  <p className="text-2xl font-serif text-[#252522] leading-none mb-1">{s.value}</p>
                  <p className="text-[11px] text-[#77736C] font-sans font-light tracking-wide">{s.label}</p>
                </div>
              ))}
            </div>
            <button className="border border-[#252522] text-[#252522] text-[10px] tracking-[0.22em] uppercase font-sans px-7 py-3.5 hover:bg-[#252522] hover:text-white transition-colors font-medium">
              Tour Our Workshop
            </button>
          </div>
        </div>

        {/* Right — staggered images */}
        <div className="grid grid-cols-2 gap-5 items-start">
          <div className="flex flex-col gap-3">
            <div className="overflow-hidden bg-[#EDE7DE]" style={{ aspectRatio: '3/4' }}>
              <img
                src="https://images.unsplash.com/photo-1565372195458-9de0b320ef04?q=80&w=900&auto=format&fit=crop"
                alt="Hand-sanded mortise-and-tenon oak joinery"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700 ease-out"
                loading="lazy"
              />
            </div>
            <p className="text-[11px] text-[#77736C] font-sans font-light leading-snug">
              01 — Hand-sanded mortise-and-tenon oak joinery
            </p>
          </div>
          <div className="flex flex-col gap-3 mt-14">
            <div className="overflow-hidden bg-[#EDE7DE]" style={{ aspectRatio: '3/4' }}>
              <img
                src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=900&auto=format&fit=crop"
                alt="Belgian linen tailoring and brushed bronze hardware"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700 ease-out"
                loading="lazy"
              />
            </div>
            <p className="text-[11px] text-[#77736C] font-sans font-light leading-snug">
              02 — Belgian linen tailoring & brushed bronze hardware
            </p>
          </div>
        </div>

      </div>
    </div>
  </section>
);

export default Craftsmanship;

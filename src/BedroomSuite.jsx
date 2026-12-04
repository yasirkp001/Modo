import React from 'react';

const BedroomSuite = () => (
  <section className="bg-[#EDE7DE] px-6 md:px-10 lg:px-16 py-24">
    <div className="max-w-screen-xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

        {/* Image */}
        <div className="overflow-hidden bg-[#D9D2C8]" style={{ aspectRatio: '4/3' }}>
          <img
            src="https://images.unsplash.com/photo-1616594039964-ae9021a400a0?q=80&w=1600&auto=format&fit=crop"
            alt="The Provence Bedroom Suite"
            className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-700 ease-out"
            loading="lazy"
          />
        </div>

        {/* Content */}
        <div className="flex flex-col justify-center">
          <p className="text-[10px] tracking-[0.24em] uppercase text-[#A58A65] mb-5 font-sans font-medium">
            Complete Room Architecture
          </p>
          <h2 className="font-serif text-[#252522] leading-tight mb-6" style={{ fontSize: 'clamp(1.98rem, 3.6vw, 2.88rem)' }}>
            The Provence<br />Bedroom Suite
          </h2>
          <p className="text-[13px] text-[#77736C] font-sans font-light leading-relaxed mb-8 max-w-sm">
            A cohesive bedroom sanctuary pairing our signature upholstered bed with sculpted oak side tables, a hand-tufted natural latex mattress, and an end-of-bed linen bench.
          </p>

          <hr className="border-[#C8BFB4] mb-7" />

          <div className="flex items-start gap-14 mb-9">
            <div>
              <p className="text-[9px] tracking-[0.2em] uppercase text-[#A58A65] mb-1.5 font-sans font-medium">Includes</p>
              <p className="text-[13px] text-[#252522] font-sans font-light leading-snug">
                Bed Frame, 2 Side Tables,<br />Bench & Mattress
              </p>
            </div>
            <div>
              <p className="text-[9px] tracking-[0.2em] uppercase text-[#A58A65] mb-1.5 font-sans font-medium">Suite Pricing</p>
              <p className="text-3xl font-serif text-[#252522] leading-none">$6,200</p>
            </div>
          </div>

          <button className="self-start bg-[#252522] text-white text-[10px] tracking-[0.22em] uppercase font-sans px-9 py-4 hover:bg-[#3a3a36] transition-colors font-medium">
            Explore Bedroom Collection
          </button>
        </div>
      </div>
    </div>
  </section>
);

export default BedroomSuite;

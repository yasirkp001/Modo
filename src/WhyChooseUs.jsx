import React from 'react';

const features = [
  {
    id: 1,
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="#A58A65" strokeWidth={1.4} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3c-1.5 3-4.5 4.5-7.5 4.5C4.5 12 6 18 12 21c6-3 7.5-9 7.5-13.5C16.5 7.5 13.5 6 12 3z" />
      </svg>
    ),
    title: 'Premium Materials',
    body: 'FSC-certified European oak, Belgian flax linen, and natural wool batting selected for breathability and tactile depth.',
  },
  {
    id: 2,
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="#A58A65" strokeWidth={1.4} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 3.487a2.25 2.25 0 013.182 3.182L7.5 19.213l-4.5 1.5 1.5-4.5L16.862 3.487z" />
      </svg>
    ),
    title: 'Expert Craftsmanship',
    body: 'Traditional mortise-and-tenon joinery paired with hand-tailored upholstery by master artisans with decades at the bench.',
  },
  {
    id: 3,
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="#A58A65" strokeWidth={1.4} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 7.5h19.5M2.25 12h19.5M4.5 16.5h15" />
        <rect x="2.25" y="4.5" width="19.5" height="15" rx="1.5" strokeLinejoin="round" />
      </svg>
    ),
    title: 'Built for Everyday Comfort',
    body: 'Ergonomic headboard angles and acoustically damped slatted bases engineered for restorative nightly sleep.',
  },
  {
    id: 4,
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="#A58A65" strokeWidth={1.4} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
      </svg>
    ),
    title: 'Durable Construction',
    body: 'Reinforced hardwood corners and solid steel centre supports backed by our 15-year structural warranty.',
  },
  {
    id: 5,
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="#A58A65" strokeWidth={1.4} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M6 13.5V3.75m0 9.75a1.5 1.5 0 010 3m0-3a1.5 1.5 0 000 3m0 3.75V16.5m12-3V3.75m0 9.75a1.5 1.5 0 010 3m0-3a1.5 1.5 0 000 3m0 3.75V16.5m-6-9V3.75m0 3.75a1.5 1.5 0 010 3m0-3a1.5 1.5 0 000 3m0 9.75V10.5" />
      </svg>
    ),
    title: 'Customization Options',
    body: 'Tailor headboard heights, timber stains, storage configurations, and 28 curated upholstery textiles to your interior.',
  },
  {
    id: 6,
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="#A58A65" strokeWidth={1.4} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 00-3.213-9.193 2.056 2.056 0 00-1.58-.86H14.25M16.5 18.75h-2.25m0-11.177v-.958c0-.568-.422-1.048-.987-1.106a48.554 48.554 0 00-10.026 0 1.106 1.106 0 00-.987 1.106v7.635m12-6.677v6.677m0 4.5v-4.5m0 0h-12" />
      </svg>
    ),
    title: 'Reliable Delivery',
    body: 'Dedicated white-glove in-room assembly and packaging removal, scheduled precisely to your calendar.',
  },
];

const WhyChooseUs = () => (
  <section className="bg-[#F8F6F1] px-6 md:px-10 lg:px-16 py-24">
    <div className="max-w-screen-xl mx-auto">
      <div className="mb-10">
        <p className="text-[10px] tracking-[0.24em] uppercase text-[#A58A65] mb-4 font-sans font-medium">The Atelier Standard</p>
        <h2 className="font-serif text-[#252522] leading-tight whitespace-nowrap" style={{ fontSize: 'clamp(1.8rem, 3vw, 2.6rem)' }}>
          Why Discerning Homes Choose Us
        </h2>
      </div>

      <hr className="border-[#C8BFB4] mb-14" />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-14 gap-y-12">
        {features.map((f) => (
          <div key={f.id}>
            <div className="mb-4">{f.icon}</div>
            <h3 className="text-[16px] font-serif text-[#252522] mb-2 leading-snug">{f.title}</h3>
            <p className="text-[13px] text-[#77736C] font-sans font-light leading-relaxed">{f.body}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default WhyChooseUs;

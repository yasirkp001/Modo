import React from 'react';

const reviews = [
  {
    id: 1,
    rating: 5,
    quote: '"The Belgian linen upholstery and solid oak frame transformed our master suite. Every seam feels architectural, and there is zero creaking."',
    name: 'Claire Vance',
    product: 'The Valbonne Bed — King',
    score: '5.0 / 5',
  },
  {
    id: 2,
    rating: 5,
    quote: '"As an interior architect, I specify Atelier Sommeil for clients who value joinery over flash. The white-glove assembly team was meticulous."',
    name: 'Henrik Lindqvist',
    product: 'The Lyon Oak Bed — Queen',
    score: '5.0 / 5',
  },
  {
    id: 3,
    rating: 5,
    quote: '"The Monaco hydraulic storage lifts effortlessly with one hand and looks indistinguishable from a bespoke designer platform bed."',
    name: 'Nadia Al-Mansoor',
    product: 'The Monaco Bed — King',
    score: '5.0 / 5',
  },
];

const Stars = ({ count }) => (
  <div className="flex gap-1 mb-5">
    {Array.from({ length: count }).map((_, i) => (
      <svg key={i} className="w-[14px] h-[14px]" viewBox="0 0 20 20" fill="#A58A65">
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
      </svg>
    ))}
  </div>
);

const Testimonials = () => (
  <section className="bg-[#EDE7DE] px-6 md:px-10 lg:px-16 py-24">
    <div className="max-w-screen-xl mx-auto">
      <div className="text-center mb-14">
        <p className="text-[10px] tracking-[0.24em] uppercase text-[#A58A65] mb-4 font-sans font-medium">Client Stories</p>
        <h2 className="font-serif text-[#252522] leading-tight" style={{ fontSize: 'clamp(1.98rem, 3.6vw, 2.88rem)' }}>
          Trusted by Architects &<br />Homeowners
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {reviews.map((r) => (
          <div key={r.id} className="bg-white border border-[#E2DDD7] px-7 py-7 flex flex-col justify-between">
            <div>
              <Stars count={r.rating} />
              <p className="text-[13px] text-[#252522] font-sans font-light leading-relaxed">{r.quote}</p>
            </div>
            <div className="mt-8 pt-5 border-t border-[#E2DDD7] flex items-end justify-between">
              <div>
                <p className="text-[14px] font-serif text-[#252522] leading-snug">{r.name}</p>
                <p className="text-[11px] text-[#77736C] font-sans font-light mt-0.5">{r.product}</p>
              </div>
              <p className="text-[12px] text-[#77736C] font-sans font-light shrink-0">{r.score}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Testimonials;

import React from 'react';

/* ── Hero Banner ── */
const AboutHero = () => (
  <div className="relative w-full overflow-hidden" style={{ height: '32vh', minHeight: '240px' }}>
    <div
      className="absolute inset-0 bg-cover bg-center"
      style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1565372195458-9de0b320ef04?q=80&w=2400&auto=format&fit=crop")' }}
    />
    <div className="absolute inset-0" style={{ background: 'rgba(20,18,15,0.48)' }} />
    <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6">
      <p className="text-[10px] tracking-[0.3em] uppercase text-white/60 mb-4 font-sans font-medium">
        Our Story
      </p>
      <h1 className="font-serif text-white leading-tight" style={{ fontSize: 'clamp(2.52rem, 5.4vw, 4.5rem)' }}>
        About MODO Mattress
      </h1>
    </div>
  </div>
);

/* ── Brand Story ── */
const BrandStory = () => (
  <section className="bg-[#F8F6F1] px-6 md:px-10 lg:px-16 py-24">
    <div className="max-w-screen-xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">

        {/* Left — text */}
        <div>
          <p className="text-[10px] tracking-[0.24em] uppercase text-[#A58A65] mb-4 font-sans font-medium">
            About Us — MODO Mattress
          </p>
          <h2 className="font-serif text-[#252522] leading-tight mb-8" style={{ fontSize: 'clamp(1.8rem, 3.15vw, 2.52rem)' }}>
            A Trusted Name in Sleep Since 2018
          </h2>

          <div className="space-y-6 text-[14px] text-[#4a4845] font-sans font-light leading-[1.85]">
            <p>
              Founded in 2018, MODO Mattress has established itself as a trusted name in the mattress manufacturing industry, dedicated to delivering superior comfort, exceptional quality, and innovative sleep solutions.
            </p>
            <p>
              Driven by strong leadership, strategic vision, and a commitment to excellence, MODO continues to grow with a focus on customer satisfaction, product innovation, and long-term success.
            </p>
            <p>
              At MODO, we believe that quality sleep is the foundation of a better life. We are committed to manufacturing premium-quality mattresses using carefully selected materials and advanced manufacturing techniques. Our focus on quality, durability, comfort, and sustainable innovation has strengthened our brand identity and positioned MODO for growth in the global mattress market.
            </p>
            <p>
              With a passion for excellence and a customer-first approach, MODO continues to redefine the standards of modern sleep comfort.
            </p>
          </div>

          {/* Vision & Mission */}
          <div className="mt-12 space-y-8">
            <div>
              <hr className="border-[#DDD8D0] mb-7" />
              <h3 className="text-[16px] font-serif text-[#252522] mb-3">Our Vision</h3>
              <p className="text-[13px] text-[#77736C] font-sans font-light leading-relaxed">
                To become a leading and globally recognized mattress brand by delivering world-class sleep solutions through innovation, uncompromising quality, and exceptional comfort.
              </p>
            </div>
            <div>
              <hr className="border-[#DDD8D0] mb-7" />
              <h3 className="text-[16px] font-serif text-[#252522] mb-3">Our Mission</h3>
              <p className="text-[13px] text-[#77736C] font-sans font-light leading-relaxed">
                To enhance the quality of sleep and everyday living by manufacturing premium mattresses that combine comfort, durability, innovation, and value.
              </p>
            </div>
          </div>
        </div>

        {/* Right — image */}
        <div className="flex flex-col gap-5">
          <div className="overflow-hidden bg-[#EDE7DE]" style={{ aspectRatio: '3/4' }}>
            <img
              src="https://images.unsplash.com/photo-1631049307264-da0ec9d70304?q=80&w=1200&auto=format&fit=crop"
              alt="MODO Mattress workshop"
              className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-700 ease-out"
              loading="lazy"
            />
          </div>
          <p className="text-[11px] text-[#77736C] font-sans font-light">
            Our workshop — where every mattress begins its journey.
          </p>
        </div>

      </div>
    </div>
  </section>
);

/* ── Stats bar ── */
const stats = [
  { value: '2018', label: 'Founded' },
  { value: '50K+', label: 'Mattresses Delivered' },
  { value: '15 yr', label: 'Quality Warranty' },
  { value: '100%', label: 'FSC Certified Materials' },
];

const StatsBar = () => (
  <section className="bg-[#252522] px-6 md:px-10 lg:px-16 py-16">
    <div className="max-w-screen-xl mx-auto">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
        {stats.map((s) => (
          <div key={s.label} className="text-center md:text-left">
            <p className="font-serif text-white leading-none mb-2" style={{ fontSize: 'clamp(1.8rem, 3.6vw, 2.7rem)' }}>
              {s.value}
            </p>
            <p className="text-[11px] text-white/50 font-sans font-light tracking-[0.14em] uppercase">{s.label}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

/* ── Manufacturing process ── */
const steps = [
  {
    num: '01',
    title: 'Material Selection',
    body: 'We source only FSC-certified hardwoods, natural latex, and Belgian-woven fabrics. Every raw material passes our tactile and durability benchmarks before entering production.',
  },
  {
    num: '02',
    title: 'Precision Engineering',
    body: 'Our cabinetmakers mill each component to sub-millimetre tolerances. Mortise-and-tenon joinery ensures structural integrity that lasts decades, not years.',
  },
  {
    num: '03',
    title: 'Hand Upholstery',
    body: 'Master upholsterers hand-pleat natural Belgian linen over breathable wool batting layers, creating a surface that is as beautiful as it is comfortable.',
  },
  {
    num: '04',
    title: 'Quality Inspection',
    body: 'Every unit undergoes a 48-point quality check — from corner-joint stress tests to fabric tension measurement — before it earns the MODO mark.',
  },
];

const ManufacturingProcess = () => (
  <section className="bg-[#EDE7DE] px-6 md:px-10 lg:px-16 py-24">
    <div className="max-w-screen-xl mx-auto">
      <div className="mb-14">
        <p className="text-[10px] tracking-[0.24em] uppercase text-[#A58A65] mb-4 font-sans font-medium">How We Build</p>
        <h2 className="font-serif text-[#252522] leading-tight" style={{ fontSize: 'clamp(1.8rem, 3.15vw, 2.52rem)' }}>
          Our Manufacturing Process
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {steps.map((step) => (
          <div key={step.num} className="flex flex-col">
            <p className="font-serif text-[#A58A65] text-5xl leading-none mb-5 opacity-60">{step.num}</p>
            <hr className="border-[#C8BFB4] mb-5" />
            <h3 className="text-[15px] font-serif text-[#252522] mb-3">{step.title}</h3>
            <p className="text-[13px] text-[#77736C] font-sans font-light leading-relaxed">{step.body}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

/* ── Quality Standards ── */
const qualities = [
  { title: 'Premium Raw Materials', body: 'Every fibre, foam layer, and frame component meets our strict sourcing criteria for sustainability and longevity.' },
  { title: 'Advanced Manufacturing', body: 'CNC precision milling combined with hand-finishing ensures tolerances that mass production simply cannot achieve.' },
  { title: 'Ergonomic Design', body: 'Each mattress profile is shaped around human sleep posture — spinal alignment is engineered in, not an afterthought.' },
  { title: 'Sustainable Innovation', body: 'We continually invest in low-emission production methods and recyclable packaging without compromising on quality.' },
  { title: 'Customer-First Culture', body: 'From bespoke consultation to white-glove delivery, every touchpoint is designed around your comfort and confidence.' },
  { title: 'Global Standards', body: 'MODO products are manufactured to international quality frameworks, positioning us for recognition in markets worldwide.' },
];

const QualityStandards = () => (
  <section className="bg-[#F8F6F1] px-6 md:px-10 lg:px-16 py-24">
    <div className="max-w-screen-xl mx-auto">
      <div className="mb-14">
        <p className="text-[10px] tracking-[0.24em] uppercase text-[#A58A65] mb-4 font-sans font-medium">Our Standards</p>
        <h2 className="font-serif text-[#252522] leading-tight" style={{ fontSize: 'clamp(1.8rem, 3.15vw, 2.52rem)' }}>
          Quality at Every Layer
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-14 gap-y-10">
        {qualities.map((q) => (
          <div key={q.title}>
            <div className="w-8 h-px bg-[#A58A65] mb-5" />
            <h3 className="text-[15px] font-serif text-[#252522] mb-2">{q.title}</h3>
            <p className="text-[13px] text-[#77736C] font-sans font-light leading-relaxed">{q.body}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

/* ── Workshop photography ── */
const WorkshopGallery = () => (
  <section className="bg-[#EDE7DE] px-6 md:px-10 lg:px-16 py-24">
    <div className="max-w-screen-xl mx-auto">
      <div className="mb-12">
        <p className="text-[10px] tracking-[0.24em] uppercase text-[#A58A65] mb-4 font-sans font-medium">Inside Our Atelier</p>
        <h2 className="font-serif text-[#252522] leading-tight" style={{ fontSize: 'clamp(1.8rem, 3.15vw, 2.52rem)' }}>
          Where Every Piece is Born
        </h2>
      </div>

      {/* Asymmetric grid */}
      <div className="grid grid-cols-12 gap-5">
        {/* Large left */}
        <div className="col-span-12 md:col-span-7 overflow-hidden bg-[#D9D2C8]" style={{ aspectRatio: '16/10' }}>
          <img
            src="https://images.unsplash.com/photo-1588046130717-0eb0c9a3ba15?q=80&w=1600&auto=format&fit=crop"
            alt="Workshop craftsmanship"
            className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-700 ease-out"
            loading="lazy"
          />
        </div>
        {/* Right stack */}
        <div className="col-span-12 md:col-span-5 flex flex-col gap-5">
          <div className="overflow-hidden bg-[#D9D2C8] flex-1" style={{ minHeight: '180px' }}>
            <img
              src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=900&auto=format&fit=crop"
              alt="Material detail"
              className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-700 ease-out"
              loading="lazy"
            />
          </div>
          <div className="overflow-hidden bg-[#D9D2C8] flex-1" style={{ minHeight: '180px' }}>
            <img
              src="https://images.unsplash.com/photo-1565372195458-9de0b320ef04?q=80&w=900&auto=format&fit=crop"
              alt="Precision joinery"
              className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-700 ease-out"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </div>
  </section>
);

/* ── Why trust us ── */
const TrustSection = () => (
  <section className="bg-[#F8F6F1] px-6 md:px-10 lg:px-16 py-24">
    <div className="max-w-screen-xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div>
          <p className="text-[10px] tracking-[0.24em] uppercase text-[#A58A65] mb-4 font-sans font-medium">Why Customers Trust Us</p>
          <h2 className="font-serif text-[#252522] leading-tight mb-6" style={{ fontSize: 'clamp(1.8rem, 3.15vw, 2.52rem)' }}>
            Excellence That Speaks for Itself
          </h2>
          <p className="text-[14px] text-[#77736C] font-sans font-light leading-relaxed mb-10 max-w-md">
            Since 2018, thousands of homeowners, interior designers, and hospitality professionals have trusted MODO to deliver mattresses that perform night after night. Our growth is built entirely on word of mouth, repeat orders, and a commitment that never wavers.
          </p>
          <div className="grid grid-cols-2 gap-8">
            {[
              { value: '4.9★', label: 'Average customer rating' },
              { value: '98%', label: 'On-time delivery rate' },
              { value: '3 days', label: 'Average delivery window' },
              { value: '0 returns', label: 'Structural warranty claims' },
            ].map((item) => (
              <div key={item.label}>
                <p className="text-2xl font-serif text-[#252522] mb-1">{item.value}</p>
                <p className="text-[11px] text-[#77736C] font-sans font-light tracking-wide">{item.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="overflow-hidden bg-[#EDE7DE]" style={{ aspectRatio: '4/3' }}>
          <img
            src="https://images.unsplash.com/photo-1540518614846-7eded433c457?q=80&w=1400&auto=format&fit=crop"
            alt="A MODO bedroom"
            className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-700 ease-out"
            loading="lazy"
          />
        </div>
      </div>
    </div>
  </section>
);

/* ── Sustainability ── */
const SustainabilitySection = () => (
  <section className="bg-[#EDE7DE] px-6 md:px-10 lg:px-16 py-24">
    <div className="max-w-screen-xl mx-auto">
      <div className="mb-14">
        <p className="text-[10px] tracking-[0.24em] uppercase text-[#A58A65] mb-4 font-sans font-medium">Our Commitment</p>
        <h2 className="font-serif text-[#252522] leading-tight" style={{ fontSize: 'clamp(1.8rem, 3.15vw, 2.52rem)' }}>
          Sustainable, Responsible Manufacturing
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
        <div>
          <div className="w-12 h-12 bg-[#A58A65] rounded-full flex items-center justify-center mb-5">
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" strokeWidth={1.6} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 3c7.732 0 10.5 7.5 10.5 7.5S19.732 18 12 18 1.5 10.5 1.5 10.5 4.268 3 12 3z" />
            </svg>
          </div>
          <h3 className="text-[16px] font-serif text-[#252522] mb-3">Ethical Sourcing</h3>
          <p className="text-[13px] text-[#77736C] font-sans font-light leading-relaxed">
            All natural latex is sourced from certified sustainable plantations. We maintain direct relationships with our suppliers to ensure fair-trade practices.
          </p>
        </div>

        <div>
          <div className="w-12 h-12 bg-[#A58A65] rounded-full flex items-center justify-center mb-5">
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" strokeWidth={1.6} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <h3 className="text-[16px] font-serif text-[#252522] mb-3">Low-Impact Production</h3>
          <p className="text-[13px] text-[#77736C] font-sans font-light leading-relaxed">
            Our manufacturing process minimizes waste and reduces water usage. We use solar power for 40% of our facility's energy needs.
          </p>
        </div>

        <div>
          <div className="w-12 h-12 bg-[#A58A65] rounded-full flex items-center justify-center mb-5">
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" strokeWidth={1.6} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
          </div>
          <h3 className="text-[16px] font-serif text-[#252522] mb-3">Circular Economy</h3>
          <p className="text-[13px] text-[#77736C] font-sans font-light leading-relaxed">
            Our packaging is 100% recyclable. We've established a mattress take-back program to ensure end-of-life materials are responsibly managed.
          </p>
        </div>
      </div>
    </div>
  </section>
);

/* ── Team Section ── */
const TeamSection = () => (
  <section className="bg-[#F8F6F1] px-6 md:px-10 lg:px-16 py-24">
    <div className="max-w-screen-xl mx-auto">
      <div className="mb-14">
        <p className="text-[10px] tracking-[0.24em] uppercase text-[#A58A65] mb-4 font-sans font-medium">Our People</p>
        <h2 className="font-serif text-[#252522] leading-tight" style={{ fontSize: 'clamp(1.8rem, 3.15vw, 2.52rem)' }}>
          Passion for Sleep, Expertise in Craft
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {[
          {
            role: 'Founder & CEO',
            desc: 'Visionary leader with 20+ years in luxury furniture design. Established MODO with a singular mission: democratize premium sleep.',
          },
          {
            role: 'Head of Manufacturing',
            desc: 'Master craftsman trained in European joinery. Oversees every detail from raw material inspection to final quality assurance.',
          },
          {
            role: 'Sleep Consultant Lead',
            desc: 'Sleep science specialist. Personally helps customers find their perfect firmness and size to ensure long-term satisfaction.',
          },
        ].map((member) => (
          <div key={member.role} className="bg-white border border-[#E2DDD7] p-8">
            <div className="w-16 h-16 bg-[#EDE7DE] rounded-full mb-6" />
            <h3 className="text-[14px] font-serif text-[#252522] mb-2">{member.role}</h3>
            <p className="text-[13px] text-[#77736C] font-sans font-light leading-relaxed">{member.desc}</p>
          </div>
        ))}
      </div>

      <div className="mt-12 bg-white border border-[#E2DDD7] p-8">
        <p className="text-[13px] text-[#77736C] font-sans font-light leading-relaxed max-w-3xl">
          Our team spans design, engineering, materials science, logistics, and customer care. We hire for passion first — people who genuinely believe that sleep changes lives. 
          Every team member receives ongoing training in sleep science, ergonomics, and customer success.
        </p>
      </div>
    </div>
  </section>
);

/* ── Recognition ── */
const RecognitionSection = () => (
  <section className="bg-[#EDE7DE] px-6 md:px-10 lg:px-16 py-24">
    <div className="max-w-screen-xl mx-auto">
      <div className="mb-14">
        <p className="text-[10px] tracking-[0.24em] uppercase text-[#A58A65] mb-4 font-sans font-medium">Recognition</p>
        <h2 className="font-serif text-[#252522] leading-tight" style={{ fontSize: 'clamp(1.8rem, 3.15vw, 2.52rem)' }}>
          Awards & Industry Recognition
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {[
          { year: '2023', award: 'Best Premium Mattress Brand', org: 'Sleep Excellence Awards' },
          { year: '2023', award: 'Sustainable Manufacturing Award', org: 'Green Business Forum' },
          { year: '2022', award: 'Customer Choice Award', org: 'Indian Mattress Association' },
          { year: '2021', award: 'Innovation in Sleep Technology', org: 'Design & Innovation Summit' },
        ].map((item) => (
          <div key={item.award} className="border-b border-[#DDD8D0] pb-6">
            <p className="text-[12px] text-[#A58A65] font-sans font-medium mb-1">{item.year}</p>
            <h3 className="text-[15px] font-serif text-[#252522] mb-1">{item.award}</h3>
            <p className="text-[12px] text-[#77736C] font-sans font-light">{item.org}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

/* ── Join Us ── */
const JoinSection = () => (
  <section className="bg-[#F8F6F1] px-6 md:px-10 lg:px-16 py-24">
    <div className="max-w-screen-xl mx-auto text-center max-w-2xl mx-auto">
      <p className="text-[10px] tracking-[0.24em] uppercase text-[#A58A65] mb-4 font-sans font-medium">Interested?</p>
      <h2 className="font-serif text-[#252522] leading-tight mb-6" style={{ fontSize: 'clamp(1.6rem, 2.8vw, 2.2rem)' }}>
        Join the MODO Community
      </h2>
      <p className="text-[13px] text-[#77736C] font-sans font-light leading-relaxed mb-8">
        Follow our journey on social media for new collections, design insights, and sleep tips from our team. We're always here to help you sleep better.
      </p>
      <div className="flex flex-wrap justify-center gap-3">
        {['Instagram', 'Facebook', 'LinkedIn'].map((social) => (
          <button
            key={social}
            className="border border-[#252522] text-[#252522] text-[10px] tracking-[0.16em] uppercase font-sans px-6 py-3 hover:bg-[#252522] hover:text-white transition-colors"
          >
            {social}
          </button>
        ))}
      </div>
    </div>
  </section>
);

/* ── Page assembly ── */
const AboutUs = () => (
  <div>
    <AboutHero />
    <BrandStory />
    <StatsBar />
    <ManufacturingProcess />
    <QualityStandards />
    <WorkshopGallery />
    <TrustSection />
    <SustainabilitySection />
    <TeamSection />
    <RecognitionSection />
    <JoinSection />
  </div>
);

export default AboutUs;

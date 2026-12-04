import React, { useState } from 'react';
import { getSetting } from './AdminPanel';

/* ─────────────────────────────────────────
   CONTACT HEADER
───────────────────────────────────────── */
const ContactHeader = () => (
  <section className="bg-[#F8F6F1] px-6 md:px-10 lg:px-16 pt-10 pb-6">
    <div className="max-w-screen-xl mx-auto">
      <p className="text-[10px] tracking-[0.28em] uppercase text-[#A58A65] font-sans font-medium mb-2">Get in Touch</p>
      <h1 className="font-serif text-[#252522] leading-tight" style={{ fontSize: 'clamp(1.8rem, 3vw, 2.5rem)' }}>
        Contact Us
      </h1>
      <p className="text-[13px] text-[#77736C] font-sans font-light mt-3 max-w-2xl">
        Have questions about our products or need personalized sleep consultation? Reach out to us — we're here to help.
      </p>
    </div>
  </section>
);

/* ─────────────────────────────────────────
   CONTACT INFO CARDS
───────────────────────────────────────── */
const ContactInfo = () => {
  const wp = getSetting('whatsappNumber') || '919876543210';

  return (
    <section className="bg-[#F8F6F1] px-6 md:px-10 lg:px-16 py-10">
      <div className="max-w-screen-xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">

          {/* Phone */}
          <div className="bg-white border border-[#E2DDD7] px-5 py-6">
            <div className="w-8 h-8 bg-[#F8F6F1] border border-[#E2DDD7] flex items-center justify-center mb-3">
              <svg className="w-4 h-4" fill="none" stroke="#A58A65" strokeWidth={1.6} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
              </svg>
            </div>
            <p className="text-[9px] tracking-[0.2em] uppercase text-[#A58A65] font-sans font-medium mb-2">Phone</p>
            <p className="text-[12px] text-[#252522] font-sans font-light">+91 98765 43210</p>
            <p className="text-[10px] text-[#77736C] font-sans font-light mt-1">Mon–Sat, 9am–7pm</p>
          </div>

          {/* Email */}
          <div className="bg-white border border-[#E2DDD7] px-5 py-6">
            <div className="w-8 h-8 bg-[#F8F6F1] border border-[#E2DDD7] flex items-center justify-center mb-3">
              <svg className="w-4 h-4" fill="none" stroke="#A58A65" strokeWidth={1.6} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
              </svg>
            </div>
            <p className="text-[9px] tracking-[0.2em] uppercase text-[#A58A65] font-sans font-medium mb-2">Email</p>
            <p className="text-[12px] text-[#252522] font-sans font-light break-all">hello@modo.com</p>
            <p className="text-[10px] text-[#77736C] font-sans font-light mt-1">24-hr response</p>
          </div>

          {/* Location */}
          <div className="bg-white border border-[#E2DDD7] px-5 py-6">
            <div className="w-8 h-8 bg-[#F8F6F1] border border-[#E2DDD7] flex items-center justify-center mb-3">
              <svg className="w-4 h-4" fill="none" stroke="#A58A65" strokeWidth={1.6} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
              </svg>
            </div>
            <p className="text-[9px] tracking-[0.2em] uppercase text-[#A58A65] font-sans font-medium mb-2">Location</p>
            <p className="text-[12px] text-[#252522] font-sans font-light">Kerala, India</p>
            <p className="text-[10px] text-[#77736C] font-sans font-light mt-1">By appointment</p>
          </div>

          {/* WhatsApp */}
          <div className="bg-[#25D366] px-5 py-6 flex flex-col justify-between">
            <div>
              <div className="w-8 h-8 bg-white/20 flex items-center justify-center mb-3">
                <svg className="w-4 h-4" fill="white" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
              </div>
              <p className="text-[9px] tracking-[0.2em] uppercase text-white font-sans font-medium mb-2">WhatsApp</p>
              <p className="text-[11px] text-white font-sans font-light">Instant response</p>
            </div>
            <a
              href={`https://wa.me/${wp}`}
              target="_blank"
              rel="noreferrer"
              className="text-[9px] tracking-[0.14em] uppercase font-sans font-medium text-white hover:underline mt-2"
            >
              Chat Now →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

/* ─────────────────────────────────────────
   MAP SECTION
───────────────────────────────────────── */
const MapSection = () => (
  <section className="bg-white px-6 md:px-10 lg:px-16 py-10">
    <div className="max-w-screen-xl mx-auto">
      <div className="bg-[#E8DDD7] border border-[#E2DDD7] overflow-hidden" style={{ height: '400px' }}>
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3932.6937346556253!2d76.26869072398257!3d10.033388872871702!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b080d5c5c5c5c5d%3A0x1234567890abcdef!2sKerala!5e0!3m2!1sen!2sin!4v1234567890123"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="MODO Location"
        />
      </div>
    </div>
  </section>
);

/* ─────────────────────────────────────────
   CONTACT FORM
───────────────────────────────────────── */
const ContactForm = () => {
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
  const [sent, setSent] = useState(false);
  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = e => {
    e.preventDefault();
    const subject = encodeURIComponent(form.subject || 'Website enquiry');
    const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone || 'Not provided'}\n\n${form.message}`);
    window.location.href = `mailto:hello@modomattress.com?subject=${subject}&body=${body}`;
    setSent(true);
  };

  const cls = "w-full bg-white border border-[#DDD8D0] px-4 py-3 text-[13px] font-sans text-[#252522] placeholder-[#B0A99F] outline-none focus:border-[#A58A65] transition-colors font-light";

  return (
    <section className="bg-[#EDE7DE] px-6 md:px-10 lg:px-16 py-20">
      <div className="max-w-screen-xl mx-auto">
        <div className="max-w-2xl">
          <p className="text-[10px] tracking-[0.24em] uppercase text-[#A58A65] mb-3 font-sans font-medium">Send a Message</p>
          <h2 className="font-serif text-[#252522] leading-tight mb-8" style={{ fontSize: 'clamp(1.6rem, 2.8vw, 2.2rem)' }}>
            How Can We Help?
          </h2>

          {sent ? (
            <div className="bg-white border border-[#E2DDD7] px-8 py-10 text-center">
              <p className="font-serif text-[#252522] text-lg mb-2">Your email app should open</p>
              <p className="text-[13px] text-[#77736C] font-sans font-light leading-relaxed">
                Review and send in your email app. If it didn't open, email{' '}
                <a className="underline" href="mailto:hello@modomattress.com">hello@modomattress.com</a>
              </p>
              <button onClick={() => setSent(false)} className="mt-5 text-[10px] tracking-[0.2em] uppercase text-[#A58A65] hover:text-[#252522] font-sans font-medium transition-colors">
                Edit message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] tracking-[0.16em] uppercase text-[#77736C] font-sans mb-1.5">Full Name *</label>
                  <input type="text" name="name" required value={form.name} onChange={handleChange} placeholder="Your name" className={cls} />
                </div>
                <div>
                  <label className="block text-[10px] tracking-[0.16em] uppercase text-[#77736C] font-sans mb-1.5">Email *</label>
                  <input type="email" name="email" required value={form.email} onChange={handleChange} placeholder="you@example.com" className={cls} />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] tracking-[0.16em] uppercase text-[#77736C] font-sans mb-1.5">Phone</label>
                  <input type="tel" name="phone" value={form.phone} onChange={handleChange} placeholder="+91 98765 43210" className={cls} />
                </div>
                <div>
                  <label className="block text-[10px] tracking-[0.16em] uppercase text-[#77736C] font-sans mb-1.5">Subject</label>
                  <select name="subject" value={form.subject} onChange={handleChange} className={cls + ' cursor-pointer'}>
                    <option value="">Select a topic…</option>
                    <option>Product Enquiry</option>
                    <option>Get a Rate</option>
                    <option>Delivery & Shipping</option>
                    <option>Customisation Request</option>
                    <option>Warranty & After Care</option>
                    <option>Other</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-[10px] tracking-[0.16em] uppercase text-[#77736C] font-sans mb-1.5">Message *</label>
                <textarea name="message" required rows={4} value={form.message} onChange={handleChange}
                  placeholder="Tell us about the product you're interested in, preferred size, or any questions…"
                  className={cls + ' resize-none'} />
              </div>
              <button type="submit" className="self-start bg-[#252522] text-white text-[10px] tracking-[0.22em] uppercase font-sans px-10 py-4 hover:bg-[#3a3a36] transition-colors font-medium">
                Send Message
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};

/* ─────────────────────────────────────────
   FAQ STRIP
───────────────────────────────────────── */
const faqs = [
  { q: 'How long does delivery take?',          a: 'Standard delivery is 3–5 business days. White-glove in-room assembly is available and scheduled to your calendar.' },
  { q: 'Can I customise dimensions or fabric?', a: 'Yes. All beds are made to order. Contact our team to discuss bespoke sizing and fabric options.' },
  { q: 'How do I get a rate / price?',          a: 'Click the "Get Rate" button on any product or message us on WhatsApp — we respond instantly with pricing.' },
  { q: 'What is the warranty?',                 a: 'All frames carry a 15-year structural warranty. Mattresses carry a 10-year comfort warranty.' },
];

const FAQStrip = () => {
  const [openIdx, setOpenIdx] = useState(null);
  return (
    <section className="bg-[#F8F6F1] px-6 md:px-10 lg:px-16 py-20">
      <div className="max-w-screen-xl mx-auto max-w-3xl">
        <p className="text-[10px] tracking-[0.24em] uppercase text-[#A58A65] mb-3 font-sans font-medium text-center">Common Questions</p>
        <h2 className="font-serif text-[#252522] leading-tight mb-12 text-center" style={{ fontSize: 'clamp(1.5rem, 2.5vw, 2rem)' }}>
          Frequently Asked
        </h2>
        <div className="space-y-0 max-w-2xl mx-auto">
          {faqs.map((faq, i) => (
            <div key={i} className="border-b border-[#DDD8D0]">
              <button onClick={() => setOpenIdx(openIdx === i ? null : i)}
                className="w-full flex items-center justify-between py-5 text-left gap-6">
                <span className="text-[14px] font-serif text-[#252522]">{faq.q}</span>
                <span className="text-[#77736C] text-lg shrink-0 transition-transform duration-200"
                  style={{ transform: openIdx === i ? 'rotate(45deg)' : 'rotate(0deg)' }}>+</span>
              </button>
              {openIdx === i && (
                <p className="text-[13px] text-[#77736C] font-sans font-light leading-relaxed pb-5">{faq.a}</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ─────────────────────────────────────────
   PAGE ASSEMBLY
───────────────────────────────────────── */
const ContactPage = () => (
  <div>
    <ContactHeader />
    <ContactInfo />
    <MapSection />
    <ContactForm />
    <FAQStrip />
  </div>
);

export default ContactPage;

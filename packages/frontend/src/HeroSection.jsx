import React, { useState, useEffect } from 'react';

const NAV_LINKS = ['Mattresses', 'Collections', 'Contact'];
const NAV_ROUTES = { Mattresses: 'mattresses', Collections: 'collections', Contact: 'contact' };

const HeroSection = ({ onNavigate }) => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      {/* ── Sticky Nav ── */}
      <nav
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
        style={{
          backgroundColor: scrolled ? 'rgba(255,255,255,0.97)' : 'rgba(255,255,255,1)',
          borderBottom: 'none',
          backdropFilter: scrolled ? 'blur(8px)' : 'none',
        }}
      >
        <div className="max-w-screen-xl mx-auto px-6 md:px-10 lg:px-16 h-[84px] flex items-center justify-between">

          {/* Logo */}
          <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="flex-shrink-0 select-none" aria-label="Atelier Sommeil home">
            <img src="/logo.png" alt="Atelier Sommeil" className="h-16 w-auto object-contain" />
          </button>

          {/* Desktop links */}
          <div className="hidden lg:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <button
                key={link}
                onClick={() => NAV_ROUTES[link] ? onNavigate(NAV_ROUTES[link]) : null}
                className="text-[12px] tracking-[0.14em] uppercase font-sans text-[#77736C] hover:text-[#252522] transition-colors duration-200"
                style={{ cursor: NAV_ROUTES[link] ? 'pointer' : 'default' }}
              >
                {link}
              </button>
            ))}
            <button
              onClick={() => onNavigate && onNavigate('about')}
              className="text-[12px] tracking-[0.14em] uppercase font-sans text-[#77736C] hover:text-[#252522] transition-colors duration-200"
            >
              About Us
            </button>
          </div>

          {/* Mobile hamburger */}
          <div className="flex items-center">
            <button
              className="lg:hidden text-[#252522]"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Menu"
              aria-expanded={menuOpen}
              aria-controls="home-mobile-navigation"
            >
              {menuOpen ? (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Mobile drawer */}
        {menuOpen && (
          <div id="home-mobile-navigation" className="lg:hidden bg-white px-6 pb-6 pt-4">
            {NAV_LINKS.map((link) => (
              <button
                key={link}
                onClick={() => { if (NAV_ROUTES[link]) onNavigate(NAV_ROUTES[link]); setMenuOpen(false); }}
                className="block w-full text-left py-3 text-xs font-sans tracking-[0.1em] uppercase text-[#77736C] hover:text-[#252522] transition-colors border-b border-[#F0EDE8] last:border-0"
              >
                {link}
              </button>
            ))}
            <button
              onClick={() => { onNavigate?.('about'); setMenuOpen(false); }}
              className="block w-full text-left py-3 text-xs font-sans tracking-[0.1em] uppercase text-[#77736C] hover:text-[#252522] transition-colors"
            >
              About Us
            </button>
          </div>
        )}
      </nav>

      {/* ── Hero ── */}
      <div className="relative w-full" style={{ height: '100vh', minHeight: 'min(600px, 100svh)' }}>
        {/* Background */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: 'url("/herosction.jpeg")' }}
        />
        {/* Gradient overlay — left-heavy for text legibility */}
        <div className="absolute inset-0" style={{ background: 'linear-gradient(90deg, rgba(20,18,15,0.62) 0%, rgba(20,18,15,0.28) 55%, rgba(20,18,15,0.08) 100%)' }} />

        {/* Content */}
        <div className="relative z-10 h-full flex items-center pt-16 sm:pt-0">
          <div className="max-w-screen-xl mx-auto px-5 sm:px-6 md:px-10 lg:px-16 w-full">
            <div className="max-w-2xl">
              <p className="text-white/70 text-[10px] sm:text-[11px] tracking-[0.28em] sm:tracking-[0.32em] uppercase font-sans mb-4 sm:mb-6">
                Exceptional Comfort. Timeless Design.
              </p>
              <h1 className="font-serif text-white leading-[1.05] mb-5 sm:mb-7"
                  style={{ fontSize: 'clamp(1.5rem, 3.5vw, 3rem)' }}>
                Sleep Better.<br />Live Beautifully.
              </h1>
              <p className="text-white/80 font-sans font-light text-[12px] sm:text-[13px] leading-relaxed mb-8 sm:mb-10 max-w-lg">
                Discover thoughtfully crafted beds designed to transform your bedroom into a sanctuary of comfort and elegance.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
                <button onClick={() => onNavigate('collections')} className="bg-white text-[#252522] text-[9px] sm:text-[10px] tracking-[0.18em] uppercase font-sans px-4 sm:px-7 py-3 sm:py-3.5 hover:bg-[#F8F6F1] transition-colors font-medium text-center sm:whitespace-nowrap">
                  Explore Our Collection
                </button>
                <button onClick={() => onNavigate('about')} className="border border-white/70 text-white text-[9px] sm:text-[10px] tracking-[0.18em] uppercase font-sans px-4 sm:px-7 py-3 sm:py-3.5 hover:bg-white/10 transition-colors font-medium text-center sm:whitespace-nowrap">
                  Discover Our Craftsmanship
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll hint */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50">
          <div className="w-px h-10 bg-white animate-pulse" />
        </div>
      </div>
    </>
  );
};

export default HeroSection;


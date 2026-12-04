import { useState } from 'react'
import React from 'react'
import HeroSection from './HeroSection'
import FeaturedCollections from './FeaturedCollections'
import BestsellingBeds from './BestsellingBeds'
import WhyChooseUs from './WhyChooseUs'
import Testimonials from './Testimonials'
import FooterCTA from './FooterCTA'
import AboutUs from './AboutUs'
import MattressPage from './MattressPage'
import CollectionsPage from './CollectionsPage'
import ContactPage from './ContactPage'
import ProductDetail from './ProductDetail'
import AdminPanel from './AdminPanel'
import AdminDashboard from './AdminDashboard'

function App() {
  const [page, setPage] = useState('home')
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [showAdmin, setShowAdmin] = useState(false)
  
  // Check if URL is /admin
  React.useEffect(() => {
    const checkAdminRoute = () => {
      if (window.location.pathname === '/admin' || window.location.hash === '#admin') {
        setShowAdmin(true);
        setPage('admin');
      }
    };
    checkAdminRoute();
    window.addEventListener('hashchange', checkAdminRoute);
    return () => window.removeEventListener('hashchange', checkAdminRoute);
  }, []);
  
  const navigateTo = (nextPage) => {
    if (nextPage === 'admin') {
      window.location.hash = '#admin';
      setShowAdmin(true);
      setPage('admin');
    } else {
      setPage(nextPage);
      if (nextPage !== 'product') setSelectedProduct(null);
      window.location.hash = '';
    }
  }

  const openProduct = (product) => {
    setSelectedProduct(product)
    setPage('product')
    window.scrollTo(0, 0)
  }

  const goBack = () => {
    const previousPage = selectedProduct?._from || 'collections'
    setSelectedProduct(null)
    setPage(previousPage)
  }

  return (
    <div>
      {page === 'home' && (
        <>
          <HeroSection onNavigate={navigateTo} />
          <FeaturedCollections onNavigate={navigateTo} />
          <BestsellingBeds onNavigate={navigateTo} onViewProduct={(p) => openProduct({ ...p, _from: 'home' })} />
          <WhyChooseUs />
          <Testimonials />
          <FooterCTA />
        </>
      )}
      {page === 'about' && (
        <>
          <InnerNav onNavigate={navigateTo} activePage="about" />
          <div style={{ paddingTop: '84px' }}><AboutUs /></div>
          <FooterCTA />
        </>
      )}
      {page === 'mattresses' && (
        <>
          <InnerNav onNavigate={navigateTo} activePage="mattresses" />
          <div style={{ paddingTop: '84px' }}>
            <MattressPage onViewProduct={(p) => openProduct({ ...p, _from: 'mattresses' })} />
          </div>
          <FooterCTA />
        </>
      )}
      {page === 'collections' && (
        <>
          <InnerNav onNavigate={navigateTo} activePage="collections" />
          <div style={{ paddingTop: '84px' }}>
            <CollectionsPage onViewProduct={(p) => openProduct({ ...p, _from: 'collections' })} />
          </div>
          <FooterCTA />
        </>
      )}
      {page === 'product' && selectedProduct && (
        <>
          <InnerNav onNavigate={navigateTo} activePage="product" />
          <div style={{ paddingTop: '84px' }}>
            <ProductDetail product={selectedProduct} onBack={goBack} onNavigate={navigateTo} />
          </div>
          <FooterCTA />
        </>
      )}
      {page === 'contact' && (
        <>
          <InnerNav onNavigate={navigateTo} activePage="contact" />
          <div style={{ paddingTop: '84px' }}><ContactPage /></div>
          <FooterCTA />
        </>
      )}
      {/* Admin Dashboard - Full Page Route */}
      {(showAdmin || page === 'admin') && (
        <AdminDashboard 
          onClose={() => { 
            setShowAdmin(false); 
            setPage('home');
            window.location.hash = '';
          }} 
        />
      )}
      
      {/* Floating Admin Button - Hidden on admin page */}
      {page !== 'admin' && !showAdmin && (
        <button
          onClick={() => navigateTo('admin')}
          className="fixed bottom-6 right-6 z-40 bg-[#252522] text-white p-3 rounded-full shadow-lg hover:bg-[#3a3a36] transition-all"
          aria-label="Open Admin Panel"
          title="Admin Panel"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
        </button>
      )}
    </div>
  )
}

/* ── Shared inner-page nav ── */
function InnerNav({ onNavigate, activePage }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])


  // Scroll to top when page mounts
  React.useEffect(() => {
    window.scrollTo(0, 0)
  }, [activePage])

  const links = [
    { label: 'Mattresses',  page: 'mattresses' },
    { label: 'Collections', page: 'collections' },
    { label: 'About Us',    page: 'about' },
    { label: 'Contact',     page: 'contact' },
  ]

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        backgroundColor: scrolled ? 'rgba(255,255,255,0.97)' : 'rgba(255,255,255,1)',
        borderBottom: 'none',
        backdropFilter: scrolled ? 'blur(8px)' : 'none',
      }}
    >
      <div className="max-w-screen-xl mx-auto px-6 md:px-10 lg:px-16 h-[84px] flex items-center justify-between">

        {/* Logo → home */}
        <button onClick={() => onNavigate('home')} className="flex-shrink-0" aria-label="Atelier Sommeil home">
          <img src="/logo.png" alt="Atelier Sommeil" className="h-16 w-auto object-contain" />
        </button>

        {/* Desktop links */}
        <div className="hidden lg:flex items-center gap-8">
          {links.map(({ label, page }) => (
            <button
              key={label}
              onClick={() => { onNavigate(page); setMenuOpen(false); }}
              className="text-[12px] tracking-[0.14em] uppercase font-sans transition-colors duration-200 hover:text-[#252522]"
              style={{
                color: activePage === page ? '#252522' : '#77736C',
                fontWeight: activePage === page ? '500' : '400',
              }}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Mobile hamburger */}
        <button
          className="lg:hidden text-[#252522]"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menu"
          aria-expanded={menuOpen}
          aria-controls="inner-mobile-navigation"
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

      {/* Mobile drawer */}
      {menuOpen && (
        <div id="inner-mobile-navigation" className="lg:hidden bg-white px-6 pb-6 pt-4">
          {links.map(({ label, page }) => (
            <button
              key={label}
              onClick={() => { onNavigate(page); setMenuOpen(false); }}
              className="block w-full text-left py-3 text-xs font-sans tracking-[0.1em] uppercase border-b border-[#F0EDE8] last:border-0 transition-colors"
              style={{
                color: activePage === page ? '#252522' : '#77736C',
                fontWeight: activePage === page ? '500' : '400',
              }}
            >
              {label}
            </button>
          ))}
        </div>
      )}
    </nav>
  )
}

export default App

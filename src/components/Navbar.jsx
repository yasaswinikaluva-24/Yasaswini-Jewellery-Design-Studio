import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { YasaswiniWordmark, YasaswiniMonogram } from './BrandMark';
import { LUXURY_EASE } from './MotionPrimitives';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Collections', href: '#collections' },
  { label: 'The Atelier', href: '#atelier' },
  { label: 'Our Story', href: '#story' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' }
];

export default function Navbar({ activeSection, onNavigate }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    if (!mobileOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  const handleLinkClick = (event, href) => {
    event.preventDefault();
    setMobileOpen(false);
    onNavigate(href);
  };

  return (
    <>
      <motion.header
        className={`site-header ${scrolled ? 'scrolled' : ''}`}
        initial={prefersReduced ? false : { y: -18, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.75, delay: 0.15, ease: LUXURY_EASE }}
      >
        <div className="header-inner">
          <a
            href="#home"
            className="wordmark"
            onClick={(e) => handleLinkClick(e, '#home')}
            aria-label="YASASWINI Fine Jewellery Studio Home"
          >
            <YasaswiniWordmark size="md" showSubtitle />
          </a>

          <nav className="desktop-nav" aria-label="Primary Navigation">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={`nav-link ${activeSection === item.href ? 'active' : ''}`}
                onClick={(e) => handleLinkClick(e, item.href)}
              >
                <span>{item.label}</span>
              </a>
            ))}
          </nav>

          <div className="header-actions">
            <a
              href="#atelier"
              className="header-connect-btn"
              onClick={(e) => handleLinkClick(e, '#atelier')}
            >
              <span>3D Ring Studio</span>
            </a>

            <button
              type="button"
              className="mobile-menu-btn"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
            >
              <Menu size={20} />
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.button
              type="button"
              className="mobile-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={() => setMobileOpen(false)}
              aria-label="Close navigation backdrop"
            />

            <motion.aside
              className="mobile-drawer open"
              role="dialog"
              aria-modal="true"
              initial={prefersReduced ? { opacity: 0 } : { x: '100%' }}
              animate={prefersReduced ? { opacity: 1 } : { x: 0 }}
              exit={prefersReduced ? { opacity: 0 } : { x: '100%' }}
              transition={{ duration: 0.42, ease: LUXURY_EASE }}
              aria-label="Mobile Menu"
            >
              <div className="mobile-drawer-top">
                <YasaswiniWordmark size="sm" showSubtitle />
                <button
                  type="button"
                  className="mobile-close-btn"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close navigation menu"
                >
                  <X size={19} />
                </button>
              </div>

              <nav className="mobile-nav-list" aria-label="Mobile Navigation">
                {NAV_LINKS.map((item, idx) => (
                  <motion.a
                    key={item.href}
                    href={item.href}
                    className={`mobile-nav-link ${activeSection === item.href ? 'active' : ''}`}
                    onClick={(e) => handleLinkClick(e, item.href)}
                    initial={prefersReduced ? false : { opacity: 0, x: 18 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: 0.08 + idx * 0.045, ease: LUXURY_EASE }}
                  >
                    <span className="mobile-nav-idx">0{idx + 1}</span>
                    <span>{item.label}</span>
                  </motion.a>
                ))}
              </nav>

              <div className="mobile-drawer-footer">
                <div className="mobile-drawer-crest">
                  <YasaswiniMonogram size={28} />
                  <span>&ldquo;Adorn yourself with stories, crafted in gold and dreams.&rdquo;</span>
                </div>
                <a
                  href="#contact"
                  className="btn-gold-solid mobile-connect"
                  onClick={(e) => handleLinkClick(e, '#contact')}
                >
                  <span>Private Inquiry</span>
                </a>
                <p>yasaswini.kaluva23@gmail.com</p>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Collections', href: '#collections' },
  { label: 'Model Showcase', href: '#model-showcase' },
  { label: 'Design Studio', href: '#design-studio' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' }
];

export default function Navbar({ activeSection, onNavigate }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleLinkClick = (event, href) => {
    event.preventDefault();
    setMobileOpen(false);
    onNavigate(href);
  };

  return (
    <>
      <header className={`site-header ${scrolled ? 'scrolled' : ''}`}>
        <div className="header-inner">
          <a
            href="#home"
            className="wordmark"
            onClick={(e) => handleLinkClick(e, '#home')}
            aria-label="YASASWINI Fine Jewellery Designer Home"
          >
            <span className="wordmark-title">YASASWINI</span>
            <span className="wordmark-sub">FINE JEWELLERY DESIGNER</span>
          </a>

          <nav className="desktop-nav" aria-label="Primary Navigation">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={`nav-link ${activeSection === item.href ? 'active' : ''}`}
                onClick={(e) => handleLinkClick(e, item.href)}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="header-actions">
            <a
              href="#contact"
              className="header-connect-btn"
              onClick={(e) => handleLinkClick(e, '#contact')}
            >
              Let&apos;s Connect
            </a>

            <button
              type="button"
              className="mobile-menu-btn"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
            >
              <Menu size={21} />
            </button>
          </div>
        </div>
      </header>

      <div className={`mobile-drawer ${mobileOpen ? 'open' : ''}`} aria-hidden={!mobileOpen}>
        <div className="mobile-drawer-top">
          <div className="wordmark">
            <span className="wordmark-title">YASASWINI</span>
            <span className="wordmark-sub">FINE JEWELLERY DESIGNER</span>
          </div>
          <button
            type="button"
            className="mobile-close-btn"
            onClick={() => setMobileOpen(false)}
            aria-label="Close navigation menu"
          >
            <X size={20} />
          </button>
        </div>

        <nav className="mobile-nav-list" aria-label="Mobile Navigation">
          {NAV_LINKS.map((item, idx) => (
            <a
              key={item.href}
              href={item.href}
              className={`mobile-nav-link ${activeSection === item.href ? 'active' : ''}`}
              onClick={(e) => handleLinkClick(e, item.href)}
            >
              <span className="mobile-nav-idx">0{idx + 1}</span>
              <span>{item.label}</span>
            </a>
          ))}
        </nav>

        <div className="mobile-drawer-footer">
          <a
            href="#contact"
            className="header-connect-btn mobile-connect"
            onClick={(e) => handleLinkClick(e, '#contact')}
          >
            Let&apos;s Connect
          </a>
          <p>yasaswini.kaluva23@gmail.com</p>
        </div>
      </div>

      {mobileOpen && (
        <button
          type="button"
          className="mobile-backdrop"
          onClick={() => setMobileOpen(false)}
          aria-label="Close navigation backdrop"
        />
      )}
    </>
  );
}

import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ExternalLink,
  Mail,
  Send
} from 'lucide-react';
import Navbar from './components/Navbar';
import AtelierRing from './components/AtelierRing';
import SafeImage from './components/SafeImage';
import EditorialModal from './components/EditorialModal';
import {
  BRIDAL_CAMPAIGN,
  CONCEPT_GALLERY,
  DESIGNER_STORY,
  DESIGN_PROCESS,
  HERO_DATA,
  LUXURY_COLLECTIONS,
  MODEL_CAMPAIGNS
} from './data/portfolioData';

export default function App() {
  const [activeSection, setActiveSection] = useState('#home');
  const [modalGallery, setModalGallery] = useState(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  // Contact form state (opens pre-composed mailto without pretending backend storage)
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [formNotice, setFormNotice] = useState('');

  const scrollToSection = (href) => {
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  useEffect(() => {
    const sectionIds = [
      '#home',
      '#collections',
      '#model-showcase',
      '#bridal',
      '#design-studio',
      '#about',
      '#process',
      '#concepts',
      '#contact'
    ];
    const sections = sectionIds.map((id) => document.querySelector(id)).filter(Boolean);
    if (!sections.length) return;

    const navMap = {
      '#home': '#home',
      '#collections': '#collections',
      '#model-showcase': '#model-showcase',
      '#bridal': '#model-showcase',
      '#design-studio': '#design-studio',
      '#about': '#about',
      '#process': '#about',
      '#concepts': '#collections',
      '#contact': '#contact'
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = `#${entry.target.id}`;
            setActiveSection(navMap[id] || id);
          }
        });
      },
      { rootMargin: '-32% 0px -50% 0px', threshold: 0.05 }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const revealEls = document.querySelectorAll('.reveal-on-scroll');
    if (!revealEls.length) return;

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -30px 0px' }
    );

    revealEls.forEach((el) => revealObserver.observe(el));
    return () => revealObserver.disconnect();
  }, []);

  const handleCopyEmail = async () => {
    const email = 'yasaswini.kaluva23@gmail.com';
    try {
      await navigator.clipboard.writeText(email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2400);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  const handleContactSubmit = (event) => {
    event.preventDefault();
    const trimmedName = formState.name.trim();
    const trimmedEmail = formState.email.trim();
    const trimmedMessage = formState.message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setFormNotice('Please complete your name, email, and message before sending.');
      return;
    }

    const subject = encodeURIComponent(`Portfolio Inquiry from ${trimmedName}`);
    const body = encodeURIComponent(
      `Name: ${trimmedName}\nEmail: ${trimmedEmail}\n\nMessage:\n${trimmedMessage}`
    );
    setFormNotice('Opening your email client addressed to yasaswini.kaluva23@gmail.com.');
    window.location.href = `mailto:yasaswini.kaluva23@gmail.com?subject=${subject}&body=${body}`;
  };

  const openCollectionModal = (index) => {
    setModalGallery({
      items: LUXURY_COLLECTIONS.map((c) => ({
        eyebrow: `LUXURY COLLECTION · ${c.id}`,
        title: c.title,
        image: c.image,
        description: c.description,
        inspirationNote: c.inspirationNote,
        details: c.details,
        showAtelierCta: c.showAtelierCta
      })),
      index,
      label: 'Luxury Collection'
    });
  };

  const openCampaignModal = (index) => {
    setModalGallery({
      items: MODEL_CAMPAIGNS.map((m) => ({
        eyebrow: m.tag,
        title: m.title,
        image: m.image,
        description: m.caption,
        inspirationNote:
          'Curated editorial presentation exploring proportion, diamond light, and gold finishes.',
        details: m.details,
        showAtelierCta: false
      })),
      index,
      label: 'Campaign Plate'
    });
  };

  const openConceptModal = (index) => {
    setModalGallery({
      items: CONCEPT_GALLERY.map((c) => ({
        eyebrow: c.badge,
        title: c.title,
        image: c.image,
        description: c.description,
        inspirationNote: c.inspirationNote,
        details: [
          { label: 'Classification', value: 'Concept Design Study' },
          { label: 'Subtitle', value: c.subtitle },
          { label: 'Proposed Materials', value: c.materials }
        ],
        showAtelierCta: c.id === 'concept-ring'
      })),
      index,
      label: 'Concept Study'
    });
  };

  const stepModal = (delta) => {
    setModalGallery((prev) => {
      if (!prev) return null;
      const nextIndex = (prev.index + delta + prev.items.length) % prev.items.length;
      return { ...prev, index: nextIndex };
    });
  };

  return (
    <div className="luxury-shell">
      {/* 4. NAVIGATION BAR */}
      <Navbar activeSection={activeSection} onNavigate={scrollToSection} />

      <main>
        {/* 3. FULL-SCREEN HERO SECTION */}
        <section id="home" className="hero-campaign">
          <div className="hero-glow" aria-hidden="true" />

          <div className="container hero-layout">
            <div className="hero-copy-col">
              <span className="gold-eyebrow">
                <span className="eyebrow-line" aria-hidden="true" />
                {HERO_DATA.eyebrow}
              </span>

              <h1 className="hero-title">
                {HERO_DATA.headlineLine1}
                <br />
                <em>{HERO_DATA.headlineLine2}</em>
              </h1>

              <p className="hero-subtitle">{HERO_DATA.description}</p>

              <div className="hero-btn-group">
                <a
                  href="#collections"
                  className="btn-gold-solid"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection('#collections');
                  }}
                >
                  <span>EXPLORE COLLECTION</span>
                  <ArrowRight size={15} />
                </a>

                <a
                  href="#about"
                  className="btn-gold-outline"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection('#about');
                  }}
                >
                  <span>DISCOVER THE DESIGNER</span>
                </a>
              </div>

              <div className="hero-campaign-stamp">
                <span className="stamp-dot" aria-hidden="true" />
                <span>{HERO_DATA.campaignBadge}</span>
              </div>
            </div>

            <div className="hero-visual-col">
              <div className="hero-portrait-stage">
                <SafeImage
                  src={HERO_DATA.image}
                  alt={HERO_DATA.imageAlt}
                  className="hero-portrait-img"
                  fallbackLabel="YASASWINI CAMPAIGN"
                  loading="eager"
                />
                <div className="hero-portrait-vignette" aria-hidden="true" />

                <div className="hero-stage-caption">
                  <small>{HERO_DATA.captionDetail}</small>
                  <strong>{HERO_DATA.captionTitle}</strong>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 5. LUXURY COLLECTION SECTION */}
        <section id="collections" className="band-secondary">
          <div className="container">
            <div className="section-head reveal-on-scroll">
              <div>
                <span className="gold-eyebrow">CURATED WITH ELEGANCE</span>
                <h2 className="section-title">
                  A World of <em>Timeless Creations</em>
                </h2>
              </div>
              <p className="section-lead">
                Four editorial concept lines uniting faceted diamond clarity, delicate necklace filigree, architectural drops, and sculpted solitaire bands.
              </p>
            </div>

            <div className="collections-editorial-grid">
              {LUXURY_COLLECTIONS.map((item, idx) => (
                <article key={item.id} className="luxury-collection-card reveal-on-scroll">
                  <button
                    type="button"
                    className="luxury-card-trigger"
                    onClick={() => openCollectionModal(idx)}
                    aria-label={`Inspect ${item.title}`}
                  >
                    <div className="luxury-card-media">
                      <SafeImage
                        src={item.image}
                        alt={item.title}
                        className="luxury-card-img"
                        fallbackLabel={item.title}
                      />
                      <div className="luxury-card-scrim" aria-hidden="true" />
                      <span className="luxury-card-num">{item.id}</span>
                    </div>

                    <div className="luxury-card-content">
                      <span className="card-kicker">{item.category}</span>
                      <h3>{item.title}</h3>
                      <p>{item.subtitle}</p>
                      <span className="card-inspect-link">
                        Inspect Study <ArrowUpRight size={14} />
                      </span>
                    </div>
                  </button>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 6. MODEL SHOWCASE / CAMPAIGN SECTION */}
        <section id="model-showcase" className="band-primary">
          <div className="container">
            <div className="section-head reveal-on-scroll">
              <div>
                <span className="gold-eyebrow">THE ART OF ADORNMENT</span>
                <h2 className="section-title">
                  Jewellery <em>Beyond Imagination.</em>
                </h2>
              </div>
              <p className="section-lead">
                Editorial campaign compositions exploring diamond statement silhouettes, antique gold finishes, and ceremonial craftsmanship.
              </p>
            </div>

            <div className="campaign-editorial-grid">
              {MODEL_CAMPAIGNS.map((plate, idx) => (
                <article key={plate.id} className="campaign-plate reveal-on-scroll">
                  <button
                    type="button"
                    className="campaign-plate-trigger"
                    onClick={() => openCampaignModal(idx)}
                  >
                    <div className="campaign-plate-media">
                      <SafeImage
                        src={plate.image}
                        alt={plate.title}
                        className="campaign-plate-img"
                        fallbackLabel={plate.title}
                      />
                      <div className="campaign-plate-gradient" aria-hidden="true" />
                    </div>
                    <div className="campaign-plate-body">
                      <span className="card-kicker">{plate.tag}</span>
                      <h3>{plate.title}</h3>
                      <p>{plate.caption}</p>
                    </div>
                  </button>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 7. ROYAL BRIDAL COLLECTION */}
        <section id="bridal" className="band-bridal">
          <div className="container bridal-banner reveal-on-scroll">
            <div className="bridal-media-col">
              <SafeImage
                src={BRIDAL_CAMPAIGN.image}
                alt={BRIDAL_CAMPAIGN.imageAlt}
                className="bridal-img"
                fallbackLabel="Royal Bridal Collection"
              />
              <div className="bridal-vignette" aria-hidden="true" />
            </div>

            <div className="bridal-copy-col">
              <span className="gold-eyebrow">{BRIDAL_CAMPAIGN.eyebrow}</span>
              <h2 className="bridal-heading">{BRIDAL_CAMPAIGN.heading}</h2>
              <p className="bridal-description">{BRIDAL_CAMPAIGN.description}</p>
              <p className="bridal-note">{BRIDAL_CAMPAIGN.note}</p>

              <div className="bridal-actions">
                <button
                  type="button"
                  className="btn-gold-solid"
                  onClick={() => scrollToSection('#collections')}
                >
                  <span>VIEW BRIDAL CONCEPTS</span>
                  <ArrowRight size={15} />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* 8. INTERACTIVE 3D JEWELLERY DESIGN STUDIO */}
        <section id="design-studio" className="band-primary">
          <div className="container">
            <div className="section-head reveal-on-scroll">
              <div>
                <span className="gold-eyebrow">INTERACTIVE 3D JEWELLERY DESIGN STUDIO</span>
                <h2 className="section-title">
                  Explore Form in <em>Three Dimensions</em>
                </h2>
              </div>
              <p className="section-lead">
                Rotate, zoom, switch camera presets, and compare precious alloys and faceted gemstones on a real-time WebGL ring study.
              </p>
            </div>

            <div className="reveal-on-scroll">
              <AtelierRing />
            </div>
          </div>
        </section>

        {/* 9. DESIGNER STORY */}
        <section id="about" className="band-secondary">
          <div className="container story-editorial-grid">
            <div className="story-visual-frame reveal-on-scroll">
              <SafeImage
                src={DESIGNER_STORY.image}
                alt={DESIGNER_STORY.imageAlt}
                className="story-visual-img"
                fallbackLabel="Yasaswini Atelier"
              />
              <div className="story-visual-caption">
                <span>YASASWINI · KALUVA SUDHA YASASWINI</span>
                <small>Aspiring Jewellery Designer · B.Tech IT</small>
              </div>
            </div>

            <div className="story-content-col reveal-on-scroll">
              <span className="gold-eyebrow">{DESIGNER_STORY.eyebrow}</span>
              <h2 className="section-title">{DESIGNER_STORY.heading}</h2>

              <p className="story-lead-text">{DESIGNER_STORY.lead}</p>
              <p className="story-body-text">{DESIGNER_STORY.body1}</p>
              <p className="story-body-text">{DESIGNER_STORY.body2}</p>

              <div className="story-meta-grid">
                {DESIGNER_STORY.pillars.map((pillar) => (
                  <div key={pillar.label}>
                    <small>{pillar.label}</small>
                    <strong>{pillar.value}</strong>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 10. DESIGN PROCESS */}
        <section id="process" className="band-primary">
          <div className="container">
            <div className="section-head reveal-on-scroll">
              <div>
                <span className="gold-eyebrow">FIVE-STAGE CREATIVE DISCIPLINE</span>
                <h2 className="section-title">
                  The <em>Design Process</em>
                </h2>
              </div>
              <p className="section-lead">
                Every concept moves thoughtfully from initial observation and hand sketching through material curation and digital 3D exploration.
              </p>
            </div>

            <div className="process-track">
              {DESIGN_PROCESS.map((item, idx) => (
                <article key={item.step} className="process-node reveal-on-scroll">
                  <div className="process-node-header">
                    <span className="process-step-num">{item.step}</span>
                    {idx < DESIGN_PROCESS.length - 1 && (
                      <span className="process-connector" aria-hidden="true" />
                    )}
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 11. CONCEPT GALLERY */}
        <section id="concepts" className="band-secondary">
          <div className="container">
            <div className="section-head reveal-on-scroll">
              <div>
                <span className="gold-eyebrow">DESIGN STUDIES ARCHIVE</span>
                <h2 className="section-title">
                  Concept <em>Gallery</em>
                </h2>
              </div>
              <p className="section-lead">
                Independent concept design studies exploring proportion, surface grain, and gemstone contrast.
              </p>
            </div>

            <div className="concept-gallery-grid">
              {CONCEPT_GALLERY.map((concept, idx) => (
                <article key={concept.id} className="concept-exhibit-card reveal-on-scroll">
                  <button
                    type="button"
                    className="concept-exhibit-media-btn"
                    onClick={() => openConceptModal(idx)}
                    aria-label={`Inspect ${concept.title} concept study`}
                  >
                    <div className="concept-exhibit-media">
                      <SafeImage
                        src={concept.image}
                        alt={concept.title}
                        className="concept-exhibit-img"
                        fallbackLabel={concept.title}
                      />
                      <span className="concept-study-badge">{concept.badge}</span>
                    </div>
                  </button>

                  <div className="concept-exhibit-body">
                    <span className="card-kicker">{concept.subtitle}</span>
                    <h3>{concept.title}</h3>
                    <p>{concept.description}</p>
                    <div className="concept-materials-line">
                      <small>PROPOSED MATERIALS</small>
                      <span>{concept.materials}</span>
                    </div>
                    <button
                      type="button"
                      className="card-inspect-link"
                      onClick={() => openConceptModal(idx)}
                    >
                      Open Concept Study <ArrowUpRight size={14} />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 12. CONTACT SECTION */}
        <section id="contact" className="band-primary">
          <div className="container contact-showcase-grid reveal-on-scroll">
            <div className="contact-left-col">
              <span className="gold-eyebrow">ATELIER CORRESPONDENCE</span>
              <h2 className="section-title">LET&apos;S CREATE SOMETHING TIMELESS.</h2>
              <p className="contact-desc">
                Reach out for creative collaborations, design conversations, or emerging jewellery &amp; technology projects.
              </p>

              <div className="contact-direct-card">
                <div className="contact-info-row">
                  <small>DESIGNER</small>
                  <strong>Yasaswini (Kaluva Sudha Yasaswini)</strong>
                </div>

                <div className="contact-info-row">
                  <small>EMAIL</small>
                  <div className="contact-email-flex">
                    <a href="mailto:yasaswini.kaluva23@gmail.com" className="contact-gold-link">
                      <Mail size={15} />
                      <span>yasaswini.kaluva23@gmail.com</span>
                    </a>
                    <button
                      type="button"
                      className="copy-email-btn"
                      onClick={handleCopyEmail}
                    >
                      {copiedEmail ? (
                        <>
                          <Check size={13} />
                          <span>Copied</span>
                        </>
                      ) : (
                        <span>Copy</span>
                      )}
                    </button>
                  </div>
                </div>

                <div className="contact-info-row">
                  <small>GITHUB</small>
                  <a
                    href="https://github.com/yasaswinikaluva-24"
                    target="_blank"
                    rel="noreferrer"
                    className="contact-gold-link"
                  >
                    <span>github.com/yasaswinikaluva-24</span>
                    <ExternalLink size={14} />
                  </a>
                </div>
              </div>
            </div>

            <form className="contact-form-card" onSubmit={handleContactSubmit} noValidate>
              <div className="form-field">
                <label htmlFor="contact-name">Name</label>
                <input
                  id="contact-name"
                  type="text"
                  value={formState.name}
                  onChange={(e) => setFormState((s) => ({ ...s, name: e.target.value }))}
                  placeholder="Your name"
                  required
                />
              </div>

              <div className="form-field">
                <label htmlFor="contact-email">Email</label>
                <input
                  id="contact-email"
                  type="email"
                  value={formState.email}
                  onChange={(e) => setFormState((s) => ({ ...s, email: e.target.value }))}
                  placeholder="your@email.com"
                  required
                />
              </div>

              <div className="form-field">
                <label htmlFor="contact-message">Message</label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={formState.message}
                  onChange={(e) => setFormState((s) => ({ ...s, message: e.target.value }))}
                  placeholder="Share your thoughts, collaboration idea, or design inquiry..."
                  required
                />
              </div>

              <button type="submit" className="btn-gold-solid form-submit-btn">
                <span>Send Message</span>
                <Send size={14} />
              </button>

              <p className="form-disclaimer" role="status">
                {formNotice ||
                  'Submitting opens your email client addressed to yasaswini.kaluva23@gmail.com (messages are not stored on a server).'}
              </p>
            </form>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="luxury-footer">
        <div className="container footer-grid">
          <div className="footer-brand-col">
            <span className="wordmark-title">YASASWINI</span>
            <span className="wordmark-sub">FINE JEWELLERY DESIGNER</span>
          </div>

          <nav className="footer-links" aria-label="Footer Navigation">
            <a href="#home" onClick={(e) => { e.preventDefault(); scrollToSection('#home'); }}>Home</a>
            <a href="#collections" onClick={(e) => { e.preventDefault(); scrollToSection('#collections'); }}>Collections</a>
            <a href="#model-showcase" onClick={(e) => { e.preventDefault(); scrollToSection('#model-showcase'); }}>Model Showcase</a>
            <a href="#design-studio" onClick={(e) => { e.preventDefault(); scrollToSection('#design-studio'); }}>Design Studio</a>
            <a href="#about" onClick={(e) => { e.preventDefault(); scrollToSection('#about'); }}>About</a>
            <a href="#contact" onClick={(e) => { e.preventDefault(); scrollToSection('#contact'); }}>Contact</a>
          </nav>

          <div className="footer-legal-row">
            <span>© 2026 YASASWINI · INDEPENDENT JEWELLERY DESIGN PORTFOLIO</span>
            <div className="footer-direct">
              <a href="mailto:yasaswini.kaluva23@gmail.com">yasaswini.kaluva23@gmail.com</a>
              <span aria-hidden="true">·</span>
              <a href="https://github.com/yasaswinikaluva-24" target="_blank" rel="noreferrer">GitHub</a>
            </div>
          </div>
        </div>
      </footer>

      <EditorialModal
        item={modalGallery ? modalGallery.items[modalGallery.index] : null}
        positionLabel={
          modalGallery
            ? `${modalGallery.label} · ${String(modalGallery.index + 1).padStart(2, '0')} / ${String(modalGallery.items.length).padStart(2, '0')}`
            : null
        }
        onPrev={modalGallery && modalGallery.items.length > 1 ? () => stepModal(-1) : null}
        onNext={modalGallery && modalGallery.items.length > 1 ? () => stepModal(1) : null}
        onClose={() => setModalGallery(null)}
        onEnterAtelier={() => scrollToSection('#design-studio')}
      />
    </div>
  );
}

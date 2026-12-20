import React, { useEffect, useRef, useState } from 'react';
import {
  MotionConfig,
  motion,
  useReducedMotion,
  useScroll,
  useTransform
} from 'framer-motion';
import {
  ArrowDown,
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
import { YasaswiniMonogram, YasaswiniWordmark } from './components/BrandMark';
import {
  AnimatedGoldRule,
  BrandIntroOverlay,
  EditorialReveal,
  FloatingGoldParticles,
  ImageVeilReveal,
  LUXURY_EASE,
  ShowcaseParallaxFrame
} from './components/MotionPrimitives';
import {
  BRAND_INFO,
  BRIDAL_EDIT_DATA,
  COLLECTIONS_DATA,
  GALLERY_PLATES,
  HERO_DATA,
  SIGNATURE_SHOWCASE,
  STORY_DATA
} from './data/portfolioData';

export default function App() {
  const [activeSection, setActiveSection] = useState('#home');
  const [modalGallery, setModalGallery] = useState(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [formNotice, setFormNotice] = useState('');

  const prefersReduced = useReducedMotion();
  const heroRef = useRef(null);
  const storyRef = useRef(null);
  const bridalRef = useRef(null);

  // Subtle parallax scroll transforms
  const { scrollYProgress: heroProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start']
  });
  const heroImgY = useTransform(heroProgress, [0, 1], ['0%', '10%']);
  const heroImgScale = useTransform(heroProgress, [0, 1], [1, 1.07]);

  const { scrollYProgress: storyProgress } = useScroll({
    target: storyRef,
    offset: ['start end', 'end start']
  });
  const storyInsetY = useTransform(storyProgress, [0, 1], [24, -24]);

  const { scrollYProgress: bridalProgress } = useScroll({
    target: bridalRef,
    offset: ['start end', 'end start']
  });
  const bridalImgY = useTransform(bridalProgress, [0, 1], ['-4%', '4%']);

  const scrollToSection = (href) => {
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' });
    }
  };

  useEffect(() => {
    const sectionIds = [
      '#home',
      '#collections',
      '#showcase',
      '#atelier',
      '#story',
      '#bridal',
      '#gallery',
      '#contact'
    ];
    const sections = sectionIds.map((id) => document.querySelector(id)).filter(Boolean);
    if (!sections.length) return;

    const navMap = {
      '#home': '#home',
      '#collections': '#collections',
      '#showcase': '#collections',
      '#atelier': '#atelier',
      '#story': '#story',
      '#bridal': '#story',
      '#gallery': '#gallery',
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

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(BRAND_INFO.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2400);
    } catch {
      window.location.href = `mailto:${BRAND_INFO.email}`;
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

    const subject = encodeURIComponent(`YASASWINI Studio Inquiry from ${trimmedName}`);
    const body = encodeURIComponent(
      `Name: ${trimmedName}\nEmail: ${trimmedEmail}\n\nMessage:\n${trimmedMessage}`
    );
    setFormNotice(`Opening your email client addressed to ${BRAND_INFO.email}.`);
    window.location.href = `mailto:${BRAND_INFO.email}?subject=${subject}&body=${body}`;
  };

  const openCollectionModal = (index) => {
    setModalGallery({
      items: COLLECTIONS_DATA.map((c) => ({
        eyebrow: `COLLECTION ${c.roman} · ${c.category}`,
        title: c.title,
        image: c.image,
        description: c.description,
        inspirationNote: c.inspirationNote,
        details: c.details,
        showAtelierCta: c.showAtelierCta
      })),
      index,
      label: 'Collection'
    });
  };

  const openShowcaseModal = (index) => {
    setModalGallery({
      items: SIGNATURE_SHOWCASE.map((s) => ({
        eyebrow: `${s.indexLabel || s.index} · ${s.category}`,
        title: s.title,
        image: s.image,
        description: s.description,
        inspirationNote: s.inspirationNote,
        details: s.details,
        showAtelierCta: s.showAtelierCta
      })),
      index,
      label: 'Signature Piece'
    });
  };

  const openGalleryModal = (index) => {
    setModalGallery({
      items: GALLERY_PLATES.map((g) => ({
        eyebrow: g.eyebrow,
        title: g.title,
        image: g.image,
        description: g.description,
        inspirationNote: g.inspirationNote,
        details: g.details,
        showAtelierCta: false
      })),
      index,
      label: 'Visual Gallery'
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
    <MotionConfig reducedMotion="user">
      <div className="luxury-shell">
        <BrandIntroOverlay />
        <Navbar activeSection={activeSection} onNavigate={scrollToSection} />

        <main>
          {/* 3. CINEMATIC HERO SECTION */}
          <section id="home" ref={heroRef} className="hero-campaign">
            <div className="hero-atmosphere" aria-hidden="true" />

            {/* Large editorial campaign portrait occupying major portion of hero */}
            <motion.div
              className="hero-backdrop-media"
              style={prefersReduced ? undefined : { y: heroImgY, scale: heroImgScale }}
            >
              <SafeImage
                src={HERO_DATA.image}
                alt={HERO_DATA.imageAlt}
                className="hero-campaign-img"
                fallbackLabel="YASASWINI CAMPAIGN"
                loading="eager"
              />
              <div className="hero-scrim-left" aria-hidden="true" />
              <div className="hero-scrim-bottom" aria-hidden="true" />
            </motion.div>

            <FloatingGoldParticles />

            {/* Subtle decorative corner monogram filigree */}
            <div className="hero-crest-ornament" aria-hidden="true">
              <YasaswiniMonogram size={76} animated />
            </div>

            <div className="container hero-content-wrap">
              <div className="hero-copy-col">
                <motion.div
                  className="gold-eyebrow"
                  initial={prefersReduced ? false : { opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.35, ease: LUXURY_EASE }}
                >
                  <span className="eyebrow-line" aria-hidden="true" />
                  <span>{HERO_DATA.eyebrow}</span>
                </motion.div>

                <motion.span
                  className="hero-script-accent"
                  initial={prefersReduced ? false : { opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.75, delay: 0.48, ease: LUXURY_EASE }}
                >
                  {HERO_DATA.scriptAccent}
                </motion.span>

                <motion.h1
                  className="hero-brand-title"
                  initial={prefersReduced ? false : { opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.85, delay: 0.58, ease: LUXURY_EASE }}
                >
                  {HERO_DATA.title}
                </motion.h1>

                <motion.p
                  className="hero-tagline"
                  initial={prefersReduced ? false : { opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.7, ease: LUXURY_EASE }}
                >
                  <em>&ldquo;{HERO_DATA.tagline}&rdquo;</em>
                </motion.p>

                <motion.p
                  className="hero-subcopy"
                  initial={prefersReduced ? false : { opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.82, ease: LUXURY_EASE }}
                >
                  {HERO_DATA.subcopy}
                </motion.p>

                <motion.div
                  className="hero-cta-row"
                  initial={prefersReduced ? false : { opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.94, ease: LUXURY_EASE }}
                >
                  <a
                    href="#collections"
                    className="btn-gold-solid btn-shimmer"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection('#collections');
                    }}
                  >
                    <span>{HERO_DATA.ctaLabel}</span>
                    <ArrowRight size={15} />
                  </a>

                  <a
                    href="#atelier"
                    className="hero-secondary-link"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection('#atelier');
                    }}
                  >
                    <span>{HERO_DATA.secondaryCta}</span>
                    <ArrowUpRight size={15} />
                  </a>
                </motion.div>
              </div>
            </div>

            <motion.div
              className="container hero-bottom-bar"
              initial={prefersReduced ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.9, delay: 1.05 }}
            >
              <span className="hero-plate-note">{HERO_DATA.plateCaption}</span>
              <button
                type="button"
                className="hero-scroll-cue"
                onClick={() => scrollToSection('#collections')}
                aria-label="Scroll to Collections"
              >
                <span>SCROLL</span>
                <ArrowDown size={14} />
              </button>
            </motion.div>
          </section>

          {/* 5. COLLECTIONS SECTION — ASYMMETRIC EDITORIAL */}
          <section id="collections" className="band-dark-green">
            <div className="container">
              <EditorialReveal className="editorial-section-head">
                <div>
                  <span className="gold-eyebrow">
                    <span className="eyebrow-line" aria-hidden="true" />
                    CURATED ARCHIVE
                  </span>
                  <h2 className="section-title">
                    The Signature <em>Collections</em>
                  </h2>
                </div>
                <div className="section-head-right">
                  <AnimatedGoldRule />
                  <p className="section-lead">
                    Four signature expressions uniting royal Indian heritage, luminous gemstones, and contemporary architectural restraint.
                  </p>
                </div>
              </EditorialReveal>

              <div className="collections-asymmetric-grid">
                {COLLECTIONS_DATA.map((item, idx) => (
                  <article
                    key={item.id}
                    className={`collection-editorial-item proportion-${item.proportion}`}
                  >
                    <button
                      type="button"
                      className="collection-editorial-trigger"
                      onClick={() => openCollectionModal(idx)}
                      aria-label={`Explore ${item.title}`}
                    >
                      <ImageVeilReveal className="collection-media-frame" delay={idx * 0.08}>
                        <SafeImage
                          src={item.image}
                          alt={item.title}
                          className="collection-editorial-img"
                          style={item.imagePosition ? { objectPosition: item.imagePosition } : undefined}
                          fallbackLabel={item.title}
                        />
                        <div className="collection-media-vignette" aria-hidden="true" />
                        <span className="collection-gold-corner" aria-hidden="true" />
                        <span className="collection-roman-badge">{item.roman}</span>
                      </ImageVeilReveal>

                      <EditorialReveal className="collection-caption-block" delay={idx * 0.08 + 0.08}>
                        <div className="collection-caption-meta">
                          <span className="card-kicker">{item.category}</span>
                          <span className="collection-num-tag">
                            <span className="collection-diamond-dot" aria-hidden="true" />
                            {item.id}
                          </span>
                        </div>
                        <h3 className="collection-serif-title">{item.title}</h3>
                        <p className="collection-desc">{item.subtitle}</p>
                        <span className="editorial-inspect-cta">
                          <span>Inspect Study</span>
                          <ArrowUpRight size={14} />
                        </span>
                      </EditorialReveal>
                    </button>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* 6. SIGNATURE JEWELLERY SHOWCASE — INTERNATIONAL CAMPAIGN FOLIO */}
          <section id="showcase" className="band-forest showcase-campaign-section">
            <div className="container">
              <EditorialReveal className="editorial-section-head showcase-campaign-head">
                <div>
                  <span className="gold-eyebrow">
                    <span className="eyebrow-line" aria-hidden="true" />
                    HAUTE JOAILLERIE CAMPAIGN
                  </span>
                  <h2 className="section-title showcase-oversized-title">
                    Signature <em>Creations</em>
                  </h2>
                </div>
                <div className="section-head-right">
                  <span className="showcase-script-sub">L&apos;Art du Précieux</span>
                  <AnimatedGoldRule />
                  <p className="section-lead">
                    An editorial campaign celebrating solitary diamond brilliance, royal Zambian emeralds, South Sea pearls, and hand-milgrain goldwork.
                  </p>
                </div>
              </EditorialReveal>

              <div className="showcase-campaign-grid">
                {/* Plate 01: Wide Solitaire Opening Spread */}
                {(() => {
                  const ring = SIGNATURE_SHOWCASE[0];
                  return (
                    <article className="showcase-spread spread-feature-wide">
                      <ShowcaseParallaxFrame className="showcase-spread-media" offset={24}>
                        <ImageVeilReveal className="showcase-veil-wrap">
                          <button
                            type="button"
                            className="showcase-media-btn ratio-wide"
                            onClick={() => openShowcaseModal(0)}
                            aria-label={`Inspect ${ring.title}`}
                          >
                            <SafeImage
                              src={ring.image}
                              alt={ring.title}
                              className="showcase-folio-img"
                              style={{ objectPosition: ring.imagePosition }}
                              fallbackLabel={ring.title}
                            />
                            <div className="showcase-img-overlay" aria-hidden="true" />
                            <span className="showcase-gold-corner" aria-hidden="true" />
                            <span className="showcase-plate-tag">{ring.indexLabel}</span>
                          </button>
                        </ImageVeilReveal>
                      </ShowcaseParallaxFrame>

                      <EditorialReveal className="showcase-spread-copy" delay={0.12}>
                        <span className="showcase-watermark-num" aria-hidden="true">{ring.index}</span>
                        <div className="showcase-folio-kicker">
                          <span>{ring.category}</span>
                          <span className="showcase-kicker-dot" aria-hidden="true" />
                          <span>{ring.indexLabel}</span>
                        </div>
                        <h3 className="showcase-piece-title">{ring.title}</h3>
                        <p className="showcase-materials-tag">{ring.materials}</p>
                        <AnimatedGoldRule className="showcase-rule" />
                        <p className="showcase-piece-caption">{ring.caption}</p>
                        <div className="showcase-folio-actions">
                          <button
                            type="button"
                            className="editorial-inspect-cta"
                            onClick={() => openShowcaseModal(0)}
                          >
                            <span>View Provenance &amp; Details</span>
                            <ArrowUpRight size={14} />
                          </button>
                          <button
                            type="button"
                            className="showcase-3d-link"
                            onClick={() => scrollToSection('#atelier')}
                          >
                            <span>Inspect in 3D Atelier</span>
                            <ArrowRight size={13} />
                          </button>
                        </div>
                      </EditorialReveal>
                    </article>
                  );
                })()}

                {/* Plate 02: Asymmetric Right Tall Portrait Emerald Collar */}
                {(() => {
                  const collar = SIGNATURE_SHOWCASE[1];
                  return (
                    <article className="showcase-spread spread-portrait-right">
                      <EditorialReveal className="showcase-spread-copy" delay={0.1}>
                        <span className="showcase-watermark-num" aria-hidden="true">{collar.index}</span>
                        {collar.scriptNote && (
                          <span className="showcase-piece-script">{collar.scriptNote}</span>
                        )}
                        <div className="showcase-folio-kicker">
                          <span>{collar.category}</span>
                          <span className="showcase-kicker-dot" aria-hidden="true" />
                          <span>{collar.indexLabel}</span>
                        </div>
                        <h3 className="showcase-piece-title">{collar.title}</h3>
                        <p className="showcase-materials-tag">{collar.materials}</p>
                        <AnimatedGoldRule className="showcase-rule" />
                        <p className="showcase-piece-caption">{collar.caption}</p>
                        <div className="showcase-folio-actions">
                          <button
                            type="button"
                            className="editorial-inspect-cta"
                            onClick={() => openShowcaseModal(1)}
                          >
                            <span>View Provenance &amp; Details</span>
                            <ArrowUpRight size={14} />
                          </button>
                        </div>
                      </EditorialReveal>

                      <ShowcaseParallaxFrame className="showcase-spread-media" offset={28}>
                        <ImageVeilReveal className="showcase-veil-wrap" delay={0.08}>
                          <button
                            type="button"
                            className="showcase-media-btn ratio-portrait"
                            onClick={() => openShowcaseModal(1)}
                            aria-label={`Inspect ${collar.title}`}
                          >
                            <SafeImage
                              src={collar.image}
                              alt={collar.title}
                              className="showcase-folio-img"
                              style={{ objectPosition: collar.imagePosition }}
                              fallbackLabel={collar.title}
                            />
                            <div className="showcase-img-overlay" aria-hidden="true" />
                            <span className="showcase-gold-corner" aria-hidden="true" />
                            <span className="showcase-plate-tag">{collar.indexLabel}</span>
                          </button>
                        </ImageVeilReveal>
                      </ShowcaseParallaxFrame>
                    </article>
                  );
                })()}

                {/* Plates 03 & 04: Staggered Asymmetric Editorial Diptych */}
                <div className="showcase-diptych-row">
                  {SIGNATURE_SHOWCASE.slice(2).map((piece, offsetIdx) => {
                    const idx = offsetIdx + 2;
                    const isOffset = offsetIdx === 1;
                    return (
                      <article
                        key={piece.id}
                        className={`showcase-diptych-plate ${isOffset ? 'is-offset' : ''}`}
                      >
                        <ShowcaseParallaxFrame
                          className="showcase-diptych-media"
                          offset={isOffset ? 18 : 26}
                        >
                          <ImageVeilReveal className="showcase-veil-wrap" delay={offsetIdx * 0.1}>
                            <button
                              type="button"
                              className={`showcase-media-btn ${isOffset ? 'ratio-landscape' : 'ratio-vertical'}`}
                              onClick={() => openShowcaseModal(idx)}
                              aria-label={`Inspect ${piece.title}`}
                            >
                              <SafeImage
                                src={piece.image}
                                alt={piece.title}
                                className="showcase-folio-img"
                                style={{ objectPosition: piece.imagePosition }}
                                fallbackLabel={piece.title}
                              />
                              <div className="showcase-img-overlay" aria-hidden="true" />
                              <span className="showcase-gold-corner" aria-hidden="true" />
                              <span className="showcase-plate-tag">{piece.indexLabel}</span>
                            </button>
                          </ImageVeilReveal>
                        </ShowcaseParallaxFrame>

                        <EditorialReveal className="showcase-diptych-copy" delay={0.12}>
                          <div className="showcase-folio-kicker">
                            <span className="showcase-index">{piece.indexLabel}</span>
                            <span className="showcase-kicker-dot" aria-hidden="true" />
                            <span>{piece.category}</span>
                          </div>
                          <h3 className="showcase-piece-title">{piece.title}</h3>
                          <p className="showcase-materials-tag">{piece.materials}</p>
                          <p className="showcase-piece-caption">{piece.caption}</p>
                          <button
                            type="button"
                            className="editorial-inspect-cta"
                            onClick={() => openShowcaseModal(idx)}
                          >
                            <span>View Provenance &amp; Details</span>
                            <ArrowUpRight size={14} />
                          </button>
                        </EditorialReveal>
                      </article>
                    );
                  })}
                </div>
              </div>
            </div>
          </section>

          {/* 7. THE ATELIER — 3D RING EXPERIENCE */}
          <section id="atelier" className="band-dark-green atelier-section">
            <div className="atelier-bg-glow" aria-hidden="true" />
            <div className="container">
              <EditorialReveal className="editorial-section-head atelier-section-head">
                <div>
                  <span className="gold-eyebrow">
                    <span className="eyebrow-line" aria-hidden="true" />
                    THE DIGITAL ATELIER
                  </span>
                  <h2 className="section-title atelier-hero-title">
                    Sculpted in <em>Three Dimensions</em>
                  </h2>
                </div>
                <div className="section-head-right">
                  <div className="atelier-head-crest">
                    <YasaswiniMonogram size={28} />
                    <span>Bespoke Salon · Interactive Craft</span>
                  </div>
                  <AnimatedGoldRule />
                  <p className="section-lead">
                    Orbit freely around our Floral Halo Solitaire in real-time WebGL lighting, and compose your pairing of precious metals and faceted gemstones.
                  </p>
                </div>
              </EditorialReveal>

              <EditorialReveal delay={0.12}>
                <AtelierRing />
              </EditorialReveal>
            </div>
          </section>

          {/* 8. BRAND STORY SECTION */}
          <section id="story" ref={storyRef} className="band-forest story-section">
            <div className="container story-asymmetric-layout">
              <div className="story-visual-cluster">
                <ImageVeilReveal className="story-primary-frame">
                  <SafeImage
                    src={STORY_DATA.primaryImage}
                    alt={STORY_DATA.primaryAlt}
                    className="story-primary-img"
                    fallbackLabel="Atelier Sketches"
                  />
                </ImageVeilReveal>

                <motion.div
                  className="story-secondary-inset"
                  style={prefersReduced ? undefined : { y: storyInsetY }}
                >
                  <SafeImage
                    src={STORY_DATA.secondaryImage}
                    alt={STORY_DATA.secondaryAlt}
                    className="story-secondary-img"
                    fallbackLabel="Curated Gemstones"
                  />
                  <span className="story-inset-caption">Atelier Gemology &amp; Drafting</span>
                </motion.div>
              </div>

              <EditorialReveal className="story-narrative-col" delay={0.1}>
                <span className="gold-eyebrow">
                  <span className="eyebrow-line" aria-hidden="true" />
                  {STORY_DATA.eyebrow}
                </span>

                <h2 className="story-big-quote">
                  {STORY_DATA.headlineLine1}
                  <br />
                  <em>{STORY_DATA.headlineItalic}</em>
                </h2>

                <span className="story-script-sig">{STORY_DATA.scriptSignature}</span>

                <p className="story-lead-para">{STORY_DATA.lead}</p>
                <p className="story-body-para">{STORY_DATA.body1}</p>
                <p className="story-body-para">{STORY_DATA.body2}</p>

                <div className="story-pillars-row">
                  {STORY_DATA.pillars.map((pillar) => (
                    <div key={pillar.label} className="story-pillar-item">
                      <small>{pillar.label}</small>
                      <strong>{pillar.value}</strong>
                    </div>
                  ))}
                </div>
              </EditorialReveal>
            </div>
          </section>

          {/* 9. ROYAL BRIDAL EDIT */}
          <section id="bridal" ref={bridalRef} className="band-bridal-emerald">
            <div className="bridal-ambient-glow" aria-hidden="true" />
            <div className="container bridal-campaign-layout">
              <div className="bridal-portrait-column">
                <ImageVeilReveal className="bridal-portrait-frame">
                  <motion.div
                    className="bridal-parallax-inner"
                    style={prefersReduced ? undefined : { y: bridalImgY }}
                  >
                    <SafeImage
                      src={BRIDAL_EDIT_DATA.image}
                      alt={BRIDAL_EDIT_DATA.imageAlt}
                      className="bridal-editorial-img"
                      fallbackLabel="Royal Bridal Edit"
                    />
                  </motion.div>
                  <div className="bridal-portrait-vignette" aria-hidden="true" />
                  <span className="bridal-gold-corner" aria-hidden="true" />
                  <span className="bridal-plate-caption">
                    Bridal Campaign Plate · Emerald, Diamond &amp; Pearl Suite
                  </span>
                </ImageVeilReveal>
              </div>

              <EditorialReveal className="bridal-editorial-folio" delay={0.14}>
                <div className="bridal-folio-crest">
                  <YasaswiniMonogram size={32} />
                  <span>{BRIDAL_EDIT_DATA.eyebrow}</span>
                </div>

                <span className="bridal-script-heading">{BRIDAL_EDIT_DATA.scriptHeading}</span>

                <h2 className="bridal-oversized-title">
                  {BRIDAL_EDIT_DATA.titleLine1}
                  <br />
                  <em>{BRIDAL_EDIT_DATA.titleHighlight}</em>
                </h2>

                <p className="bridal-supporting-phrase">
                  <em>&ldquo;{BRIDAL_EDIT_DATA.supportingPhrase}&rdquo;</em>
                </p>

                <AnimatedGoldRule className="bridal-rule" />

                <p className="bridal-folio-desc">{BRIDAL_EDIT_DATA.description}</p>

                <div className="bridal-highlights-list">
                  {BRIDAL_EDIT_DATA.highlights.map((hl) => (
                    <div key={hl.title} className="bridal-highlight-row">
                      <strong>{hl.title}</strong>
                      <span>{hl.detail}</span>
                    </div>
                  ))}
                </div>

                <div className="bridal-folio-cta">
                  <button
                    type="button"
                    className="btn-gold-solid btn-shimmer"
                    onClick={() => scrollToSection('#contact')}
                  >
                    <span>REQUEST BRIDAL CONSULTATION</span>
                    <ArrowRight size={15} />
                  </button>
                </div>
              </EditorialReveal>
            </div>

            {/* Subtle editorial transition into Visual Gallery */}
            <div className="bridal-section-transition" aria-hidden="true">
              <span className="bridal-transition-line" />
              <span className="bridal-transition-diamond" />
              <span className="bridal-transition-line" />
            </div>
          </section>

          {/* 10. VISUAL GALLERY — LUXURY EXHIBITION */}
          <section id="gallery" className="band-dark-green gallery-exhibition-section">
            <div className="container">
              <EditorialReveal className="editorial-section-head gallery-exhibition-head">
                <div>
                  <span className="gold-eyebrow">
                    <span className="eyebrow-line" aria-hidden="true" />
                    CURATED EXHIBITION · ATELIER ARCHIVE
                  </span>
                  <h2 className="section-title gallery-oversized-title">
                    The Visual <em>Exhibition</em>
                  </h2>
                </div>
                <div className="section-head-right">
                  <span className="gallery-script-sub">L&apos;Œuvre &amp; La Lumière</span>
                  <AnimatedGoldRule />
                  <p className="section-lead">
                    Six archival plates exploring diamond refraction, sculpted gold alloys, natural baroque pearls, and hand-rendered gouache elevations.
                  </p>
                </div>
              </EditorialReveal>

              <div className="gallery-exhibition-grid">
                {GALLERY_PLATES.map((plate, idx) => (
                  <article key={plate.id} className={`exhibit-item exhibit-${plate.layout}`}>
                    <button
                      type="button"
                      className="exhibit-trigger"
                      onClick={() => openGalleryModal(idx)}
                      aria-label={`Inspect ${plate.roman}: ${plate.title}`}
                    >
                      <ImageVeilReveal className="exhibit-frame" delay={idx * 0.06}>
                        <SafeImage
                          src={plate.image}
                          alt={plate.title}
                          className="exhibit-img"
                          style={plate.imagePosition ? { objectPosition: plate.imagePosition } : undefined}
                          fallbackLabel={plate.title}
                        />
                        <div className="exhibit-vignette" aria-hidden="true" />
                        <span className="exhibit-gold-corner" aria-hidden="true" />
                        <span className="exhibit-roman-tag">{plate.roman}</span>
                      </ImageVeilReveal>

                      <EditorialReveal className="exhibit-plaque" delay={idx * 0.06 + 0.06}>
                        <div className="exhibit-plaque-meta">
                          <span className="card-kicker">{plate.eyebrow}</span>
                          <span className="exhibit-num">
                            <span className="exhibit-diamond" aria-hidden="true" />
                            {plate.num}
                          </span>
                        </div>
                        <h3 className="exhibit-title">{plate.title}</h3>
                        <p className="exhibit-subtitle">{plate.subtitle}</p>
                        <span className="editorial-inspect-cta">
                          <span>Inspect Plate</span>
                          <ArrowUpRight size={14} />
                        </span>
                      </EditorialReveal>
                    </button>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* 11. CONTACT / PRIVATE ATELIER CORRESPONDENCE */}
          <section id="contact" className="band-forest contact-section">
            <div className="contact-ambient-glow" aria-hidden="true" />
            <div className="container">
              <EditorialReveal className="editorial-section-head contact-editorial-head">
                <div>
                  <span className="gold-eyebrow">
                    <span className="eyebrow-line" aria-hidden="true" />
                    PRIVATE SALON · BY APPOINTMENT
                  </span>
                  <h2 className="section-title contact-oversized-title">
                    Begin Your <em>Bespoke Story</em>
                  </h2>
                </div>
                <div className="section-head-right">
                  <span className="contact-script-sub">Atelier Correspondence</span>
                  <AnimatedGoldRule />
                  <p className="section-lead">
                    Whether envisioning a bespoke heirloom, a bridal trousseau suite, or a private design collaboration, every dialogue with the maison begins in unhurried confidence.
                  </p>
                </div>
              </EditorialReveal>

              <div className="contact-editorial-grid">
                <EditorialReveal className="contact-dossier-col">
                  <div className="contact-dossier-header">
                    <YasaswiniMonogram size={32} />
                    <span>THE MAISON DOSSIER</span>
                  </div>

                  <div className="contact-details-folio">
                    <div className="contact-detail-row">
                      <small>CREATIVE DIRECTOR</small>
                      <strong>{BRAND_INFO.designer}</strong>
                    </div>

                    <div className="contact-detail-row">
                      <small>ATELIER EMAIL</small>
                      <div className="contact-email-flex">
                        <a href={`mailto:${BRAND_INFO.email}`} className="contact-gold-link">
                          <Mail size={15} />
                          <span>{BRAND_INFO.email}</span>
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

                    <div className="contact-detail-row">
                      <small>STUDIO SALON</small>
                      <span>{BRAND_INFO.atelierLocation}</span>
                      <em className="contact-hours-note">{BRAND_INFO.hours}</em>
                    </div>

                    <div className="contact-detail-row">
                      <small>PORTFOLIO ARCHIVE</small>
                      <a
                        href={BRAND_INFO.github}
                        target="_blank"
                        rel="noreferrer"
                        className="contact-gold-link"
                      >
                        <span>github.com/yasaswinikaluva-24</span>
                        <ExternalLink size={14} />
                      </a>
                    </div>
                  </div>
                </EditorialReveal>

                <EditorialReveal delay={0.12}>
                  <form className="contact-salon-letter" onSubmit={handleContactSubmit} noValidate>
                    <span className="contact-corner-tl" aria-hidden="true" />
                    <span className="contact-corner-br" aria-hidden="true" />

                    <div className="contact-letter-header">
                      <span className="card-kicker">PRIVATE NOTE TO THE DESIGNER</span>
                      <h3>Compose an Inquiry</h3>
                    </div>

                    <div className="contact-letter-fields">
                      <div className="form-field-editorial">
                        <label htmlFor="contact-name">Your Name</label>
                        <input
                          id="contact-name"
                          type="text"
                          value={formState.name}
                          onChange={(e) => setFormState((s) => ({ ...s, name: e.target.value }))}
                          placeholder="Enter your full name"
                          required
                        />
                      </div>

                      <div className="form-field-editorial">
                        <label htmlFor="contact-email">Email Address</label>
                        <input
                          id="contact-email"
                          type="email"
                          value={formState.email}
                          onChange={(e) => setFormState((s) => ({ ...s, email: e.target.value }))}
                          placeholder="your@email.com"
                          required
                        />
                      </div>

                      <div className="form-field-editorial">
                        <label htmlFor="contact-message">Your Vision or Message</label>
                        <textarea
                          id="contact-message"
                          rows={4}
                          value={formState.message}
                          onChange={(e) => setFormState((s) => ({ ...s, message: e.target.value }))}
                          placeholder="Share your bespoke jewellery vision, bridal consultation request, or creative collaboration note..."
                          required
                        />
                      </div>
                    </div>

                    <button type="submit" className="btn-gold-solid btn-shimmer form-submit-btn">
                      <span>SEND CORRESPONDENCE</span>
                      <Send size={14} />
                    </button>

                    <p className="form-disclaimer" role="status">
                      {formNotice ||
                        `Submitting opens your email client addressed directly to ${BRAND_INFO.email}.`}
                    </p>
                  </form>
                </EditorialReveal>
              </div>
            </div>
          </section>
        </main>

        {/* 12. LUXURY MAISON FOOTER */}
        <footer className="luxury-footer">
          <div className="container">
            <div className="footer-crest-divider" aria-hidden="true">
              <span className="footer-divider-line" />
              <YasaswiniMonogram size={36} />
              <span className="footer-divider-line" />
            </div>

            <div className="footer-top-grid">
              <div className="footer-brand-col">
                <YasaswiniWordmark size="lg" showSubtitle />
                <p className="footer-tagline-quote">&ldquo;{BRAND_INFO.tagline}&rdquo;</p>
                <p className="footer-motto">{BRAND_INFO.footerMotto}</p>
              </div>

              <div className="footer-nav-col">
                <h4>The Maison</h4>
                <nav aria-label="Footer Navigation">
                  <a href="#home" onClick={(e) => { e.preventDefault(); scrollToSection('#home'); }}>Home</a>
                  <a href="#collections" onClick={(e) => { e.preventDefault(); scrollToSection('#collections'); }}>Collections</a>
                  <a href="#atelier" onClick={(e) => { e.preventDefault(); scrollToSection('#atelier'); }}>The Atelier</a>
                  <a href="#story" onClick={(e) => { e.preventDefault(); scrollToSection('#story'); }}>Our Story</a>
                  <a href="#gallery" onClick={(e) => { e.preventDefault(); scrollToSection('#gallery'); }}>Gallery</a>
                  <a href="#contact" onClick={(e) => { e.preventDefault(); scrollToSection('#contact'); }}>Contact</a>
                </nav>
              </div>

              <div className="footer-nav-col">
                <h4>Collections</h4>
                <nav aria-label="Collections Navigation">
                  {COLLECTIONS_DATA.map((c, idx) => (
                    <button
                      key={c.id}
                      type="button"
                      className="footer-text-btn"
                      onClick={() => openCollectionModal(idx)}
                    >
                      {c.title}
                    </button>
                  ))}
                  <a href="#bridal" onClick={(e) => { e.preventDefault(); scrollToSection('#bridal'); }}>
                    Royal Bridal Edit
                  </a>
                </nav>
              </div>

              <div className="footer-nav-col">
                <h4>Correspondence</h4>
                <div className="footer-contact-list">
                  <span>{BRAND_INFO.designer}</span>
                  <span>{BRAND_INFO.atelierLocation}</span>
                  <span>{BRAND_INFO.hours}</span>
                  <a href={`mailto:${BRAND_INFO.email}`}>{BRAND_INFO.email}</a>
                  <a href={BRAND_INFO.github} target="_blank" rel="noreferrer">
                    GitHub Studio Archive
                  </a>
                </div>
              </div>
            </div>

            <div className="footer-bottom-bar">
              <span>&copy; 2026 YASASWINI FINE JEWELLERY STUDIO · ALL RIGHTS RESERVED</span>
              <span className="footer-script-seal">Crafted in Gold &amp; Dreams</span>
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
          onEnterAtelier={() => scrollToSection('#atelier')}
        />
      </div>
    </MotionConfig>
  );
}

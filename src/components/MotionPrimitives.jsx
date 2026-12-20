import React, { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform
} from 'framer-motion';
import { YasaswiniMonogram } from './BrandMark';

export const LUXURY_EASE = [0.22, 1, 0.36, 1];

/**
 * Brief, refined brand intro reveal on initial visit.
 * Automatically skipped when prefers-reduced-motion is enabled.
 */
export function BrandIntroOverlay() {
  const prefersReduced = useReducedMotion();
  const [visible, setVisible] = useState(!prefersReduced);

  useEffect(() => {
    if (prefersReduced) {
      setVisible(false);
      return;
    }
    const timer = setTimeout(() => setVisible(false), 1250);
    return () => clearTimeout(timer);
  }, [prefersReduced]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="brand-intro-curtain"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.65, ease: LUXURY_EASE } }}
          aria-hidden="true"
        >
          <motion.div
            className="brand-intro-inner"
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.65, ease: LUXURY_EASE }}
          >
            <motion.div
              initial={{ opacity: 0, rotate: -12, scale: 0.88 }}
              animate={{ opacity: 1, rotate: 0, scale: 1 }}
              transition={{ duration: 0.75, ease: LUXURY_EASE }}
            >
              <YasaswiniMonogram size={66} animated />
            </motion.div>
            <motion.span
              className="intro-wordmark"
              initial={{ opacity: 0, letterSpacing: '0.46em' }}
              animate={{ opacity: 1, letterSpacing: '0.32em' }}
              transition={{ duration: 0.7, delay: 0.15, ease: LUXURY_EASE }}
            >
              YASASWINI
            </motion.span>
            <motion.span
              className="intro-line"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.55, delay: 0.25, ease: LUXURY_EASE }}
            />
            <motion.span
              className="intro-tagline"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.32, ease: LUXURY_EASE }}
            >
              Fine Jewellery Studio
            </motion.span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/**
 * Editorial scroll-triggered reveal container.
 */
export function EditorialReveal({
  children,
  className = '',
  delay = 0,
  y = 24
}) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.78, delay, ease: LUXURY_EASE }}
    >
      {children}
    </motion.div>
  );
}

/**
 * Smooth curtain veil image reveal on scroll.
 */
export function ImageVeilReveal({ children, className = '', delay = 0 }) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, clipPath: 'inset(6% 0% 6% 0%)' }}
      whileInView={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.9, delay, ease: LUXURY_EASE }}
    >
      {children}
    </motion.div>
  );
}

/**
 * Animated champagne gold hairline accent.
 */
export function AnimatedGoldRule({ className = '', delay = 0.1 }) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <span className={`gold-rule-animated ${className}`} aria-hidden="true" />;
  }

  return (
    <motion.span
      className={`gold-rule-animated ${className}`}
      aria-hidden="true"
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.85, delay, ease: LUXURY_EASE }}
    />
  );
}

const GOLD_PARTICLES = [
  { id: 1, left: '14%', top: '76%', size: 2.5, duration: 13, delay: 0, drift: -42 },
  { id: 2, left: '22%', top: '64%', size: 2, duration: 15, delay: 1.8, drift: -50 },
  { id: 3, left: '31%', top: '82%', size: 3, duration: 12, delay: 0.9, drift: -36 },
  { id: 4, left: '38%', top: '42%', size: 2, duration: 16, delay: 2.6, drift: -48 },
  { id: 5, left: '46%', top: '72%', size: 2.5, duration: 14, delay: 1.1, drift: -44 },
  { id: 6, left: '53%', top: '28%', size: 2, duration: 17, delay: 3.2, drift: -38 },
  { id: 7, left: '61%', top: '84%', size: 3, duration: 13.5, delay: 0.4, drift: -52 },
  { id: 8, left: '69%', top: '54%', size: 2, duration: 15.5, delay: 2.2, drift: -40 },
  { id: 9, left: '76%', top: '78%', size: 2.5, duration: 14.5, delay: 1.5, drift: -46 },
  { id: 10, left: '84%', top: '36%', size: 2, duration: 16.5, delay: 2.9, drift: -34 },
  { id: 11, left: '89%', top: '68%', size: 3, duration: 12.5, delay: 0.7, drift: -45 },
  { id: 12, left: '18%', top: '34%', size: 2, duration: 15, delay: 3.5, drift: -32 }
];

/**
 * Restrained floating champagne-gold light motes for the hero atmosphere.
 * Automatically disabled when prefers-reduced-motion is active.
 */
export function FloatingGoldParticles() {
  const prefersReduced = useReducedMotion();
  if (prefersReduced) return null;

  return (
    <div className="hero-gold-particles" aria-hidden="true">
      {GOLD_PARTICLES.map((p) => (
        <motion.span
          key={p.id}
          className="gold-particle"
          style={{
            left: p.left,
            top: p.top,
            width: p.size,
            height: p.size
          }}
          initial={{ opacity: 0, y: 0 }}
          animate={{
            opacity: [0, 0.52, 0.18, 0.45, 0],
            y: [0, p.drift],
            x: [0, p.id % 2 === 0 ? 8 : -8]
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: 'easeInOut'
          }}
        />
      ))}
    </div>
  );
}

/**
 * Subtle vertical parallax wrapper for editorial showcase photography.
 */
export function ShowcaseParallaxFrame({ children, className = '', offset = 22 }) {
  const prefersReduced = useReducedMotion();
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start']
  });
  const y = useTransform(scrollYProgress, [0, 1], [offset, -offset]);

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div ref={ref} className={className}>
      <motion.div className="showcase-parallax-track" style={{ y }}>
        {children}
      </motion.div>
    </div>
  );
}

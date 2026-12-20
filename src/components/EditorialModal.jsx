import React, { useEffect } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { X, ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import SafeImage from './SafeImage';
import { LUXURY_EASE } from './MotionPrimitives';

export default function EditorialModal({
  item,
  onClose,
  onEnterAtelier,
  onPrev,
  onNext,
  positionLabel
}) {
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (!item) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft' && onPrev) onPrev();
      if (e.key === 'ArrowRight' && onNext) onNext();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [item, onClose, onPrev, onNext]);

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          className="editorial-modal-overlay"
          role="dialog"
          aria-modal="true"
          aria-label={item.title}
          onClick={onClose}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28 }}
        >
          <motion.div
            className="editorial-modal"
            onClick={(e) => e.stopPropagation()}
            initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.36, ease: LUXURY_EASE }}
          >
            <button
              type="button"
              className="modal-close-btn"
              onClick={onClose}
              aria-label="Close detail view"
            >
              <X size={18} />
            </button>

            <div className="modal-media">
              <div className="modal-media-frame">
                <SafeImage
                  src={item.image}
                  alt={item.title}
                  className="modal-img"
                  fallbackLabel={item.title}
                  loading="eager"
                />
              </div>
              {positionLabel && (
                <div className="modal-media-caption">
                  <span>{positionLabel}</span>
                  {(onPrev || onNext) && (
                    <div className="modal-nav-arrows">
                      <button
                        type="button"
                        className="modal-arrow-btn"
                        onClick={onPrev}
                        aria-label="Previous plate"
                      >
                        <ChevronLeft size={16} />
                      </button>
                      <button
                        type="button"
                        className="modal-arrow-btn"
                        onClick={onNext}
                        aria-label="Next plate"
                      >
                        <ChevronRight size={16} />
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>

            <div className="modal-body">
              <span className="eyebrow">{item.eyebrow}</span>
              <h3>{item.title}</h3>
              <p className="modal-lead">{item.description}</p>

              {item.details && item.details.length > 0 && (
                <dl className="modal-specs">
                  {item.details.map((entry) => (
                    <div key={entry.label}>
                      <dt>{entry.label}</dt>
                      <dd>{entry.value}</dd>
                    </div>
                  ))}
                </dl>
              )}

              {item.inspirationNote && (
                <div className="modal-note">
                  <span>DESIGN INSPIRATION</span>
                  <p>{item.inspirationNote}</p>
                </div>
              )}

              <div className="modal-actions">
                {item.showAtelierCta && (
                  <button
                    type="button"
                    className="btn-gold-solid"
                    onClick={() => {
                      onClose();
                      onEnterAtelier();
                    }}
                  >
                    <span>Explore in 3D Atelier</span>
                    <ArrowUpRight size={15} />
                  </button>
                )}
                <button type="button" className="btn-gold-outline" onClick={onClose}>
                  Return to Salon
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

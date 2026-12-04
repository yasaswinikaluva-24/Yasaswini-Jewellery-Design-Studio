import React, { useEffect } from 'react';
import { X, ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import SafeImage from './SafeImage';

export default function EditorialModal({
  item,
  onClose,
  onEnterAtelier,
  onPrev,
  onNext,
  positionLabel
}) {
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

  if (!item) return null;

  return (
    <div
      className="editorial-modal-overlay"
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      onClick={onClose}
    >
      <div className="editorial-modal" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="modal-close-btn"
          onClick={onClose}
          aria-label="Close detail view"
        >
          <X size={19} />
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
                className="btn-primary-dark"
                onClick={() => {
                  onClose();
                  onEnterAtelier();
                }}
              >
                <span>Inspect 3D Ring Study</span>
                <ArrowUpRight size={15} />
              </button>
            )}
            <button type="button" className="btn-outline-dark" onClick={onClose}>
              Return to Portfolio
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

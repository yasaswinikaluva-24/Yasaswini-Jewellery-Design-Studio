import React, { useState } from 'react';

export default function SafeImage({
  src,
  alt,
  className = '',
  fallbackLabel = 'Atelier Visual Study',
  loading = 'lazy'
}) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div className={`image-fallback ${className}`} role="img" aria-label={alt}>
        <span className="image-fallback-crest">Y</span>
        <span className="image-fallback-label">{fallbackLabel}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      loading={loading}
      onError={() => setFailed(true)}
    />
  );
}

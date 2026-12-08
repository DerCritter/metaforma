import React from 'react';

/** Hairline icon set: 1px strokes to match the rule system. */
export const Arrow: React.FC<{ className?: string; left?: boolean }> = ({ className, left }) => (
  <svg className={className} width="18" height="10" viewBox="0 0 18 10" fill="none" stroke="currentColor" strokeWidth="1" aria-hidden="true" style={left ? { transform: 'scaleX(-1)' } : undefined}>
    <path d="M0 5h17M12.5 0.5 17 5l-4.5 4.5" />
  </svg>
);

export const Chevrons: React.FC = () => (
  <svg width="20" height="10" viewBox="0 0 20 10" fill="none" stroke="currentColor" strokeWidth="1.25" aria-hidden="true">
    <path d="M5 1 1 5l4 4M15 1l4 4-4 4" />
  </svg>
);

import React from 'react';

export const PixelDog: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 16 16"
    className={`w-8 h-8 animate-pet-walk drop-shadow-md ${className}`}
    shapeRendering="crispEdges"
    aria-hidden="true"
  >
    <rect x="3" y="4" width="3" height="3" fill="#FACC15" />
    <rect x="2" y="5" width="1" height="2" fill="#92400E" />
    <rect x="5" y="5" width="1" height="1" fill="#111" />
    <rect x="2" y="6" width="1" height="1" fill="#111" />
    <rect x="5" y="7" width="7" height="4" fill="#F59E0B" />
    <rect x="12" y="6" width="2" height="2" fill="#FACC15" />
    <rect x="5" y="11" width="2" height="3" fill="#92400E" />
    <rect x="10" y="11" width="2" height="3" fill="#92400E" />
  </svg>
);

export const PixelCompanion: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 16 16"
    className={`w-8 h-8 animate-pet-walk drop-shadow-md ${className}`}
    shapeRendering="crispEdges"
    aria-hidden="true"
  >
    <rect x="4" y="2" width="2" height="3" fill="#6B7280" />
    <rect x="10" y="2" width="2" height="3" fill="#6B7280" />
    <rect x="3" y="5" width="10" height="8" fill="#6B7280" />
    <rect x="5" y="8" width="6" height="5" fill="#F4F2EB" />
    <rect x="5" y="6" width="1" height="1" fill="#111" />
    <rect x="10" y="6" width="1" height="1" fill="#111" />
    <rect x="7" y="7" width="2" height="1" fill="#111" />
    <rect x="4" y="13" width="3" height="2" fill="#374151" />
    <rect x="9" y="13" width="3" height="2" fill="#374151" />
  </svg>
);

export const PixelFox: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 16 16"
    className={`w-8 h-8 animate-pet-walk drop-shadow-md ${className}`}
    shapeRendering="crispEdges"
    aria-hidden="true"
  >
    <rect x="3" y="3" width="2" height="2" fill="#FF5500" />
    <rect x="7" y="3" width="2" height="2" fill="#FF5500" />
    <rect x="3" y="5" width="6" height="4" fill="#FF5500" />
    <rect x="4" y="6" width="1" height="1" fill="#111" />
    <rect x="7" y="6" width="1" height="1" fill="#111" />
    <rect x="5" y="8" width="2" height="1" fill="#fff" />
    <rect x="5" y="9" width="7" height="3" fill="#FF5500" />
    <rect x="12" y="8" width="3" height="3" fill="#fff" />
    <rect x="5" y="12" width="2" height="2" fill="#111" />
    <rect x="10" y="12" width="2" height="2" fill="#111" />
  </svg>
);

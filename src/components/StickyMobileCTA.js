'use client';

import { useState, useEffect } from 'react';
import './StickyMobileCTA.css';

export default function StickyMobileCTA() {
  const [isVisible, setIsVisible] = useState(true);

  return (
    <div className={`sticky-mobile-cta ${isVisible ? 'visible' : ''}`}>
      <a href="tel:+919876543210" className="cta-btn cta-call">
        <span className="icon">☎</span>
        <span className="text">CALL</span>
      </a>
      <a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer" className="cta-btn cta-whatsapp">
        <span className="icon">💬</span>
        <span className="text">WHATSAPP</span>
      </a>
      <button 
        className="cta-close" 
        onClick={() => setIsVisible(false)}
        aria-label="Close"
      >
        ✕
      </button>
    </div>
  );
}

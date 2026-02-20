'use client';

import { useState, useEffect } from 'react';
import './FloatingCTA.css';

export default function FloatingCTA() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 300);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {isVisible && (
        <a 
          href="https://wa.me/919876543210" 
          target="_blank" 
          rel="noopener noreferrer"
          className="floating-whatsapp"
          aria-label="Chat with us on WhatsApp"
        >
          <span className="whatsapp-icon">💬</span>
          <span className="whatsapp-text">Chat</span>
        </a>
      )}

      {isVisible && (
        <a 
          href="tel:+919876543210" 
          className="floating-call"
          aria-label="Call us"
        >
          <span className="call-icon">☎</span>
        </a>
      )}
    </>
  );
}

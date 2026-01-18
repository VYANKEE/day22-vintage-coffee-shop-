import React from 'react';
import { Coffee } from 'lucide-react';

const Footer = () => {
  return (
    <footer style={{ padding: '80px 0', borderTop: '1px solid #221d1a', textAlign: 'center', background: '#0f0c0a' }}>
      <Coffee size={40} color="#c6a66d" strokeWidth={1} style={{ marginBottom: '20px' }} />
      <h2 style={{ fontSize: '2rem', marginBottom: '20px', letterSpacing: '2px' }}>The Velvet Bean</h2>
      <p style={{ color: '#555', fontFamily: 'Satoshi, sans-serif' }}>
        EST. 1924 • MADE WITH <span style={{ color: '#c6a66d' }}>♥</span> IN DIGITAL
      </p>
    </footer>
  );
};

export default Footer;
import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

const ContentBlock = ({ script, title, text, img, reverse }) => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate Text part
      gsap.from(".block-text", {
        y: 60, opacity: 0, duration: 1.2, ease: "power3.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 70%" }
      });
      // Animate Image part with parallax feel
      gsap.from(".block-img-wrapper", {
        y: 100, scale: 0.95, opacity: 0, duration: 1.5, ease: "power3.out", delay: 0.2,
        scrollTrigger: { trigger: sectionRef.current, start: "top 70%", scrub: 1 }
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  // Dynamic grid direction based on 'reverse' prop
  const gridStyle = {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '100px',
    alignItems: 'center',
    direction: reverse ? 'rtl' : 'ltr' // RTL flips the column order
  };

  const textStyle = { textAlign: reverse ? 'right' : 'left', direction: 'ltr' };

  return (
    <section ref={sectionRef} style={{ background: '#0f0c0a', padding: '150px 0' }}>
      <div className="container" style={gridStyle}>
        
        <div className="block-text" style={textStyle}>
          <span className="script-text" style={{ fontSize: '2.5rem' }}>{script}</span>
          <h2 style={{ fontSize: '3.5rem', marginBottom: '30px', lineHeight: 1.1 }}>{title}</h2>
          <p style={{ color: '#a89f91', lineHeight: 1.9, fontSize: '1.15rem', fontFamily: 'Satoshi, sans-serif' }}>
            {text}
          </p>
        </div>

        <div className="block-img-wrapper" style={{ height: '600px', overflow: 'hidden', borderRadius: '4px', border: '1px solid #3e2718' }}>
          <img 
            src={img} 
            alt={title} 
            style={{ width: '100%', height: '120%', objectFit: 'cover', filter: 'sepia(0.4) contrast(1.1)', transform: 'translateY(-10%)' }} 
          />
        </div>

      </div>
    </section>
  );
};

export default ContentBlock;
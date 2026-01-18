import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

const Story = () => {
  const storyRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Text Slide Up
      gsap.from(".story-text", {
        y: 50, opacity: 0, duration: 1,
        scrollTrigger: { trigger: storyRef.current, start: "top 60%" }
      });
      // Image Reveal
      gsap.from(".story-img", {
        scale: 0.9, opacity: 0, duration: 1.5, delay: 0.2,
        scrollTrigger: { trigger: storyRef.current, start: "top 60%" }
      });
    }, storyRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={storyRef} style={{ background: '#0f0c0a' }}>
      <div className="container" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '80px', alignItems: 'center' }}>
        
        <div className="story-text">
          <span className="script-text">Our Philosophy</span>
          <h2 style={{ fontSize: '3.5rem', marginBottom: '30px' }}>Brewed with <br /> Patience</h2>
          <p style={{ color: '#999', lineHeight: 1.8, fontSize: '1.1rem' }}>
            In a world of instant gratification, we choose the long road. 
            Sourced from the misty highlands, our beans are roasted in antique iron drums 
            to preserve the soulful aroma that feels like a warm memory.
          </p>
        </div>

        <div className="image-wrapper" style={{ overflow: 'hidden' }}>
          <img 
            className="story-img"
            src="https://images.unsplash.com/photo-1507133750069-775b0f0da746?q=80&w=1000&auto=format&fit=crop" 
            alt="Barista Pouring" 
            style={{ width: '100%', borderRadius: '4px', filter: 'sepia(0.3) contrast(1.1)' }} 
          />
        </div>

      </div>
    </section>
  );
};

export default Story;
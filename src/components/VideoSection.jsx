import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

const VideoSection = () => {
  const containerRef = useRef(null);
  const videoWrapperRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(videoWrapperRef.current, {
        scale: 0.9,
        opacity: 0,
        duration: 1.5,
        ease: "power3.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%",
          end: "bottom 20%",
          toggleActions: "play none none reverse"
        }
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} style={{ padding: '100px 0', background: '#0a0806' }}>
      
      {/* Heading */}
      <div className="container" style={{ textAlign: 'center', marginBottom: '40px' }}>
         <span className="script-text" style={{ fontSize: '2.5rem' }}>The Atmosphere</span>
         <h2 style={{ fontSize: '3rem' }}>A Moment in Time</h2>
      </div>

      {/* Video Wrapper */}
      <div 
        ref={videoWrapperRef}
        style={{ 
        width: '90%', 
        maxWidth: '1200px', 
        margin: '0 auto', 
        position: 'relative', 
        borderRadius: '8px', 
        overflow: 'hidden',
        boxShadow: '0 20px 50px rgba(0,0,0,0.5)',
        aspectRatio: '16/9', // YouTube video ratio
        background: '#000'
      }}>
        
        {/* Vintage Overlay (Taaki YouTube thoda aesthetic lage) */}
        <div style={{
          position: 'absolute',
          top: 0, left: 0, width: '100%', height: '100%',
          background: 'rgba(198, 166, 109, 0.1)', // Gold tint
          pointerEvents: 'none', // Click neeche jane do
          zIndex: 2,
          mixBlendMode: 'sepia'
        }}></div>

        {/* YouTube Iframe Embed */}
        <iframe 
          width="100%" 
          height="100%" 
          src="https://www.youtube.com/embed/0jIeCAOkgcQ?autoplay=1&mute=1&controls=0&loop=1&playlist=0jIeCAOkgcQ&playsinline=1&rel=0&showinfo=0&iv_load_policy=3" 
          title="Coffee Shop Ambience" 
          frameBorder="0" 
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
          allowFullScreen
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            pointerEvents: 'none' // User pause na kar paye (Background feel)
          }}
        ></iframe>

      </div>
    </section>
  );
};

export default VideoSection;
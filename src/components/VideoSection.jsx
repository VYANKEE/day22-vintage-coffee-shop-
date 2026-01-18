import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { Volume2, VolumeX } from 'lucide-react'; // Icons for sound
import coffeeVideo from '../assets/video.mp4'; // Tumhara local video

const VideoSection = () => {
  const containerRef = useRef(null);
  const videoRef = useRef(null);
  
  // Sound handle karne ke liye State
  const [isMuted, setIsMuted] = useState(true);

  const toggleSound = () => {
    setIsMuted(!isMuted);
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(videoRef.current, {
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
      <div style={{ 
        width: '90%',       // Thoda side margin diya taaki neat lage
        maxWidth: '1200px', // Bohot bada na ho jaye
        margin: '0 auto',   // Center karne ke liye
        position: 'relative', 
        borderRadius: '8px', 
        overflow: 'hidden',
        boxShadow: '0 20px 50px rgba(0,0,0,0.5)' 
      }}>
        
        {/* Video Element */}
        <video 
          ref={videoRef}
          autoPlay 
          loop 
          muted={isMuted} // React state controls mute
          playsInline
          style={{ 
            width: '100%', 
            height: 'auto',   // FIX: Auto height rakha taaki crop na ho
            display: 'block', // Extra spacing hatane ke liye
            filter: 'sepia(0.2)' 
          }}
        >
          <source src={coffeeVideo} type="video/mp4" />
          Your browser does not support the video tag.
        </video>

        {/* --- SOUND BUTTON (Overlay) --- */}
        <button 
          onClick={toggleSound}
          style={{
            position: 'absolute',
            bottom: '30px',
            right: '30px',
            background: 'rgba(0, 0, 0, 0.6)',
            border: '1px solid #c6a66d',
            borderRadius: '50%',
            width: '50px',
            height: '50px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            color: '#c6a66d',
            transition: 'all 0.3s ease',
            zIndex: 10
          }}
        >
          {isMuted ? <VolumeX size={24} /> : <Volume2 size={24} />}
        </button>

      </div>
    </section>
  );
};

export default VideoSection;
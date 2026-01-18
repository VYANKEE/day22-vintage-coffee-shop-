import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ArrowDown } from 'lucide-react';
import { motion } from 'framer-motion';

const Hero = ({ onMouseEnter, onMouseLeave }) => {
  const heroRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Stronger Parallax Background
      gsap.to(".hero-bg", {
        yPercent: 40, // Increased parallax movement
        ease: "none",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true
        }
      });

      // 2. Dramatic Text Reveal
      const tl = gsap.timeline({ delay: 0.8 });
      tl.fromTo(".hero-line span", 
        { y: "120%", skewY: 10, opacity: 0 },
        { y: "0%", skewY: 0, opacity: 1, duration: 1.8, stagger: 0.15, ease: "expo.out" }
      );
      
      gsap.fromTo(".hero-sub", 
         { opacity: 0, y: 20 }, 
         { opacity: 1, y: 0, duration: 1, delay: 2 }
      );

    }, heroRef);
    return () => ctx.revert();
  }, []);

  const styles = {
    hero: { height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', position: 'relative' },
    // Added dark overlay gradient
    overlay: { position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', background: 'linear-gradient(to bottom, rgba(15,12,10,0.4), rgba(15,12,10,0.8))', zIndex: 1 },
    bg: { position: 'absolute', top: 0, left: 0, width: '100%', height: '140%', objectFit: 'cover', filter: 'sepia(0.3) brightness(0.8)', zIndex: 0 },
    content: { zIndex: 3, textAlign: 'center' },
    heading: { fontSize: '10vw', lineHeight: 0.85, color: '#e8ded3', textShadow: '0 10px 30px rgba(0,0,0,0.5)' },
    line: { overflow: 'hidden', display: 'block' },
    word: { display: 'inline-block' }
  };

  return (
    <section ref={heroRef} style={styles.hero}>
      <img 
  className="hero-bg" 
  src="https://images.unsplash.com/photo-1511920170033-f8396924c348?q=80&w=2000&auto=format&fit=crop" 
  alt="Coffee Background" 
  style={styles.bg} 
/>
      <div style={styles.overlay}></div>
      
      <div className="container" style={styles.content}>
        <h1 style={styles.heading} onMouseEnter={onMouseEnter} onMouseLeave={onMouseLeave}>
          <span style={styles.line} className="hero-line"><span style={styles.word}>The</span></span>
          <span style={styles.line} className="hero-line"><span style={{ color: '#c6a66d', ...styles.word }}>Velvet</span></span>
          <span style={styles.line} className="hero-line"><span style={styles.word}>Bean.</span></span>
        </h1>
        <p className="hero-sub" style={{ fontFamily: 'Pinyon Script', fontSize: '2.5rem', color: '#c6a66d', marginTop: '20px' }}>Est. 1924</p>
        
        <motion.div 
          initial={{ opacity: 0, y: -20 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ delay: 3, duration: 1, repeat: Infinity, repeatType: "reverse" }}
          style={{ position: 'absolute', bottom: '40px', left: '50%', transform: 'translateX(-50%)' }}
        >
          <ArrowDown color="#c6a66d" size={36} strokeWidth={1} style={{ opacity: 0.7 }} />
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
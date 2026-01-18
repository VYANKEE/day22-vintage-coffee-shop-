import React, { useEffect, useRef, useState } from 'react';
import { ReactLenis } from 'lenis/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import photo1 from './assets/photo1.jpg';
import photo2 from './assets/photo2.jpg';
import coffeeVideo from './assets/video.mp4';

// Import Components
import Hero from './components/Hero';
import ContentBlock from './components/ContentBlock';
import VideoSection from './components/VideoSection';
import Menu from './components/Menu';
import Footer from './components/Footer';

gsap.registerPlugin(ScrollTrigger);

const App = () => {
  const cursorRef = useRef(null);
  const [cursorVariant, setCursorVariant] = useState("default");

  useEffect(() => {
    const moveCursor = (e) => {
      gsap.to(cursorRef.current, { x: e.clientX, y: e.clientY, duration: 0.2, ease: "power2.out" });
    };
    window.addEventListener("mousemove", moveCursor);
    return () => window.removeEventListener("mousemove", moveCursor);
  }, []);

  const textEnter = () => setCursorVariant("text");
  const textLeave = () => setCursorVariant("default");

  // --- UPDATED DATA WITH NEW CONTENT & FIXED IMAGES ---
  const storyData = [
    {
      script: "Our Philosophy",
      title: "Brewed with Patience",
      // New Content:
      text: "We believe time is the essential ingredient. In an era of haste, we embrace the slow roast, allowing heat to gently coax complex flavors from the bean. Our antique iron drums turn rhythmically, ensuring every batch develops the deep, soulful aroma that defines a true vintage cup. Patience isn't just a virtue; it's our method.",
      img: photo1,
      reverse: false
    },
    {
      script: "The Origin",
      title: "Soil & Soul",
      // New Content:
      text: "Our journey begins in the rich, volcanic earth of distant highlands. We source exclusively from small-holder farmers who tend their crops by hand, respecting the ancient rhythms of the soil. Every bean carries the unique story of its origin—a covenant between nature and the dedicated hands that nurture it before it reaches yours.",
      // Fixed Image Link:
      img: photo2 ,
      reverse: true
    },
     {
      script: "The Ritual",
      title: "The Art of Extraction",
      // New Content:
      text: "The final act is a delicate balance of science and art. Brewing is our daily ritual, a precise dance of water temperature, grind size, and timing. Whether it's the hypnotic bloom of a pour-over or the velvet crema of espresso, we strive to unlock the fullest expression of the bean's character in every cup.",
      img: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=1000&auto=format&fit=crop",
      reverse: false
    }
  ];

  return (
    <ReactLenis root options={{ lerp: 0.06, duration: 2, smoothTouch: true }}>
      <div className="main-wrapper">
        <div className="noise-overlay"></div>
        <div ref={cursorRef} className={`cursor ${cursorVariant === "text" ? "hovered" : ""}`}></div>

        <Hero onMouseEnter={textEnter} onMouseLeave={textLeave} />
        
        <ContentBlock {...storyData[0]} />
        
        <VideoSection />
        
        <ContentBlock {...storyData[1]} />

        <ContentBlock {...storyData[2]} />

        <Menu onMouseEnter={textEnter} onMouseLeave={textLeave} />
        <Footer />
        
      </div>
    </ReactLenis>
  );
};

export default App;
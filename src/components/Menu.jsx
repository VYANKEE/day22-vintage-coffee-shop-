import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { motion } from 'framer-motion';

const Menu = ({ onMouseEnter, onMouseLeave }) => {
  const menuRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".menu-header", { opacity: 0, y: 50, duration: 1, scrollTrigger: { trigger: menuRef.current, start: "top 80%" }});
      gsap.from(".menu-card-wrapper", {
        y: 150, opacity: 0, duration: 1, stagger: 0.1, ease: "power3.out",
        scrollTrigger: { trigger: ".menu-grid", start: "top 85%" }
      });
    }, menuRef);
    return () => ctx.revert();
  }, []);

  const items = [
    { name: "Espresso Noir", price: "$4.50", desc: "Double shot. Dark, rich, and dangerous essence.", img: "https://images.unsplash.com/photo-1610632380989-680fe40816c6?q=80&w=600" },
    { name: "Golden Latte", price: "$6.00", desc: "Turmeric infused silk milk with honey.", img: "https://images.unsplash.com/photo-1553909489-cd47e0907980?q=80&w=600" },
    { name: "Vintage Pour", price: "$5.50", desc: "Slow dripped, hand brewed perfection.", img: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?q=80&w=600" },
    { name: "Mocha Ember", price: "$6.50", desc: "Raw cacao dusted over espresso flames.", img: "https://images.unsplash.com/photo-1518832553480-cd0e625ed3e6?q=80&w=600" },
    { name: "Affogato Dream", price: "$7.00", desc: "Vanilla bean gelato drowning in hot espresso.", img: "https://images.unsplash.com/photo-1599398054066-846f28917f38?q=80&w=600" },
    { name: "Cold Velvet", price: "$5.00", desc: "24-hour steep. Smooth as midnight silk.", img: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?q=80&w=600" },
  ];

  return (
    <section ref={menuRef} style={{ background: '#120f0d', padding: '180px 0' }}>
      <div className="container">
        <div className="menu-header" style={{ textAlign: 'center', marginBottom: '100px' }}>
          <span className="script-text" style={{ fontSize: '3rem' }}>The Collection</span>
          <h2 style={{ fontSize: '5rem', marginTop: '10px' }}>Curated Menu</h2>
        </div>

        <div className="menu-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '50px' }}>
          {items.map((item, index) => (
            <div key={index} className="menu-card-wrapper" onMouseEnter={onMouseEnter} onMouseLeave={onMouseLeave}>
               {/* FRAMER MOTION HOVER EFFECT */}
              <motion.div 
                className="menu-card"
                whileHover={{ 
                  scale: 1.05, 
                  backgroundColor: '#1a1613',
                  borderColor: '#c6a66d',
                  boxShadow: '0 20px 40px rgba(0,0,0,0.6)'
                }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                style={{ 
                  border: '1px solid #33261f', 
                  padding: '35px', 
                  background: '#0a0806', 
                  height: '100%', 
                  cursor: 'pointer',
                  position: 'relative'
                }}
              >
                <div style={{ overflow: 'hidden', marginBottom: '25px', height: '280px', borderRadius: '4px' }}>
                  <motion.img 
                    whileHover={{ scale: 1.15, filter: 'grayscale(0)' }}
                    transition={{ duration: 0.8 }}
                    src={item.img} 
                    alt={item.name} 
                    style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'grayscale(0.4) sepia(0.2)' }}
                  />
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '15px' }}>
                  <h3 style={{ fontSize: '1.6rem', letterSpacing: '1px' }}>{item.name}</h3>
                  <span className="script-text" style={{ fontSize: '1.8rem', color: '#c6a66d' }}>{item.price}</span>
                </div>
                <p style={{ color: '#999', fontSize: '1.1rem', fontFamily: 'Satoshi' }}>{item.desc}</p>
                
                {/* subtle hover indicator */}
                <motion.div 
                  initial={{ opacity: 0, scaleX: 0 }}
                  whileHover={{ opacity: 1, scaleX: 1 }}
                  style={{ height: '2px', width: '50px', background: '#c6a66d', marginTop: '30px', originX: 0 }}
                ></motion.div>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Menu;
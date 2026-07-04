import React, { useEffect, useRef } from 'react';
import { motion, useMotionValue, useTransform, animate } from 'framer-motion';
import RiverFlowHeading from './RiverFlowHeading';

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.4 // Wait for heading to start
    }
  }
};

const slideInVariants = {
  hidden: { opacity: 0, x: -30 },
  show: { opacity: 1, x: 0, transition: { duration: 0.8, ease: "easeOut" } }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const statVariants = {
  hidden: { opacity: 0, scale: 0.8 },
  show: { opacity: 1, scale: 1, transition: { duration: 0.5, type: "spring", stiffness: 100 } }
};

function CountUpNumber({ to }) {
  const count = useMotionValue(0);
  const rounded = useTransform(count, Math.round);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        animate(count, to, { duration: 2, ease: "easeOut" });
        observer.disconnect();
      }
    }, { threshold: 0.5 });
    
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [to]);

  return <motion.span ref={ref}>{rounded}</motion.span>;
}

export default function About() {
  return (
    <section id="story" className="bg-spidey-dark py-24 px-6 md:px-12 border-t border-white/5">
      <div className="container mx-auto overflow-hidden">
        <motion.p 
          initial="hidden" 
          whileInView="show" 
          viewport={{ once: true }} 
          variants={slideInVariants} 
          className="text-spidey-yellow text-xs tracking-widest font-oswald uppercase mb-2"
        >
          Origin Story
        </motion.p>
        
        <RiverFlowHeading 
          text="A New Hero Rises" 
          className="text-5xl md:text-6xl font-oswald text-white uppercase mb-12" 
        />

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-24"
        >
          
          {/* Left: Text */}
          <div className="flex flex-col gap-6 font-inter text-white/60 text-sm leading-relaxed">
            <motion.p variants={itemVariants}>
              Teenager Miles Morales is adjusting to his new home while following in the footsteps of his mentor, Peter Parker, as a new Spider-Man.
            </motion.p>
            <motion.p variants={itemVariants}>
              But when a fierce power struggle threatens to destroy his new home, the aspiring hero realizes that with great power, there must also come great responsibility.
            </motion.p>
            <motion.p variants={itemVariants}>
              To save all of Marvel's New York, Miles must take up the mantle of Spider-Man and own it.
            </motion.p>
          </div>

          {/* Right: Stats Grid */}
          <div className="grid grid-cols-2 gap-8">
            <motion.div variants={statVariants} className="flex flex-col">
              <span className="text-5xl md:text-6xl font-oswald text-spidey-yellow">
                <CountUpNumber to={17} />
              </span>
              <span className="text-xs font-oswald text-white/40 uppercase tracking-widest mt-1">Age</span>
            </motion.div>
            <motion.div variants={statVariants} className="flex flex-col">
              <span className="text-4xl md:text-5xl font-oswald text-spidey-yellow uppercase pt-1 md:pt-2">Harlem</span>
              <span className="text-xs font-oswald text-white/40 uppercase tracking-widest mt-1">City</span>
            </motion.div>
            <motion.div variants={statVariants} className="flex flex-col">
              <span className="text-4xl md:text-5xl font-oswald text-spidey-yellow uppercase pt-1 md:pt-2">Crimson</span>
              <span className="text-xs font-oswald text-white/40 uppercase tracking-widest mt-1">Suit</span>
            </motion.div>
            <motion.div variants={statVariants} className="flex flex-col">
              <span className="text-5xl md:text-6xl font-oswald text-spidey-yellow uppercase">MAX</span>
              <span className="text-xs font-oswald text-white/40 uppercase tracking-widest mt-1">Power Level</span>
            </motion.div>
          </div>

        </motion.div>
      </div>
    </section>
  );
}

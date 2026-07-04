import React, { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
};

export default function Hero() {
  const heroRef = useRef(null);
  const eyebrowRef = useRef(null);
  const mainHeadingRef = useRef(null);
  const subHeadingRef = useRef(null);
  const descRef = useRef(null);
  const btnRef = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.1 }); // slight delay so it doesn't fire before paint

      // 1. Eyebrow: fade in + slide right
      tl.fromTo(eyebrowRef.current,
        { opacity: 0, x: -20 },
        { opacity: 1, x: 0, duration: 0.4, ease: "power2.out" }
      );

      // 2. Main Heading: rise up staggered
      tl.fromTo(".char-inner",
        { y: "100%", opacity: 0 },
        {
          y: "0%", 
          opacity: 1,
          duration: 0.6,
          stagger: 0.05,
          ease: "back.out(1.2)"
        },
        0.2 // Starts at 0.2s absolute time
      );

      // Glitch effect on the wrapper right when characters start rising
      tl.to(mainHeadingRef.current, {
        x: 5,
        duration: 0.03,
        yoyo: true,
        repeat: 5,
        ease: "steps(1)"
      }, 0.2);

      // 3. Subtext
      tl.fromTo(subHeadingRef.current,
        { opacity: 0, scale: 0.9 },
        { opacity: 1, scale: 1, duration: 0.5, ease: "power2.out" },
        "-=0.2" // Overlap slightly with heading completion
      );

      // 4. Description
      tl.fromTo(descRef.current,
        { opacity: 0, y: 15 },
        { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" },
        "-=0.3" // Overlap
      );

      // 5. Button
      tl.fromTo(btnRef.current,
        { opacity: 0, scale: 0.95 },
        { opacity: 1, scale: 1, duration: 0.4, ease: "power2.out" },
        "-=0.3"
      );

      // Subtle pulse glow
      tl.to(btnRef.current, {
        boxShadow: "0 0 20px rgba(255,255,255,0.25)",
        duration: 0.4,
        yoyo: true,
        repeat: 1,
        ease: "power1.inOut"
      });

    }, heroRef);

    return () => ctx.revert();
  }, []);
  return (
    <section id="home" className="min-h-screen bg-spidey-red relative overflow-hidden flex items-center pt-20">
      {/* Background Image */}
      <img 
        src="/images/hero-bg.jpg" 
        alt="Miles Morales" 
        className="absolute inset-0 w-full h-full object-cover object-top md:object-right z-0"
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/95 via-black/40 to-black/80 z-[1]"></div>

      {/* Giant Background Text */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden z-[2]">
        <span className="text-[20vw] font-black font-oswald text-white opacity-10 select-none leading-none">
          SPIDER
        </span>
      </div>

      <div className="container mx-auto px-6 md:px-12 relative z-20 grid grid-cols-1 md:grid-cols-3 gap-8 items-center h-full py-12 md:py-0">
        
        {/* LEFT */}
        <div ref={heroRef} className="flex flex-col gap-4">
          <p ref={eyebrowRef} className="text-xs tracking-widest text-white/60 font-oswald uppercase">
            Marvel's
          </p>
          
          <h1 ref={mainHeadingRef} className="text-6xl md:text-8xl font-black font-oswald text-white leading-none flex flex-wrap">
            {"SPIDER-MAN".split('').map((char, i) => (
              <span key={i} className="inline-block overflow-hidden relative pb-1">
                <span className="char-inner inline-block will-change-transform transform translate-y-full opacity-0">
                  {char}
                </span>
              </span>
            ))}
          </h1>
          
          <h2 ref={subHeadingRef} className="text-3xl md:text-4xl italic text-spidey-yellow font-oswald opacity-0">
            Miles Morales
          </h2>
          
          <p ref={descRef} className="font-inter text-white/70 max-w-xs text-sm leading-relaxed mt-4 opacity-0">
            Experience the rise of Miles Morales as the new hero masters incredible, explosive new powers to become his own Spider-Man.
          </p>
          
          <div className="mt-8">
            <button ref={btnRef} className="bg-white text-black px-8 py-3 font-bold font-oswald tracking-wider hover:bg-spidey-yellow transition-colors inline-block opacity-0">
              PRE-ORDER NOW
            </button>
          </div>
        </div>

        {/* CENTER */}
        <div className="hidden md:block"></div>

        {/* RIGHT */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="flex flex-col justify-center gap-8 items-start md:items-end text-left md:text-right h-full"
        >
          <motion.div variants={itemVariants} className="flex flex-col gap-4 items-start md:items-end">
            <p className="text-xs tracking-widest font-oswald text-white/60 uppercase drop-shadow-md">
              Game Reviews
            </p>
            
            <div className="flex gap-6">
              <div className="flex flex-col items-center gap-2">
                <div className="rounded-full bg-white/5 backdrop-blur-[8px] border border-white/15 shadow-[0_8px_32px_rgba(0,0,0,0.3)] w-14 h-14 flex items-center justify-center font-oswald text-xl text-white transition-all hover:bg-white/10">
                  9.5
                </div>
                <div className="text-xs font-oswald text-white uppercase drop-shadow-md">IGN</div>
              </div>
              <div className="flex flex-col items-center gap-2">
                <div className="rounded-full bg-white/5 backdrop-blur-[8px] border border-white/15 shadow-[0_8px_32px_rgba(0,0,0,0.3)] w-14 h-14 flex items-center justify-center font-oswald text-xl text-white transition-all hover:bg-white/10">
                  9.0
                </div>
                <div className="text-xs font-oswald text-white uppercase drop-shadow-md">GameSpot</div>
              </div>
            </div>
          </motion.div>
        </motion.div>

      </div>
    </section>
  );
}

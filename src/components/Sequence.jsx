import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const frameCount = 138;

const texts = [
  <>EVERY HERO HAS A <span className="text-spidey-red">BEGINNING</span></>,
  <>POWER COMES AT A <span className="text-spidey-yellow">COST</span></>,
  <>HARLEM NEEDS A PROTECTOR</>,
  <>BECOME THE <span className="text-spidey-red">SPIDER-MAN</span></>
];

export default function Sequence() {
  const canvasRef = useRef(null);
  const sectionRef = useRef(null);
  const textRefs = useRef([]);
  const [loadedCount, setLoadedCount] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  const frameObj = useRef({ frame: 0 });
  
  const images = useRef([]);

  useEffect(() => {
    let loaded = 0;
    for (let i = 1; i <= frameCount; i++) {
      const img = new Image();
      const paddedIndex = i.toString().padStart(3, '0');
      img.src = `/images/sequence/frame-${paddedIndex}.jpg`;
      img.onload = () => {
        loaded++;
        setLoadedCount(loaded);
        if (loaded === frameCount) {
          setIsLoaded(true);
        }
      };
      img.onerror = () => {
        loaded++;
        setLoadedCount(loaded);
        if (loaded === frameCount) {
          setIsLoaded(true);
        }
      }
      images.current.push(img);
    }
  }, []);

  useEffect(() => {
    if (!isLoaded || !canvasRef.current || !sectionRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');

    const renderFrame = (index) => {
      if (!images.current[index]) return;
      const img = images.current[index];
      if (!img.complete || img.naturalWidth === 0) return;
      
      const displayWidth = window.innerWidth;
      const displayHeight = window.innerHeight;

      const canvasRatio = displayWidth / displayHeight;
      const imgRatio = img.width / img.height;
      
      let drawWidth, drawHeight, offsetX, offsetY;

      if (imgRatio > canvasRatio) {
        drawHeight = displayHeight;
        drawWidth = img.width * (displayHeight / img.height);
        offsetX = (displayWidth - drawWidth) / 2;
        offsetY = 0;
      } else {
        drawWidth = displayWidth;
        drawHeight = img.height * (displayWidth / img.width);
        offsetX = 0;
        offsetY = (displayHeight - drawHeight) / 2;
      }

      ctx.clearRect(0, 0, displayWidth, displayHeight);
      ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
    };

    const resizeCanvas = () => {
      const dpr = window.devicePixelRatio || 1;
      const displayWidth = window.innerWidth;
      const displayHeight = window.innerHeight;

      // Set actual canvas size to higher resolution based on device pixel ratio
      canvas.width = displayWidth * dpr;
      canvas.height = displayHeight * dpr;
      
      // Keep CSS size equal to viewport size
      canvas.style.width = `${displayWidth}px`;
      canvas.style.height = `${displayHeight}px`;

      // Scale context so drawing calculations use CSS dimensions
      ctx.scale(dpr, dpr);

      renderFrame(Math.round(frameObj.current.frame));
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    let gsapCtx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "+=400%", // 4x scroll height for scrubbing duration
          scrub: 1, // Add 1s smoothing to scrub
          pin: true,
        }
      });

      tl.to(frameObj.current, {
        frame: frameCount - 1,
        snap: "frame",
        ease: "none",
        duration: 100,
        onUpdate: () => renderFrame(Math.round(frameObj.current.frame))
      }, 0);

      // T1: 10 - 25
      tl.to(textRefs.current[0], { opacity: 1, duration: 5, ease: "power1.inOut" }, 10);
      tl.to(textRefs.current[0], { opacity: 0, duration: 5, ease: "power1.inOut" }, 25);

      // T2: 35 - 50
      tl.to(textRefs.current[1], { opacity: 1, duration: 5, ease: "power1.inOut" }, 35);
      tl.to(textRefs.current[1], { opacity: 0, duration: 5, ease: "power1.inOut" }, 50);

      // T3: 60 - 75
      tl.to(textRefs.current[2], { opacity: 1, duration: 5, ease: "power1.inOut" }, 60);
      tl.to(textRefs.current[2], { opacity: 0, duration: 5, ease: "power1.inOut" }, 75);

      // T4: 85 - 95
      tl.to(textRefs.current[3], { opacity: 1, duration: 5, ease: "power1.inOut" }, 85);
      tl.to(textRefs.current[3], { opacity: 0, duration: 5, ease: "power1.inOut" }, 95);

    }, sectionRef);

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      gsapCtx.revert();
    };
  }, [isLoaded]);

  return (
    <section ref={sectionRef} className="relative w-full h-screen bg-black overflow-hidden z-10">
      {!isLoaded && (
        <div className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-black">
          <div className="w-16 h-16 border-4 border-white/10 border-t-spidey-red rounded-full animate-spin mb-6"></div>
          <p className="text-white/60 font-oswald tracking-widest text-sm uppercase">
            Loading Assets... {Math.round((loadedCount / frameCount) * 100)}%
          </p>
        </div>
      )}

      <canvas 
        ref={canvasRef} 
        className="absolute inset-0 w-full h-full z-0 block"
      />

      {/* Dark overlay specifically tailored to make text pop against bright frames */}
      <div className="absolute inset-0 z-10 pointer-events-none bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-transparent via-black/40 to-black/90" />

      <div className="absolute inset-0 z-20 flex flex-col items-center justify-center pointer-events-none px-6 text-center">
        {texts.map((text, i) => (
          <h2
            key={i}
            ref={el => textRefs.current[i] = el}
            className="absolute text-5xl md:text-7xl lg:text-8xl font-black font-oswald text-white uppercase shadow-black opacity-0 tracking-widest max-w-5xl leading-tight"
            style={{ textShadow: '0 4px 24px rgba(0,0,0,0.8), 0 2px 4px rgba(0,0,0,1)' }}
          >
            {text}
          </h2>
        ))}
      </div>
    </section>
  );
}

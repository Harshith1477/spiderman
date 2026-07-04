import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function RiverFlowHeading({ 
  text, 
  className = "", 
  as: Component = "h2" 
}) {
  const containerRef = useRef(null);
  
  // Split text by space, keeping words intact.
  const words = text.split(" ");

  useEffect(() => {
    if (!containerRef.current) return;

    let ctx = gsap.context(() => {
      gsap.fromTo(".word-inner", 
        { y: "100%", opacity: 0 },
        {
          y: "0%",
          opacity: 1,
          duration: 0.8,
          stagger: 0.08, // Stagger delay as requested
          ease: "power3.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 85%", // Trigger when heading enters viewport
            toggleActions: "play none none none" // Play once
          }
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, [text]);

  return (
    <Component ref={containerRef} className={className}>
      {words.map((word, i) => (
        <React.Fragment key={i}>
          <span className="inline-block overflow-hidden relative align-bottom pb-[0.1em] -mb-[0.1em]">
            <span className="word-inner inline-block will-change-transform transform translate-y-full opacity-0">
              {word}
            </span>
          </span>
          {i < words.length - 1 && " "}
        </React.Fragment>
      ))}
    </Component>
  );
}

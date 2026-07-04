import React, { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';

export default function FooterVideo() {
  const sectionRef = useRef(null);
  const videoRef = useRef(null);
  const [isMuted, setIsMuted] = useState(true);

  useEffect(() => {
    const videoElement = videoRef.current;
    const sectionElement = sectionRef.current;
    if (!videoElement || !sectionElement) return;

    const observerOptions = {
      root: null,
      rootMargin: '200px',
      threshold: 0.4
    };

    const handleIntersect = (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          videoElement.play().catch(error => console.log('Autoplay prevented:', error));
        } else {
          videoElement.pause();
        }
      });
    };

    const observer = new IntersectionObserver(handleIntersect, observerOptions);
    observer.observe(sectionElement);

    return () => {
      observer.unobserve(sectionElement);
      observer.disconnect();
    };
  }, []);

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !videoRef.current.muted;
      setIsMuted(videoRef.current.muted);
    }
  };

  return (
    <section ref={sectionRef} className="relative w-full h-[80vh] bg-[#0A0A0A] overflow-hidden">
      {/* Top Gradient Overlay for smooth transition from above section */}
      <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-[#0A0A0A] to-transparent z-10 pointer-events-none"></div>
      
      <video 
        ref={videoRef}
        src="https://www.image2url.com/r2/default/videos/1781896192861-b7f3fb98-97f9-4954-b5d1-6f13bbfbeedf.mp4"
        className="absolute inset-0 w-full h-full object-cover z-0"
        muted={isMuted}
        playsInline
        preload="metadata"
        loop
      />

      {/* Bottom Gradient Overlay for smooth transition into footer */}
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-[#0A0A0A] to-transparent z-10 pointer-events-none"></div>

      {/* Unmute Toggle Button */}
      <button 
        onClick={toggleMute}
        className="absolute bottom-10 right-10 z-20 w-12 h-12 flex items-center justify-center rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white hover:bg-white/20 hover:scale-105 transition-all shadow-[0_8px_32px_rgba(0,0,0,0.3)] cursor-pointer"
        aria-label={isMuted ? "Unmute video" : "Mute video"}
      >
        {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
      </button>
    </section>
  );
}

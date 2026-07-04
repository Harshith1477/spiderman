import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Zap, EyeOff, Flame } from 'lucide-react';
import RiverFlowHeading from './RiverFlowHeading';

const powers = [
  {
    icon: Zap,
    name: "BIO-ELECTRICITY",
    desc: "Miles can generate massive blasts of bio-electricity, venom blasting enemies and powering up his attacks with stunning effects."
  },
  {
    icon: EyeOff,
    name: "CAMOUFLAGE",
    desc: "Master the art of stealth. Miles can turn completely invisible, allowing him to sneak past enemies or set up devastating takedowns."
  },
  {
    icon: Flame,
    name: "VENOM STRIKE",
    desc: "Channel bio-electric energy into explosive physical attacks. A concentrated burst that can send even the toughest foes flying."
  }
];

function PowerCard({ power, index }) {
  const cardRef = useRef(null);
  const [rotate, setRotate] = useState({ x: 0, y: 0 });
  const Icon = power.icon;

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    // Calculate rotation (-8 to 8 degrees)
    const rotateY = ((x / rect.width) - 0.5) * 16;
    const rotateX = ((y / rect.height) - 0.5) * -16;
    
    setRotate({ x: rotateX, y: rotateY });
  };

  const handleMouseLeave = () => {
    setRotate({ x: 0, y: 0 });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40, scale: 0.9 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ delay: index * 0.15, duration: 0.6, ease: "easeOut" }}
      style={{ perspective: "1000px" }}
      className="h-full"
    >
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        animate={{ rotateX: rotate.x, rotateY: rotate.y }}
        transition={{ type: "spring", stiffness: 300, damping: 30, mass: 0.5 }}
        className="group relative h-full bg-zinc-900 rounded-xl border border-spidey-red/30 p-10 flex flex-col gap-6 transition-all duration-300 ease-out hover:-translate-y-2 hover:shadow-[0_0_40px_rgba(200,16,46,0.4)] hover:border-spidey-red/60 overflow-hidden transform-gpu"
        style={{ backgroundImage: 'linear-gradient(135deg, rgba(200,16,46,0.05), transparent 50%)' }}
      >
        {/* Spec Sheet Badge */}
        <div className="absolute top-6 right-6 font-oswald text-spidey-red/40 text-sm tracking-widest pointer-events-none group-hover:text-spidey-red/80 transition-colors duration-300">
          0{index + 1}
        </div>

        {/* Icon */}
        <div className="text-spidey-red drop-shadow-[0_0_12px_rgba(200,16,46,0.5)] transform origin-left transition-all duration-300 group-hover:scale-110 group-hover:-rotate-6 group-hover:text-[#ff3b5c] group-hover:drop-shadow-[0_0_20px_rgba(200,16,46,0.8)]">
          <Icon size={72} strokeWidth={1.5} />
        </div>

        {/* Content */}
        <div className="flex flex-col gap-3 mt-auto relative z-10">
          <h3 className="font-oswald text-2xl text-white tracking-wide">{power.name}</h3>
          <p className="font-inter text-white/50 text-sm leading-relaxed group-hover:text-white/70 transition-colors duration-300">
            {power.desc}
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Powers() {
  return (
    <section 
      id="powers" 
      className="relative py-24 px-6 md:px-12 border-t border-white/5 overflow-hidden"
      style={{ 
        backgroundColor: '#0A0A0A',
        backgroundImage: 'radial-gradient(circle at 20% 20%, rgba(200,16,46,0.15), transparent 60%)'
      }}
    >
      {/* Optional faint grain/texture overlay */}
      <div className="absolute inset-0 opacity-[0.03] mix-blend-overlay pointer-events-none" style={{ backgroundImage: 'url("https://www.transparenttextures.com/patterns/diagonal-stripes.png")' }}></div>

      <div className="container mx-auto relative z-10">
        <RiverFlowHeading 
          text="Unleash Your Powers" 
          className="text-5xl md:text-6xl font-oswald text-white uppercase mb-16 text-center md:text-left drop-shadow-md" 
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {powers.map((power, index) => (
            <PowerCard key={index} power={power} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

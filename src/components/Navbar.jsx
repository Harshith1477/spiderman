import React from 'react';
import { motion } from 'framer-motion';

export default function Navbar() {
  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="fixed top-0 w-full z-50 bg-transparent px-6 md:px-12 py-6 flex items-center justify-between"
    >
      <div className="text-white font-oswald font-bold text-2xl tracking-widest">
        SPIDER-MAN
      </div>

      <div className="hidden md:flex gap-8">
        {['HOME', 'STORY', 'POWERS', 'REVIEWS'].map((item) => (
          <a key={item} href={`#${item.toLowerCase()}`} className="text-white/70 hover:text-white font-inter text-sm tracking-widest transition-colors">
            {item}
          </a>
        ))}
      </div>

      <div>
        <button className="border border-spidey-yellow text-spidey-yellow px-6 py-2 rounded-full font-oswald tracking-widest text-sm hover:bg-spidey-yellow hover:text-black transition-all">
          PRE-ORDER
        </button>
      </div>
    </motion.nav>
  );
}

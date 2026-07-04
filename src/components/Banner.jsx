import React from 'react';
import { motion } from 'framer-motion';

export default function Banner() {
  return (
    <section className="bg-spidey-red py-32 px-6 flex flex-col items-center justify-center text-center border-t border-white/10">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="flex flex-col gap-2 mb-12"
      >
        <h2 className="text-6xl md:text-9xl font-black font-oswald text-white uppercase leading-none">
          Your City.
        </h2>
        <h2 className="text-6xl md:text-9xl font-black font-oswald text-spidey-yellow uppercase leading-none">
          Your Story.
        </h2>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.4 }}
      >
        <button className="bg-black text-white px-12 py-4 font-oswald tracking-widest text-lg uppercase hover:bg-spidey-yellow hover:text-black transition-all duration-300 shadow-2xl">
          Get It Now
        </button>
      </motion.div>
    </section>
  );
}

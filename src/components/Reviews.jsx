import React from 'react';
import { motion } from 'framer-motion';

import RiverFlowHeading from './RiverFlowHeading';

const reviews = [
  { outlet: "IGN", score: "9.9", quote: "\"An electrifying new chapter in the Spider-Man universe.\"" },
  { outlet: "GamesRadar", score: "9.7", quote: "\"Miles Morales shines brighter than ever.\"" },
  { outlet: "GameSpot", score: "9.0", quote: "\"A beautifully crafted, emotional superhero story.\"" },
  { outlet: "Metacritic", score: "87", quote: "\"Universal acclaim for the definitive Miles experience.\"" }
];

export default function Reviews() {
  return (
    <section id="reviews" className="bg-spidey-dark py-24 px-6 md:px-12 border-t border-white/5">
      <div className="container mx-auto">
        <RiverFlowHeading 
          text="Critics Agree" 
          className="text-5xl md:text-6xl font-oswald text-white uppercase mb-12 text-center md:text-left" 
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {reviews.map((review, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15, duration: 0.5 }}
              className="border border-white/10 p-8 flex flex-col gap-4 bg-black/20 hover:bg-black/40 transition-colors"
            >
              <div className="text-6xl font-oswald text-spidey-yellow">{review.score}</div>
              <div className="font-oswald text-xl text-white tracking-wide uppercase">{review.outlet}</div>
              <p className="font-inter italic text-white/40 text-sm">
                {review.quote}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

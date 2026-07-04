import React from 'react';

import RiverFlowHeading from './RiverFlowHeading';

const TwitterIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path>
  </svg>
);

const InstagramIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
  </svg>
);

const YoutubeIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"></path>
    <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon>
  </svg>
);

export default function Footer() {
  return (
    <footer className="bg-black py-12 px-6 md:px-12 border-t border-white/10 overflow-hidden">
      <div className="container mx-auto flex flex-col gap-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <RiverFlowHeading 
            as="div"
            text="SPIDER-MAN"
            className="text-white font-oswald font-bold text-2xl tracking-widest"
          />

          <div className="flex flex-wrap justify-center gap-6 md:gap-8">
            {['HOME', 'STORY', 'POWERS', 'REVIEWS'].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className="text-white/70 hover:text-white font-inter text-sm tracking-widest transition-colors">
                {item}
              </a>
            ))}
          </div>

          <div className="flex gap-4">
            <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-spidey-yellow hover:text-black text-white transition-colors">
              <TwitterIcon />
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-spidey-yellow hover:text-black text-white transition-colors">
              <InstagramIcon />
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-spidey-yellow hover:text-black text-white transition-colors">
              <YoutubeIcon />
            </a>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 text-center flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="font-inter text-white/40 text-xs">
            © {new Date().getFullYear()} Marvel. © {new Date().getFullYear()} Sony Interactive Entertainment LLC.
          </p>
          <p className="font-inter text-white/40 text-xs uppercase tracking-widest text-spidey-yellow/70">
            Fan-made concept. Not affiliated with Marvel or PlayStation.
          </p>
        </div>
      </div>
    </footer>
  );
}

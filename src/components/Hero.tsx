import React from 'react';
import { motion } from 'motion/react';
import { PERSONAL_INFO } from '@/src/constants';
import { ChevronDown, Download, Briefcase, Send } from 'lucide-react';

import { GtaLogo } from './GtaLogo';
import { WaterImage } from './WaterImage';

export const Hero: React.FC = () => {
  return (
    <section id="home" className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-black">
      {/* Background Layers */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/20 to-black z-10 pointer-events-none" />
        <WaterImage
          src="/assets/hero-bg.png"
          alt="GTA V Tech Heist"
          containerClassName="w-full h-full"
          className="w-full h-full object-cover opacity-80"
          
        />
      </div>

      {/* Floating Elements (GTA Style) */}
      <motion.div
        animate={{ y: [0, -20, 0], rotate: [0, 2, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 right-1/4 w-64 h-64 bg-[#E87DC0]/10 blur-3xl rounded-full z-0"
      />

      <div className="container mx-auto px-6 relative z-20 flex flex-col items-center text-center">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-6 flex flex-col items-center"
        >
          <GtaLogo size="md" className="mb-6" />
        </motion.div>

        <motion.p
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-lg md:text-2xl font-mono text-gray-300 uppercase tracking-widest max-w-2xl mb-10"
          style={{ 
            textShadow: '-1px -1px 0 #000, 1px -1px 0 #000, -1px 1px 0 #000, 1px 1px 0 #000, 3px 3px 5px rgba(0,0,0,0.8)',
            WebkitTextStroke: '1px black'
          }}
        >
          {PERSONAL_INFO.subtitle}
        </motion.p>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex flex-col lg:flex-row flex-wrap justify-center gap-6 w-full lg:w-auto px-6"
        >
          <a
            href="#projects"
            className="group relative px-8 py-4 bg-white text-black font-gta text-xl -skew-x-12 transition-all hover:bg-[#E87DC0] hover:scale-105 active:scale-95 shadow-[8px_8px_0px_rgba(232, 125, 192,1)] w-full lg:w-auto text-center flex justify-center"
          >
            <span className="flex items-center justify-center gap-2">
              <Briefcase size={20} />
              View Projects
            </span>
          </a>
          <button
            onClick={() => window.open('#', '_blank')}
            className="group relative px-8 py-4 bg-[#E87DC0] text-black font-gta text-xl -skew-x-12 transition-all hover:bg-white hover:scale-105 active:scale-95 shadow-[8px_8px_0px_rgba(255,255,255,1)] w-full lg:w-auto text-center flex justify-center"
          >
            <span className="flex items-center justify-center gap-2">
              <Download size={20} />
              Resume
            </span>
          </button>
          <a
            href="#contact"
            className="group relative px-8 py-4 bg-transparent border-4 border-white text-white font-gta text-xl -skew-x-12 transition-all hover:bg-white hover:text-black hover:scale-105 active:scale-95 shadow-[8px_8px_0px_rgba(232, 125, 192,1)] w-full lg:w-auto text-center flex justify-center"
          >
            <span className="flex items-center justify-center gap-2">
              <Send size={20} />
              Contact
            </span>
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="mt-12 flex flex-col md:flex-row items-center gap-3 bg-white/5 border border-white/10 px-6 py-3 shadow-[0_0_15px_rgba(232,125,192,0.2)] text-center break-words max-w-full"
        >
          <div className="w-2 h-2 rounded-full bg-[#E87DC0] animate-pulse" />
          <span 
            className="font-gta text-[10px] md:text-xs text-[#FFD700] uppercase tracking-widest leading-relaxed text-center"
            style={{ 
              textShadow: '-1px -1px 0 #000, 1px -1px 0 #000, -1px 1px 0 #000, 1px 1px 0 #000, 2px 2px 2px rgba(0,0,0,0.8)',
              WebkitTextStroke: '0.5px black'
            }}
          >
            Tip: Click anywhere to fire weapon
          </span>
        </motion.div>
      </div>

      {/* Scroll Down Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 text-[#E87DC0] flex flex-col items-center gap-2"
      >
        <span className="text-[10px] font-mono uppercase tracking-[0.5em] opacity-50">Scroll Down</span>
        <ChevronDown size={32} />
      </motion.div>

      {/* Side HUD Elements */}
      <div className="absolute top-1/2 left-8 -translate-y-1/2 hidden lg:flex flex-col gap-8 z-20">
        <div className="w-1 h-32 bg-gray-800 relative">
          <motion.div
            initial={{ height: 0 }}
            animate={{ height: "70%" }}
            transition={{ duration: 2, delay: 1 }}
            className="absolute top-0 left-0 w-full bg-[#E87DC0]"
          />
        </div>
        <span className="text-[10px] font-mono uppercase tracking-widest text-gray-500 -rotate-90 origin-left">System Status: Active</span>
      </div>
    </section>
  );
};

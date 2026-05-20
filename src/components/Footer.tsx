import React from 'react';
import { motion } from 'motion/react';
import { PERSONAL_INFO } from '@/src/constants';
import { Github, Linkedin, Mail, ArrowUp } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-black py-16 border-t-8 border-[#E87DC0] relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-12">
          <div className="text-center md:text-left">
            <h2 className="text-6xl font-gta text-white mb-2 -skew-x-6">
              V.<span className="text-[#E87DC0]">SWAIN</span>
            </h2>
            <p className="text-gray-500 font-mono text-[10px] uppercase tracking-[0.5em]">
              Java Backend Developer | Level 21
            </p>
          </div>

          <div className="flex items-center gap-8">
            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noreferrer"
              className="w-12 h-12 bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:bg-[#E87DC0] hover:text-black hover:-translate-y-2 transition-all -skew-x-6"
            >
              <Github size={24} />
            </a>
            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noreferrer"
              className="w-12 h-12 bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:bg-[#E87DC0] hover:text-black hover:-translate-y-2 transition-all -skew-x-6"
            >
              <Linkedin size={24} />
            </a>
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              className="w-12 h-12 bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:bg-[#E87DC0] hover:text-black hover:-translate-y-2 transition-all -skew-x-6"
            >
              <Mail size={24} />
            </a>
          </div>

          <button
            onClick={scrollToTop}
            className="group w-16 h-16 bg-[#E87DC0] flex items-center justify-center text-black hover:bg-white transition-all -skew-x-12 shadow-[8px_8px_0px_rgba(255,255,255,1)]"
          >
            <ArrowUp size={32} className="group-hover:-translate-y-2 transition-transform" />
          </button>
        </div>

        <div className="mt-16 pt-8 border-t border-black/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-gray-400 font-mono text-[10px] uppercase tracking-widest">
            &copy; 2026 Vinayak Swain. All Rights Reserved.
          </p>
          <div className="flex gap-8 text-gray-400 font-gta uppercase text-xs">
            <span className="hover:text-[#E87DC0] cursor-default transition-colors">Mission Complete</span>
            <span className="hover:text-[#E87DC0] cursor-default transition-colors">Respect +</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

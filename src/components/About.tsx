import React from 'react';
import { motion } from 'motion/react';
import { PERSONAL_INFO } from '@/src/constants';
import { SectionHeader } from './SectionHeader';
import { WaterImage } from './WaterImage';
import { User, MapPin, Mail, ExternalLink } from 'lucide-react';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-[#0a0a0a] relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <SectionHeader title="The Profile" subtitle="Character Information" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Character Image/Poster */}
          <motion.div
            initial={{ x: -50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            className="lg:col-span-5 relative group"
          >
            <WaterImage
              src={PERSONAL_INFO.profileImage}
              alt={PERSONAL_INFO.name}
              containerClassName="relative z-10 border-8 border-white shadow-[20px_20px_0px_rgba(232, 125, 192,1)] overflow-hidden -skew-x-2"
              className="w-full aspect-[4/5] object-cover transition-all duration-700 group-hover:scale-105 group-hover:contrast-125 group-hover:brightness-110"
              
            >
              <div className="absolute inset-0 bg-[#E87DC0]/0 group-hover:bg-[#E87DC0]/10 transition-colors duration-500 pointer-events-none" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60 pointer-events-none" />
              <div className="absolute bottom-6 left-6 pointer-events-none">
                <h3 className="text-3xl font-gta text-white -skew-x-6">
                  {PERSONAL_INFO.name.split(' ')[0]} <span className="text-[#E87DC0]">{PERSONAL_INFO.name.split(' ')[1]}</span>
                </h3>
                <p className="text-xs font-mono text-gray-300 uppercase tracking-widest">Level 21 Developer</p>
              </div>
            </WaterImage>
            
            {/* Background Decorative Slant */}
            <div className="absolute -top-6 -right-6 w-full h-full bg-[#E87DC0]/20 -skew-x-6 -z-0" />
          </motion.div>

          {/* Character Stats/Bio */}
          <motion.div
            initial={{ x: 50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            className="lg:col-span-7 space-y-8"
          >
            <div className="bg-white/5 p-8 border-l-8 border-[#E87DC0] relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-10">
                <User size={120} />
              </div>
              
              <p className="text-xl md:text-2xl font-medium text-gray-200 leading-relaxed">
                "{PERSONAL_INFO.about}"
              </p>
              <p className="mt-4 text-sm text-gray-400">
                Also serving as Chair of AI Nexus, Department of CSE (AI & ML).
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex items-center gap-4 p-4 bg-white/5 border border-black/10 hover:border-[#E87DC0]/50 transition-colors">
                <div className="w-12 h-12 bg-[#E87DC0] flex items-center justify-center text-black">
                  <MapPin size={24} />
                </div>
                <div>
                  <p className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">Location</p>
                  <p className="text-lg font-gta text-white -skew-x-6">{PERSONAL_INFO.location}</p>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 bg-white/5 border border-black/10 hover:border-[#E87DC0]/50 transition-colors">
                <div className="w-12 h-12 bg-[#E87DC0] flex items-center justify-center text-black">
                  <Mail size={24} />
                </div>
                <div>
                  <p className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">Contact</p>
                  <p className="text-lg font-gta text-white break-all -skew-x-6">{PERSONAL_INFO.email}</p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-4 pt-4">
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 px-6 py-3 bg-white/10 hover:bg-white hover:text-black transition-all font-bold uppercase tracking-widest text-xs border border-white/20"
              >
                LinkedIn <ExternalLink size={14} />
              </a>
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 px-6 py-3 bg-white/10 hover:bg-white hover:text-black transition-all font-bold uppercase tracking-widest text-xs border border-white/20"
              >
                GitHub <ExternalLink size={14} />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

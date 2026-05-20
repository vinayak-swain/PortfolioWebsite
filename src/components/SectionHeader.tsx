import React from 'react';
import { motion } from 'motion/react';
import { cn } from '@/src/lib/utils';

import { GlitchText } from './GlitchText';

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  className?: string;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({ title, subtitle, className }) => {
  return (
    <div className={cn("relative mb-12", className)}>
      <motion.div
        initial={{ x: -100, opacity: 0 }}
        whileInView={{ x: 0, opacity: 1 }}
        viewport={{ once: true }}
        className="relative z-10"
      >
        <h2 className="text-5xl md:text-7xl font-gta text-white -skew-x-6">
          <GlitchText text={title} />
        </h2>
        {subtitle && (
          <p className="mt-2 text-[#E87DC0] font-mono text-sm uppercase tracking-[0.3em] font-bold">
            {subtitle}
          </p>
        )}
      </motion.div>
      
      {/* Background Slant */}
      <div className="absolute -top-4 -left-8 w-full h-full bg-white/5 -skew-x-12 -z-0" />
    </div>
  );
};

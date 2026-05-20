import React from 'react';
import { motion } from 'motion/react';
import { EDUCATION } from '@/src/constants';
import { SectionHeader } from './SectionHeader';
import { GraduationCap, Calendar, Award } from 'lucide-react';

export const Education: React.FC = () => {
  return (
    <section id="education" className="py-24 bg-black relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <SectionHeader title="The Journey" subtitle="Education & Training" />

        <div className="space-y-12 max-w-4xl mx-auto">
          {EDUCATION.map((edu, index) => (
            <motion.div
              key={edu.degree}
              initial={{ x: -50, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="relative pl-12 border-l-4 border-[#E87DC0] group"
            >
              {/* Timeline Dot */}
              <div className="absolute top-0 left-[-12px] w-5 h-5 bg-black border-4 border-[#E87DC0] rounded-full group-hover:scale-125 transition-transform" />

              <div className="bg-white/5 p-8 border border-white/10 hover:bg-white/10 transition-all -skew-x-2">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
                  <h3 className="text-2xl font-gta text-white group-hover:text-[#E87DC0] transition-colors -skew-x-6">
                    {edu.degree}
                  </h3>
                  <div className="flex items-center gap-2 text-[#E87DC0] font-mono text-xs uppercase tracking-widest font-bold">
                    <Calendar size={14} />
                    {edu.duration}
                  </div>
                </div>

                <div className="flex items-center gap-2 text-gray-300 font-bold uppercase tracking-widest text-sm mb-4">
                  <GraduationCap size={18} className="text-[#E87DC0]" />
                  {edu.institution}
                </div>

                {edu.score && (
                  <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#E87DC0] text-black font-black uppercase tracking-widest text-xs -skew-x-12">
                    <Award size={14} />
                    {edu.score}
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Background Decorative HUD */}
      <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-[#E87DC0]/5 to-transparent pointer-events-none" />
    </section>
  );
};

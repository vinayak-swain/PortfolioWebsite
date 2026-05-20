import React from 'react';
import { motion } from 'motion/react';
import { SKILLS } from '@/src/constants';
import { SectionHeader } from './SectionHeader';

export const Skills: React.FC = () => {
  return (
    <section id="skills" className="py-24 bg-black relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <SectionHeader title="Skill Set" subtitle="Abilities & Expertise" />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-10">
          {SKILLS.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ x: index % 2 === 0 ? -50 : 50, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group"
            >
              <div className="flex justify-between items-end mb-2">
                <h3 className="text-xl font-gta text-white group-hover:text-[#E87DC0] transition-colors -skew-x-6">
                  {skill.name}
                </h3>
                <span className="text-xs font-mono text-[#E87DC0] font-bold">{skill.level}%</span>
              </div>
              
              <div className="h-4 bg-white border border-gray-800 relative overflow-hidden -skew-x-12">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.5, ease: "easeOut", delay: 0.2 }}
                  className="h-full bg-gradient-to-r from-[#E87DC0] to-[#E87DC0] shadow-[0_0_10px_rgba(232, 125, 192,0.3)]"
                />
                
                {/* Stat Bar Segments */}
                <div className="absolute inset-0 flex">
                  {[...Array(10)].map((_, i) => (
                    <div key={i} className="flex-1 border-r border-black/20" />
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bonus: Tech Stack Badges */}
        <div className="mt-12 lg:mt-20 flex flex-wrap justify-center gap-2 lg:gap-4">
          {["Spring Boot", "JDBC", "MySQL", "Java", "DSA", "OOP", "JavaScript", "C"].map((tech, i) => (
            <motion.span
              key={tech}
              initial={{ scale: 0, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="px-3 py-1 text-xs lg:px-6 lg:py-2 lg:text-sm bg-white/5 border border-white/10 text-white font-gta uppercase hover:bg-[#E87DC0] hover:text-black transition-all cursor-default -skew-x-6"
            >
              {tech}
            </motion.span>
          ))}
        </div>
      </div>

      {/* Background HUD Elements */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-[#E87DC0]/5 to-transparent pointer-events-none" />
    </section>
  );
};

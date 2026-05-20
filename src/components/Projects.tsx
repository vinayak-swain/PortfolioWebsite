import React from 'react';
import { motion } from 'motion/react';
import { PROJECTS } from '@/src/constants';
import { SectionHeader } from './SectionHeader';
import { ExternalLink, Github, Code } from 'lucide-react';

export const Projects: React.FC = () => {
  return (
    <section id="projects" className="py-24 bg-[#0a0a0a] relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <SectionHeader title="Missions" subtitle="Completed Projects" />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8 lg:gap-12">
          {PROJECTS.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="group relative bg-black border-4 border-white/10 hover:border-[#E87DC0] transition-all duration-500 shadow-[4px_4px_0px_rgba(255,255,255,0.05)] lg:shadow-[10px_10px_0px_rgba(255,255,255,0.05)] hover:shadow-[6px_6px_0px_rgba(232,125,192,1)] lg:hover:shadow-[15px_15px_0px_rgba(232,125,192,1)] -skew-x-2"
            >
              {/* Project Image Placeholder */}
              <div 
                className="relative h-64 overflow-hidden grayscale group-hover:grayscale-0 transition-all duration-700"
                
              >
                <img
                  src={`https://images.unsplash.com/photo-${index === 0 ? '1555066931-4365d14bab8c' : '1517694712202-14dd9538aa97'}?auto=format&fit=crop&q=80&w=800`}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-80" />
                
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-[#E87DC0] text-black font-gta uppercase text-[12px] shadow-md">
                    Mission {index + 1}
                  </span>
                </div>
              </div>

              {/* Project Content */}
              <div className="p-8">
                <h3 className="text-3xl font-gta text-white mb-4 group-hover:text-[#E87DC0] transition-colors -skew-x-6">
                  {project.title}
                </h3>
                <p className="text-gray-400 font-medium leading-relaxed mb-6 text-sm">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-8">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 bg-white/5 border border-black/10 text-gray-400 font-mono text-[10px] uppercase tracking-widest"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-6">
                  <a
                    href={project.link}
                    target="_blank"
                    className="flex items-center gap-2 text-[#E87DC0] font-gta uppercase text-sm hover:text-white transition-colors"
                  >
                    View Source <Github size={16} />
                  </a>
                </div>
              </div>

              {/* Corner HUD Accent */}
              <div className="absolute bottom-4 right-4 opacity-10 group-hover:opacity-30 transition-opacity">
                <Code size={64} />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

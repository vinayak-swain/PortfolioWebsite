import React from 'react';
import { motion } from 'motion/react';
import { CERTIFICATIONS } from '@/src/constants';
import { SectionHeader } from './SectionHeader';
import { Award, ExternalLink } from 'lucide-react';

export const Certifications: React.FC = () => {
  return (
    <section id="certifications" className="py-24 bg-[#0a0a0a] relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10 max-w-4xl">
        <SectionHeader title="Portfolio" subtitle="Certifications" className="mb-12 text-center" />
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {CERTIFICATIONS.map((cert, index) => {
            const CardWrapper = cert.link ? 'a' : 'div';
            const cardProps = cert.link ? { 
              href: cert.link, 
              target: "_blank", 
              rel: "noopener noreferrer",
              "data-cursor-text": "VIEW" 
            } : {};
            
            return (
              <motion.div
                key={cert.name}
                initial={{ y: 30, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <CardWrapper
                  {...cardProps}
                  className={`flex flex-col sm:flex-row items-start sm:items-center justify-between p-6 bg-white/5 border border-white/10 hover:border-[#E87DC0] hover:shadow-[0_0_15px_rgba(232,125,192,0.3)] hover:-translate-y-1 transition-all duration-300 group ${cert.link ? 'cursor-pointer' : ''} block h-full`}
                >
                  <div className="flex items-center gap-6 mb-4 sm:mb-0 w-full">
                    <div className="w-14 h-14 bg-[#E87DC0] flex items-center justify-center text-black shrink-0 -skew-x-6 group-hover:scale-110 transition-transform">
                      <Award size={28} />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-xl font-gta tracking-tight text-white group-hover:text-[#E87DC0] transition-colors">
                        {cert.name}
                      </h4>
                      <p className="text-xs font-mono text-gray-500 uppercase tracking-widest mt-2 block sm:inline">
                        {cert.issuer} <span className="hidden sm:inline">•</span> <span className="block sm:inline sm:mt-0 mt-1">{cert.date}</span>
                      </p>
                    </div>
                  </div>
                  {cert.link && (
                    <div className="text-gray-500 group-hover:text-[#E87DC0] transition-colors pr-4 shrink-0 self-end sm:self-auto">
                      <ExternalLink size={24} />
                    </div>
                  )}
                </CardWrapper>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Background HUD */}
      <div className="absolute top-1/2 left-0 w-full h-1 bg-[#E87DC0]/10 -translate-y-1/2" />
      <div className="absolute top-0 right-0 w-64 h-64 bg-[#E87DC0]/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/5 rounded-full blur-[100px] pointer-events-none" />
    </section>
  );
};

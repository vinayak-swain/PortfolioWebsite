import React from 'react';
import { motion } from 'motion/react';
import { PERSONAL_INFO } from '@/src/constants';
import { SectionHeader } from './SectionHeader';
import { Send, Phone, MapPin, Mail, MessageSquare } from 'lucide-react';

export const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-24 bg-[#0a0a0a] relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <SectionHeader title="The Deal" subtitle="Get In Touch" />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <motion.div
            initial={{ x: -50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <h3 className="text-4xl font-gta text-white -skew-x-6">
              Ready for the next <span className="text-[#E87DC0]">Mission?</span>
            </h3>
            <p className="text-gray-400 text-lg leading-relaxed max-w-md">
              "I'm always open to discussing new projects, creative ideas, or opportunities to be part of your visions."
            </p>

            <div className="space-y-6 pt-4">
              <div className="flex items-center gap-6 group">
                <div className="w-14 h-14 bg-white/5 border border-white/10 flex items-center justify-center text-[#E87DC0] group-hover:bg-[#E87DC0] group-hover:text-black transition-all -skew-x-6">
                  <Mail size={24} />
                </div>
                <div>
                  <p className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">Email Me</p>
                  <p className="text-xl font-black uppercase text-white group-hover:text-[#E87DC0] transition-colors">{PERSONAL_INFO.email}</p>
                </div>
              </div>

              <div className="flex items-center gap-6 group">
                <div className="w-14 h-14 bg-white/5 border border-white/10 flex items-center justify-center text-[#E87DC0] group-hover:bg-[#E87DC0] group-hover:text-black transition-all -skew-x-6">
                  <MapPin size={24} />
                </div>
                <div>
                  <p className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">Location</p>
                  <p className="text-xl font-black uppercase text-white group-hover:text-[#E87DC0] transition-colors">{PERSONAL_INFO.location}</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ x: 50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            className="bg-white/5 p-10 border-4 border-white/10 relative -skew-x-2"
          >
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-mono text-gray-400 uppercase tracking-widest font-bold">Name</label>
                  <input
                    type="text"
                    placeholder="Enter Name"
                    className="w-full bg-black/50 border border-white/10 p-4 text-white font-bold uppercase tracking-widest text-xs focus:border-[#E87DC0] outline-none transition-colors"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-mono text-gray-400 uppercase tracking-widest font-bold">Email</label>
                  <input
                    type="email"
                    placeholder="Enter Email"
                    className="w-full bg-black/50 border border-white/10 p-4 text-white font-bold uppercase tracking-widest text-xs focus:border-[#E87DC0] outline-none transition-colors"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-mono text-gray-400 uppercase tracking-widest font-bold">Subject</label>
                <input
                  type="text"
                  placeholder="Mission Subject"
                  className="w-full bg-black/50 border border-white/10 p-4 text-white font-bold uppercase tracking-widest text-xs focus:border-[#E87DC0] outline-none transition-colors"
                />
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-mono text-gray-400 uppercase tracking-widest font-bold">Message</label>
                <textarea
                  rows={4}
                  placeholder="Mission Details"
                  className="w-full bg-black/50 border border-white/10 p-4 text-white font-bold uppercase tracking-widest text-xs focus:border-[#E87DC0] outline-none transition-colors resize-none"
                />
              </div>

              <button
                className="w-full py-5 bg-[#E87DC0] text-black font-gta uppercase text-xl transition-all hover:bg-white hover:scale-[1.02] active:scale-[0.98] shadow-[10px_10px_0px_rgba(255,255,255,1)]"
                data-cursor-text="SEND"
              >
                <span className="flex items-center justify-center gap-2">
                  <Send size={20} />
                  Send Message
                </span>
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

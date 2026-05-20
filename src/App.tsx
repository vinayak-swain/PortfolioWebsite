import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { LoadingScreen } from './components/LoadingScreen';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Certifications } from './components/Certifications';
import { Education } from './components/Education';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

import { CustomCursor } from './components/CustomCursor';
import { GlitchText } from './components/GlitchText';
import { Avatar } from './components/Avatar';
import { useUISounds } from './hooks/useUISounds';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  
  // Initialize global UI sounds
  useUISounds();

  return (
    <div className="relative min-h-screen bg-black overflow-x-hidden">
      <CustomCursor />
      <AnimatePresence mode="wait">
        {isLoading ? (
          <LoadingScreen key="loader" onComplete={() => setIsLoading(false)} />
        ) : (
          <main key="content" className="relative">
            <Navbar />
            <Hero />
            <About />
            <Skills />
            <Projects />
            <Certifications />
            <Education />
            <Contact />
            
            {/* Mission Complete Section */}
            <section className="py-32 bg-black flex flex-col items-center justify-center overflow-hidden">
              <motion.div
                initial={{ opacity: 0, scale: 2 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="relative"
              >
                <div className="px-12 py-6 bg-[#E87DC0] text-black font-gta text-6xl md:text-8xl -skew-x-12 shadow-[15px_15px_0px_rgba(255,255,255,1)]">
                  <GlitchText text="MISSION COMPLETE" />
                </div>
                <div className="mt-4 text-center text-white font-mono text-xl uppercase tracking-[1em] drop-shadow-lg">
                  RESPECT +
                </div>
              </motion.div>
            </section>

            <Avatar />
            <Footer />
            
            {/* Global Overlay Effects */}
            <div className="fixed inset-0 pointer-events-none z-[9999] opacity-[0.03] bg-grid-white" />
            <div className="fixed inset-0 pointer-events-none z-[9999] opacity-20 bg-[url('https://www.transparenttextures.com/patterns/asfalt-dark.png')]" />
          </main>
        )}
      </AnimatePresence>
    </div>
  );
}

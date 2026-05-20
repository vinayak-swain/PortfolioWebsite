import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

const QUOTES = [
  "Welcome to the city!",
  "Mission loading...",
  "Let's roll!",
  "Ready for the next heist?",
  "Keep writing code.",
  "System hacked."
];

export const Avatar: React.FC = () => {
  const [quote, setQuote] = useState<string | null>(null);

  const handleClick = () => {
    const randomQuote = QUOTES[Math.floor(Math.random() * QUOTES.length)];
    setQuote(randomQuote);
    setTimeout(() => setQuote(null), 3000); // Clear quote after 3s
  };

  return (
    <div className="fixed bottom-0 right-0 z-50 hidden lg:block pointer-events-none select-none">
      <div className="relative w-48 xl:w-[250px] flex flex-col items-end pointer-events-auto">
        
        {/* Speech Bubble */}
        <AnimatePresence>
          {quote && (
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.9 }}
              className="absolute -top-12 right-24 bg-white text-black font-gta text-xs px-4 py-2 rounded-sm shadow-[4px_4px_0px_rgba(232,125,192,1)] -skew-x-6 z-10 whitespace-nowrap"
            >
              <div className="skew-x-6 uppercase">{quote}</div>
              {/* Bubble pointer */}
              <div className="absolute -bottom-2 right-4 w-4 h-4 bg-white rotate-45 border-r border-b border-[#E87DC0]/50" />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Animated Avatar Image */}
        <motion.img
          src="/assets/avtar.png"
          alt="Avatar character"
          onClick={handleClick}
          className="w-full h-auto drop-shadow-[0_0_15px_rgba(232,125,192,0.3)] cursor-pointer hover:drop-shadow-[0_0_25px_rgba(232,125,192,0.7)] transition-shadow duration-300 pointer-events-auto"
          initial={{ opacity: 0, x: 100 }}
          animate={{ 
            opacity: 1, 
            x: 0,
            y: [0, -10, 0],
            rotate: [0, -2, 2, 0] 
          }}
          transition={{ 
            opacity: { duration: 0.8, delay: 0.5 },
            x: { duration: 0.8, delay: 0.5, type: "spring", stiffness: 50 },
            y: {
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 1.5 // Start bobbing after entry
            },
            rotate: {
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 1.5
            }
          }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        />
      </div>
    </div>
  );
};

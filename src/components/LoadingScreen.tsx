import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { initAudio } from '../lib/audio';

import { GtaLogo } from './GtaLogo';

interface LoadingScreenProps {
  onComplete: () => void;
}

const CRITICAL_ASSETS = [
  '/assets/hero-bg.png',
  '/assets/profile.png'
];

export const LoadingScreen: React.FC<LoadingScreenProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    let mounted = true;
    let loadedCount = 0;
    const totalAssets = CRITICAL_ASSETS.length;
    let fallbackTimer: NodeJS.Timeout;

    // Minimum display time for smooth UX
    const startTime = Date.now();
    const MIN_LOADING_TIME = 2000;

    const checkComplete = () => {
      if (!mounted) return;
      const elapsedTime = Date.now() - startTime;
      const remainingTime = Math.max(0, MIN_LOADING_TIME - elapsedTime);

      setTimeout(() => {
        if (mounted) {
          setProgress(100);
          setTimeout(() => setIsLoaded(true), 400); // Wait for progress bar animation
        }
      }, remainingTime);
    };

    if (totalAssets === 0) {
      checkComplete();
    } else {
      CRITICAL_ASSETS.forEach((src) => {
        const img = new Image();
        img.src = src;
        img.onload = () => {
          loadedCount++;
          if (mounted) {
            // Update progress based on assets loaded (cap at 90% until done)
            setProgress(Math.min(90, (loadedCount / totalAssets) * 90));
          }
          if (loadedCount === totalAssets) {
            checkComplete();
          }
        };
        img.onerror = () => {
          // If a critical asset fails, still allow loading to complete
          loadedCount++;
          if (loadedCount === totalAssets) {
            checkComplete();
          }
        };
      });

      // Fallback in case of hung downloads
      fallbackTimer = setTimeout(() => {
        if (!isLoaded && mounted) {
          checkComplete();
        }
      }, 5000);
    }

    return () => {
      mounted = false;
      clearTimeout(fallbackTimer);
    };
  }, []);

  const handleStart = () => {
    try {
      initAudio();
    } catch (e) {
      console.error("Failed to initialize audio:", e);
    }
    
    // Unload video for performance
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.removeAttribute('src');
      videoRef.current.load();
    }
    onComplete();
  };

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black overflow-hidden"
    >
      {/* Video Background */}
      <div className="absolute inset-0 z-0">
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          className="w-full h-full object-cover"
        >
          <source src="/assets/intro.mp4" type="video/mp4" />
        </video>
        {/* Dark overlay for text readability */}
        <div className="absolute inset-0 bg-black/60" />
        {/* Subtle vignette effect on edges */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_transparent_0%,_rgba(0,0,0,0.8)_100%)] pointer-events-none" />
      </div>

      {/* Skip Intro */}
      <button 
        onClick={handleStart}
        className="absolute top-6 right-8 z-[110] text-[10px] font-mono uppercase tracking-widest text-gray-500 hover:text-white transition-colors"
      >
        Skip Intro &gt;&gt;
      </button>

      <div className="relative z-10 flex flex-col items-center w-full max-w-md px-6">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="mb-12 flex flex-col items-center"
        >
          <GtaLogo size="md" className="mb-8" />
        </motion.div>

        <div className="w-full h-2 bg-gray-800 rounded-full overflow-hidden border border-gray-700 shadow-lg mb-4">
          <motion.div
            className="h-full bg-[#E87DC0] shadow-[0_0_15px_rgba(232, 125, 192,0.5)]"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ type: "spring", stiffness: 100, damping: 20 }}
          />
        </div>

        <div className="flex justify-between w-full text-xs font-mono uppercase tracking-widest text-gray-400 h-16 items-start">
          <AnimatePresence mode="wait">
            {!isLoaded ? (
              <motion.div
                key="loading-text"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex justify-between w-full"
              >
                <motion.span
                  animate={{ opacity: [0.4, 1, 0.4] }}
                  transition={{ repeat: Infinity, duration: 1.5 }}
                >
                  Loading Profile...
                </motion.span>
                <span>{Math.round(progress)}%</span>
              </motion.div>
            ) : (
              <motion.div
                key="start-button"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full flex justify-center"
              >
                <button
                  onClick={handleStart}
                  className="px-8 py-3 bg-[#E87DC0] text-black font-gta text-xl -skew-x-12 hover:bg-white hover:scale-105 transition-all duration-300 shadow-[5px_5px_0px_rgba(255,255,255,1)] hover:shadow-[0_0_25px_rgba(255,255,255,0.8)]"
                  data-cursor-text="START"
                >
                  <span className="block skew-x-12">START MISSION</span>
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* GTA Style Corner Accents */}
      <div className="absolute top-8 left-8 w-12 h-12 border-t-4 border-l-4 border-[#E87DC0] opacity-50" />
      <div className="absolute bottom-8 right-8 w-12 h-12 border-b-4 border-r-4 border-[#E87DC0] opacity-50" />
    </motion.div>
  );
};

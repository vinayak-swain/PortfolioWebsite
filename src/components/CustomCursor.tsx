import React, { useEffect, useState } from 'react';
import { motion, useSpring, useMotionValue, AnimatePresence } from 'motion/react';

interface BulletImpact {
  id: number;
  timestamp: number;
  x: number;
  y: number;
  rotation: number;
}

export const CustomCursor: React.FC = () => {
  const [isHovering, setIsHovering] = useState(false);
  const [cursorText, setCursorText] = useState('');
  const [isClicking, setIsClicking] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  
  const [impacts, setImpacts] = useState<BulletImpact[]>([]);
  const [flashes, setFlashes] = useState<number[]>([]);

  // Motion values for instant dot movement
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // Smooth spring values for the outer circle
  const springConfig = { damping: 35, stiffness: 800, mass: 0.1 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  useEffect(() => {
    // Cleanup old impacts
    const timer = setInterval(() => {
      setImpacts(prev => {
        const now = Date.now();
        return prev.filter(imp => now - imp.timestamp < 2000);
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const updateMousePosition = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      
      const textElement = target.closest('[data-cursor-text]') as HTMLElement;
      if (textElement) {
        setCursorText(textElement.getAttribute('data-cursor-text') || '');
        setIsHovering(true);
        return;
      } else {
        setCursorText('');
      }

      if (
        target.tagName.toLowerCase() === 'a' ||
        target.tagName.toLowerCase() === 'button' ||
        target.closest('a') ||
        target.closest('button') ||
        target.classList.contains('interactive') ||
        window.getComputedStyle(target).cursor === 'pointer'
      ) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    const handleMouseDown = (e: MouseEvent) => {
      setIsClicking(true);
      
      // Add firing effects
      const newImpact: BulletImpact = {
        id: Date.now() + Math.random(),
        timestamp: Date.now(),
        x: e.clientX,
        y: e.clientY,
        rotation: Math.random() * 360,
      };
      setImpacts(prev => [...prev.slice(-10), newImpact]);
      
      const newFlashId = Date.now() + Math.random();
      setFlashes(prev => [...prev.slice(-5), newFlashId]);
    };
    
    const handleMouseUp = () => setIsClicking(false);
    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    window.addEventListener('mousemove', updateMousePosition);
    window.addEventListener('mouseover', handleMouseOver);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    return () => {
      window.removeEventListener('mousemove', updateMousePosition);
      window.removeEventListener('mouseover', handleMouseOver);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
    };
  }, [mouseX, mouseY, isVisible]);

  if (!isVisible) return null;

  return (
    <>
      {/* Bullet Impacts (rendered behind cursor but absolute) */}
      <AnimatePresence>
        {impacts.map((impact) => (
          <motion.div
            key={impact.id}
            initial={{ opacity: 1, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
            transition={{ duration: 0.3 }}
            className="fixed pointer-events-none z-[9000]"
            style={{
              left: impact.x,
              top: impact.y,
              transform: `translate(-50%, -50%) rotate(${impact.rotation}deg)`,
            }}
          >
            <div className="relative w-8 h-8">
              {/* Center scorch hole */}
              <div className="absolute top-1/2 left-1/2 w-2.5 h-2.5 bg-[#111] rounded-full -translate-x-1/2 -translate-y-1/2 shadow-[inset_0_0_4px_#000]" />
              <div className="absolute top-1/2 left-1/2 w-1.5 h-1.5 bg-[#E87DC0] rounded-full -translate-x-1/2 -translate-y-1/2 opacity-70 blur-[1px]" />
              
              {/* Micro Sparks remaining */}
              <div className="absolute top-1/2 left-1/2 w-0.5 h-0.5 bg-white rounded-full -translate-x-[15px] -translate-y-1 opacity-60" />
              <div className="absolute top-1/2 left-1/2 w-0.5 h-0.5 bg-white rounded-full translate-x-[10px] translate-y-2 opacity-50" />
              
              {/* Cracks spreading out */}
              <div className="absolute top-1/2 left-1/2 w-6 h-[1px] bg-black/50 -translate-x-1/2 -translate-y-1/2 rotate-45 origin-center" />
              <div className="absolute top-1/2 left-1/2 w-4 h-[1px] bg-black/60 -translate-x-1/2 -translate-y-1/2 -rotate-30 origin-center" />
              <div className="absolute top-1/2 left-1/2 w-5 h-[1.5px] bg-black/50 -translate-x-1/2 -translate-y-1/2 rotate-[110deg] origin-center" />
              <div className="absolute top-1/2 left-1/2 w-[3px] h-[3px] bg-transparent border border-black/40 rounded-full -translate-x-[6px] -translate-y-[8px]" />
            </div>
          </motion.div>
        ))}
      </AnimatePresence>

      {/* Inner Dot (Instant) */}
      <motion.div
        className="fixed top-0 left-0 w-1.5 h-1.5 bg-white rounded-full pointer-events-none z-[10000] shadow-[0_0_8px_#E87DC0]"
        style={{
          x: mouseX,
          y: mouseY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          scale: isClicking ? 0.5 : isHovering ? 1.5 : 1,
          backgroundColor: isHovering ? '#E87DC0' : '#ffffff',
        }}
        transition={{ duration: 0.15 }}
      >
        {/* Instant Muzzle Flash attached to inner cursor so it follows mouse exactly */}
        {flashes.map(flashId => (
          <motion.div
            key={flashId}
            initial={{ opacity: 1, scale: 0.5, rotate: Math.random() * 360 }}
            animate={{ opacity: 0, scale: 3 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            onAnimationComplete={() => {
              setFlashes(prev => prev.filter(id => id !== flashId));
            }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
          >
            <div className="absolute top-1/2 left-1/2 w-[40px] h-[2px] bg-white -translate-x-1/2 -translate-y-1/2 blur-[1px] shadow-[0_0_10px_#E87DC0]" />
            <div className="absolute top-1/2 left-1/2 w-[2px] h-[40px] bg-white -translate-x-1/2 -translate-y-1/2 blur-[1px] shadow-[0_0_10px_#E87DC0]" />
            <div className="absolute top-1/2 left-1/2 w-[30px] h-[30px] bg-[#E87DC0] rounded-full -translate-x-1/2 -translate-y-1/2 opacity-40 blur-[4px]" />
            <div className="absolute top-1/2 left-1/2 w-[12px] h-[12px] bg-white rounded-full -translate-x-1/2 -translate-y-1/2 blur-[2px]" />
          </motion.div>
        ))}
      </motion.div>

      {/* Outer Crosshair (Spring) */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9998] flex items-center justify-center"
        style={{
          x: smoothX,
          y: smoothY,
          translateX: '-50%',
          translateY: '-50%',
          width: 60,
          height: 60,
        }}
        animate={{
          rotate: isHovering ? 45 : 0,
          scale: isClicking ? 0.8 : 1,
        }}
        transition={{
          type: 'spring',
          stiffness: 400,
          damping: 25
        }}
      >
        {/* Crosshair Lines */}
        <motion.div 
          className="absolute left-1/2 -translate-x-1/2 w-[2px] bg-white shadow-[0_0_8px_#E87DC0]" 
          animate={{ 
            top: isHovering ? 8 : 16, 
            height: isHovering ? 6 : 10,
            opacity: isHovering ? 1 : 0.5,
            backgroundColor: isHovering ? '#E87DC0' : '#ffffff'
          }} 
        />
        <motion.div 
          className="absolute left-1/2 -translate-x-1/2 w-[2px] bg-white shadow-[0_0_8px_#E87DC0]" 
          animate={{ 
            bottom: isHovering ? 8 : 16, 
            height: isHovering ? 6 : 10,
            opacity: isHovering ? 1 : 0.5,
            backgroundColor: isHovering ? '#E87DC0' : '#ffffff'
          }} 
        />
        <motion.div 
          className="absolute top-1/2 -translate-y-1/2 h-[2px] bg-white shadow-[0_0_8px_#E87DC0]" 
          animate={{ 
            left: isHovering ? 8 : 16, 
            width: isHovering ? 6 : 10,
            opacity: isHovering ? 1 : 0.5,
            backgroundColor: isHovering ? '#E87DC0' : '#ffffff'
          }} 
        />
        <motion.div 
          className="absolute top-1/2 -translate-y-1/2 h-[2px] bg-white shadow-[0_0_8px_#E87DC0]" 
          animate={{ 
            right: isHovering ? 8 : 16, 
            width: isHovering ? 6 : 10,
            opacity: isHovering ? 1 : 0.5,
            backgroundColor: isHovering ? '#E87DC0' : '#ffffff'
          }} 
        />

        {/* Hover Target Brackets */}
        <motion.div 
          className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-[#E87DC0] shadow-[0_0_8px_#E87DC0]" 
          animate={{ 
            top: isHovering ? 0 : 12,
            left: isHovering ? 0 : 12,
            opacity: isHovering ? 0.8 : 0,
            scale: isHovering ? 1 : 0.5
          }} 
        />
        <motion.div 
          className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-[#E87DC0] shadow-[0_0_8px_#E87DC0]" 
          animate={{ 
            top: isHovering ? 0 : 12,
            right: isHovering ? 0 : 12,
            opacity: isHovering ? 0.8 : 0,
            scale: isHovering ? 1 : 0.5
          }} 
        />
        <motion.div 
          className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-[#E87DC0] shadow-[0_0_8px_#E87DC0]" 
          animate={{ 
            bottom: isHovering ? 0 : 12,
            left: isHovering ? 0 : 12,
            opacity: isHovering ? 0.8 : 0,
            scale: isHovering ? 1 : 0.5
          }} 
        />
        <motion.div 
          className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-[#E87DC0] shadow-[0_0_8px_#E87DC0]" 
          animate={{ 
            bottom: isHovering ? 0 : 12,
            right: isHovering ? 0 : 12,
            opacity: isHovering ? 0.8 : 0,
            scale: isHovering ? 1 : 0.5
          }} 
        />

        {cursorText && (
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="absolute -bottom-8 text-[#E87DC0] font-gta text-[10px] uppercase tracking-widest whitespace-nowrap"
            style={{ textShadow: '0 0 5px #E87DC0' }}
          >
            {cursorText}
          </motion.span>
        )}
      </motion.div>
    </>
  );
};

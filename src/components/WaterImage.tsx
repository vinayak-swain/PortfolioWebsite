import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface WaterImageProps {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  cursorText?: string;
  children?: React.ReactNode;
  style?: React.CSSProperties;
}

export const WaterImage: React.FC<WaterImageProps> = ({ 
  src, 
  alt, 
  className, 
  containerClassName, 
  cursorText, 
  children, 
  style 
}) => {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <div
      className={`relative overflow-hidden ${containerClassName || ''} bg-gray-900`}
      style={style}
      data-cursor-text={cursorText}
    >
      {/* Blurred Low-res / Gradient Placeholder */}
      <AnimatePresence>
        {!isLoaded && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="absolute inset-0 z-0 bg-gradient-to-br from-gray-900 via-gray-800 to-black"
          />
        )}
      </AnimatePresence>

      <motion.img
        src={src}
        alt={alt}
        className={`block ${className || ''}`}
        referrerPolicy="no-referrer"
        initial={{ opacity: 0 }}
        animate={{ opacity: isLoaded ? 1 : 0 }}
        transition={{ duration: 0.8, ease: "easeInOut" }}
        onLoad={() => setIsLoaded(true)}
      />
      {children}
    </div>
  );
};

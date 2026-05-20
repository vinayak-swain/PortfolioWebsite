import React from 'react';

interface GlitchTextProps {
  text: string;
  className?: string;
}

export const GlitchText: React.FC<GlitchTextProps> = ({ text, className = '' }) => {
  return (
    <span 
      className={`glitch-shred inline-block ${className}`} 
      data-text={text}
    >
      {text}
    </span>
  );
};

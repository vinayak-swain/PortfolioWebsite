import React from 'react';

interface GtaLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

export const GtaLogo: React.FC<GtaLogoProps> = ({ className = '', size = 'md' }) => {
  const sizeClasses = {
    sm: {
      grand: 'text-2xl',
      tech: 'text-3xl',
      auto: 'text-4xl',
      margin: '-mt-1'
    },
    md: {
      grand: 'text-3xl md:text-4xl lg:text-5xl',
      tech: 'text-4xl md:text-5xl lg:text-6xl',
      auto: 'text-5xl md:text-6xl lg:text-7xl',
      margin: '-mt-1 lg:-mt-2'
    },
    lg: {
      grand: 'text-6xl md:text-7xl',
      tech: 'text-7xl md:text-8xl',
      auto: 'text-8xl md:text-9xl',
      margin: '-mt-3'
    },
    xl: {
      grand: 'text-7xl md:text-8xl',
      tech: 'text-[5rem] md:text-[6rem]',
      auto: 'text-[7rem] md:text-[9rem]',
      margin: '-mt-4'
    }
  };

  const currentSize = sizeClasses[size];

  const textStyle = {
    textShadow: `
      -2px -2px 0 #000,
      2px -2px 0 #000,
      -2px 2px 0 #000,
      2px 2px 0 #000,
      4px 4px 10px rgba(0,0,0,0.8)
    `,
    WebkitTextStroke: '2px black'
  };

  return (
    <div className={`flex flex-col items-center font-gta leading-[0.7] select-none ${className}`}>
      <div className="relative z-30">
        <span 
          className={`block text-white lowercase ${currentSize.grand}`}
          style={textStyle}
        >
          grand
        </span>
      </div>
      <div className={`relative z-20 ${currentSize.margin}`}>
        <span 
          className={`block text-[#E87DC0] lowercase ${currentSize.tech}`}
          style={textStyle}
        >
          tech
        </span>
      </div>
      <div className={`relative z-10 ${currentSize.margin}`}>
        <span 
          className={`block text-white lowercase ${currentSize.auto}`}
          style={textStyle}
        >
          auto
        </span>
      </div>
    </div>
  );
};

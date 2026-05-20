import { useEffect, useRef } from 'react';
import { playHoverSound, playClickSound, initAudio } from '../lib/audio';

export const useUISounds = () => {
  const lastHovered = useRef<Element | null>(null);

  useEffect(() => {
    const handleMouseOver = (e: MouseEvent) => {
      // Find the closest interactive element
      const target = (e.target as Element).closest(
        'a, button, input, textarea, select, [role="button"], [data-cursor-text]'
      );

      if (target && target !== lastHovered.current) {
        playHoverSound();
        lastHovered.current = target;
      } else if (!target) {
        lastHovered.current = null;
      }
    };

    const handleMouseDown = (e: MouseEvent) => {
      const target = (e.target as Element).closest(
        'a, button, input, textarea, select, [role="button"], [data-cursor-text]'
      );
      if (target) {
        playClickSound();
      }
    };

    // Initialize audio context on first click to bypass autoplay restrictions
    const handleFirstInteraction = () => {
      try {
        initAudio();
      } catch (e) {
        console.error("Failed to initialize audio:", e);
      }
      window.removeEventListener('click', handleFirstInteraction);
    };

    window.addEventListener('click', handleFirstInteraction);
    window.addEventListener('mouseover', handleMouseOver);
    window.addEventListener('mousedown', handleMouseDown);

    return () => {
      window.removeEventListener('mouseover', handleMouseOver);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('click', handleFirstInteraction);
    };
  }, []);
};

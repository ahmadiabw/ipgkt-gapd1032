/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [clicked, setClicked] = useState(false);
  const [isHovering, setIsHovering] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  // High-performance, low-lag spring configuration
  const springConfig = { damping: 35, stiffness: 500, mass: 0.25 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

  useEffect(() => {
    // Only enable cursor on pointing devices that support hover (desktops)
    const mediaQuery = window.matchMedia('(pointer: fine)');
    if (mediaQuery.matches) {
      setEnabled(true);
    }

    const moveCursor = (e: MouseEvent) => {
      // Offset by -10 to center the 20px pointer ring
      cursorX.set(e.clientX - 10);
      cursorY.set(e.clientY - 10);

      // Detect if hover target is clickable to create a elegant scale effect
      const target = e.target as HTMLElement | null;
      if (target) {
        const isClickable = target.closest('button, a, input, select, textarea, [role="button"], .cursor-pointer');
        setIsHovering(!!isClickable);
      }
    };

    const handleMouseDown = () => setClicked(true);
    const handleMouseUp = () => setClicked(false);

    window.addEventListener('mousemove', moveCursor);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);

    return () => {
      window.removeEventListener('mousemove', moveCursor);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [cursorX, cursorY]);

  if (!enabled) return null;

  return (
    <>
      {/* 
        A single, elegant, translucent ring that tracks the mouse closely.
        No jarring blend-modes or heavy lag. Simple, functional, and premium.
      */}
      <motion.div
        className="fixed top-0 left-0 w-5 h-5 rounded-full border border-blue-500/40 bg-blue-500/5 pointer-events-none z-[9999] hidden sm:block shadow-[0_0_10px_rgba(59,130,246,0.1)]"
        style={{
          x: cursorXSpring,
          y: cursorYSpring,
          scale: clicked ? 0.8 : (isHovering ? 1.5 : 1),
          borderColor: isHovering ? 'rgba(59, 130, 246, 0.7)' : 'rgba(59, 130, 246, 0.35)',
          backgroundColor: isHovering ? 'rgba(59, 130, 246, 0.08)' : 'rgba(59, 130, 246, 0.03)',
        }}
        transition={{ type: 'tween', ease: 'easeOut', duration: 0.15 }}
      />
    </>
  );
}


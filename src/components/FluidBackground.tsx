/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';

interface FluidBackgroundProps {
  darkMode: boolean;
}

export function FluidBackground({ darkMode }: FluidBackgroundProps) {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0 select-none opacity-80">
      {/* Glow orb 1 */}
      <motion.div
        animate={{
          x: [0, 60, -40, 0],
          y: [0, -80, 50, 0],
          scale: [1, 1.15, 0.9, 1],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className={`absolute -top-32 -left-32 w-96 h-96 rounded-full blur-[120px] transition-colors duration-1000 ${
          darkMode 
            ? 'bg-blue-600/15' 
            : 'bg-blue-400/10'
        }`}
      />

      {/* Glow orb 2 */}
      <motion.div
        animate={{
          x: [0, -70, 50, 0],
          y: [0, 80, -40, 0],
          scale: [1, 0.9, 1.1, 1],
        }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className={`absolute -bottom-48 -right-48 w-[500px] h-[500px] rounded-full blur-[150px] transition-colors duration-1000 ${
          darkMode 
            ? 'bg-indigo-600/10' 
            : 'bg-[#93C5FD]/10'
        }`}
      />

      {/* Glow orb 3 */}
      <motion.div
        animate={{
          x: [0, 40, -50, 0],
          y: [0, 60, -65, 0],
        }}
        transition={{
          duration: 22,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className={`absolute top-1/3 left-2/3 w-80 h-80 rounded-full blur-[130px] transition-colors duration-1000 ${
          darkMode 
            ? 'bg-purple-600/5' 
            : 'bg-purple-300/5'
        }`}
      />

      {/* Subtle Grid overlay */}
      <div 
        className="absolute inset-0 opacity-[0.02] dark:opacity-[0.045] pointer-events-none transition-opacity duration-1000"
        style={{
          backgroundImage: `radial-gradient(${darkMode ? '#38BDF8' : '#1E3A8A'} 1px, transparent 1px)`,
          backgroundSize: '24px 24px',
        }}
      />
    </div>
  );
}

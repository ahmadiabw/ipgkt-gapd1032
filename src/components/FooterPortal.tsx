/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';

interface FooterPortalProps {
  darkMode: boolean;
  courseCode: string;
  courseName: string;
  onNavigate: (tab: string) => void;
}

export function FooterPortal({ darkMode, courseCode, courseName, onNavigate }: FooterPortalProps) {
  return (
    <footer className={`mt-16 border-t px-6 py-8 text-center text-xs justify-between items-center flex flex-col sm:flex-row gap-4 ${
      darkMode ? 'bg-slate-950 border-slate-900 text-slate-400' : 'bg-white border-slate-200 text-slate-500'
    }`}>
      <div className="flex flex-col text-left gap-1">
        <span className="font-extrabold tracking-wider text-slate-700 dark:text-slate-300 uppercase font-mono">
          {courseCode}: {courseName}
        </span>
        <span className="font-semibold text-slate-800 dark:text-slate-200">
          Hak Cipta Terpelihara Dr. Ahmadi © 2026 Institut Pendidikan Guru Kampus Tawau.
        </span>
      </div>
      <div className="flex gap-4 font-bold">
        <button 
          onClick={() => onNavigate('course')} 
          className="hover:underline hover:text-blue-600 transition-colors cursor-pointer bg-transparent border-none p-0 text-xs font-bold text-slate-600 dark:text-slate-300"
        >
          Maklumat Kursus
        </button>
        <button 
          onClick={() => onNavigate('modules')} 
          className="hover:underline hover:text-blue-600 transition-colors cursor-pointer bg-transparent border-none p-0 text-xs font-bold text-slate-600 dark:text-slate-300"
        >
          Nota Kuliah
        </button>
        <button 
          onClick={() => onNavigate('references')} 
          className="hover:underline text-blue-600 dark:text-blue-400 hover:text-blue-800 transition-colors cursor-pointer bg-transparent border-none p-0 text-xs font-bold"
        >
          Senarai Rujukan
        </button>
      </div>
    </footer>
  );
}

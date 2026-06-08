/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Layers, Search, Flame, Sun, Moon, RefreshCw } from 'lucide-react';

interface SearchResult {
  topicId: number;
  title: string;
  snippet: string;
  type: string;
}

interface HeaderPortalProps {
  darkMode: boolean;
  setDarkMode: (val: boolean) => void;
  sidebarOpen: boolean;
  setSidebarOpen: (val: boolean) => void;
  courseCode: string;
  searchQuery: string;
  setSearchQuery: (val: string) => void;
  searchResults: SearchResult[];
  onSelectResult: (topicId: number, title: string) => void;
  calculatedProgressPct: number;
  handleResetProgress: () => void;
}

export function HeaderPortal({
  darkMode,
  setDarkMode,
  sidebarOpen,
  setSidebarOpen,
  courseCode,
  searchQuery,
  setSearchQuery,
  searchResults,
  onSelectResult,
  calculatedProgressPct,
  handleResetProgress
}: HeaderPortalProps) {
  return (
    <header className={`h-16 sticky top-0 z-40 border-b transition-colors backdrop-blur-md flex items-center justify-between px-6 sm:px-8 py-3 ${
      darkMode ? 'bg-slate-950/90 border-slate-900 text-slate-50' : 'bg-white/90 border-slate-200 text-slate-900 shadow-sm'
    }`}>
      <div className="flex items-center gap-3">
        <button 
          id="toggle-sidebar"
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
        >
          <Layers className="w-5 h-5 text-blue-600 animate-pulse" />
        </button>
        <div className="flex flex-col">
          <span className="text-[10px] font-bold tracking-widest text-blue-600 uppercase font-mono">{courseCode}</span>
          <span className="text-sm font-extrabold tracking-tight hidden sm:inline md:text-base leading-none">Asas Pembelajaran Digital</span>
        </div>
      </div>

      {/* Global Search Bar */}
      <div className="relative max-w-md w-full mx-4 hidden md:block">
        <div className="flex items-center bg-slate-100 dark:bg-slate-900/60 rounded-full px-4 py-1.5 w-72">
          <Search className="w-4 h-4 text-slate-400 mr-2 flex-shrink-0" />
          <input
            type="text"
            placeholder="Cari konsep..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="bg-transparent text-xs outline-none w-full border-none focus:ring-0 p-0 text-slate-900 dark:text-slate-100"
          />
          {searchQuery && (
            <button 
              onClick={() => setSearchQuery('')}
              className="text-[9px] hover:underline text-slate-400 font-bold ml-1 cursor-pointer"
            >
              Clear
            </button>
          )}
        </div>

        {/* Search Result Overlay Box */}
        {searchResults.length > 0 && (
          <div className={`absolute top-full left-0 right-0 mt-2 rounded-xl shadow-2xl border p-2 text-xs overflow-hidden ${
            darkMode ? 'bg-slate-900 border-slate-800 text-slate-200' : 'bg-white border-slate-200 text-slate-800'
          }`}>
            <div className="px-2 py-1 font-bold text-slate-500 uppercase tracking-widest text-[9px] border-b border-slate-200 dark:border-slate-800 flex justify-between">
              <span>Hasil Carian</span>
              <span>{searchResults.length} dijumpai</span>
            </div>
            <div className="divide-y divide-slate-100 dark:divide-slate-800 max-h-60 overflow-y-auto">
              {searchResults.map((res, i) => (
                <button
                  key={i}
                  onClick={() => onSelectResult(res.topicId, res.title)}
                  className="w-full text-left px-2 py-2 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors flex flex-col gap-0.5 cursor-pointer"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-blue-600 dark:text-blue-400">{res.title}</span>
                    <span className="text-[8px] bg-slate-200 dark:bg-slate-800 text-slate-500 dark:text-slate-400 px-1.5 py-0.5 rounded uppercase font-mono font-bold">{res.type}</span>
                  </div>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400 line-clamp-1">{res.snippet}</p>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Right side controls */}
      <div className="flex items-center gap-3">
        {/* Quick tracker component */}
        <div className="hidden lg:flex items-center gap-2 bg-slate-100 dark:bg-slate-850 px-3 py-1 rounded-full text-xs font-bold text-blue-600 dark:text-blue-400 border border-slate-200 dark:border-slate-800">
          <Flame className="w-4 h-4 text-amber-500 fill-amber-500 animate-pulse" />
          <span>Progres: {calculatedProgressPct}%</span>
        </div>

        <button
          onClick={() => setDarkMode(!darkMode)}
          className="p-2 rounded-xl border hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
          title="Tukar Skema Warna"
        >
          {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-750" />}
        </button>

        {/* Quick Reset State */}
        <button
          onClick={handleResetProgress}
          className="p-2 rounded-xl border border-red-200 text-red-500 dark:border-red-900/50 hover:bg-red-50 dark:hover:bg-red-950/20 transition-colors cursor-pointer"
          title="Reset Progres Portal"
        >
          <RefreshCw className="w-4 h-4" />
        </button>
      </div>
    </header>
  );
}

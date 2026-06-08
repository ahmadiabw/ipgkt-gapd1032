/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { 
  Home, 
  Award, 
  BookOpen, 
  ListChecks, 
  FileText, 
  Users, 
  Download, 
  BookMarked,
  Sliders
} from 'lucide-react';

interface MenuItem {
  id: string;
  label: string;
  icon: React.ComponentType<any>;
}

interface MainMenuProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
  darkMode: boolean;
  calculatedProgressPct: number;
  onSelectLecturer: () => void;
  lecturerName: string;
  setLecturerName: (name: string) => void;
}

export function MainMenu({
  currentTab,
  setCurrentTab,
  sidebarOpen,
  setSidebarOpen,
  darkMode,
  calculatedProgressPct,
  onSelectLecturer,
  lecturerName,
  setLecturerName
}: MainMenuProps) {
  const menuItems: MenuItem[] = [
    { id: 'home', label: 'Papan Pemuka', icon: Home },
    { id: 'course', label: 'Maklumat Kursus', icon: Award },
    { id: 'modules', label: 'Modul Belajar', icon: BookOpen },
    { id: 'nf2f', label: 'Guided Learning NF2F', icon: ListChecks },
    { id: 'tutorial', label: 'Tugasan Tutorial', icon: FileText },
    { id: 'assessment', label: 'Pentaksiran', icon: Users },
    { id: 'downloads', label: 'Muat Turun', icon: Download },
    { id: 'references', label: 'Senarai Rujukan', icon: BookMarked },
    { id: 'editor', label: 'Studio Pengurus CMS', icon: Sliders },
  ];

  return (
    <aside className={`fixed left-0 bottom-0 top-[65px] z-30 transition-all duration-300 border-r ${
      darkMode ? 'bg-slate-950 border-slate-900 text-slate-300' : 'bg-slate-900 border-slate-800 text-slate-300'
    } ${sidebarOpen ? 'w-[240px]' : 'w-0 sm:w-16 overflow-hidden'}`}>
      <div className="flex flex-col h-full justify-between py-4 select-none">
        
        {/* Nav Menu */}
        <div className="space-y-1.5 px-3">
          <span className={`px-3 text-[9px] font-bold tracking-widest uppercase font-mono text-slate-500 block mb-2 transition-opacity duration-200 ${!sidebarOpen && 'sm:opacity-0'}`}>
            Menu Utama
          </span>

          {menuItems.map((item) => {
            const IconComponent = item.icon;
            const isActive = currentTab === item.id;
            
            return (
              <button
                key={item.id}
                onClick={() => {
                  setCurrentTab(item.id);
                  if (window.innerWidth < 640) setSidebarOpen(false); // Autoclose on mobile
                }}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-black tracking-tight transition-all duration-200 cursor-pointer ${
                  isActive 
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/25' 
                    : 'hover:bg-slate-800/40 text-slate-400 hover:text-white'
                }`}
              >
                <IconComponent className={`w-4 h-4 flex-shrink-0 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                <span className={`truncate transition-opacity duration-200 ${!sidebarOpen && 'sm:opacity-0'}`}>{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </aside>
  );
}

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Download } from 'lucide-react';
import { downloadResources } from '../../data/courseData';

interface DownloadsTabProps {
  darkMode: boolean;
  showToastNotification: (message: string, type?: 'success' | 'warning' | 'info') => void;
}

export function DownloadsTab({ darkMode, showToastNotification }: DownloadsTabProps) {
  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex flex-col gap-1.5 border-b pb-5">
        <span className="text-[10px] font-bold tracking-widest text-blue-600 uppercase font-mono">Pusat Muat Turun Guru Pelatih</span>
        <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight">Download Centre</h1>
        <p className="text-xs text-slate-500">Akses senarai muat turun draf kuliah, template tugasan serta rujukan rasmi yang berkaitan sedia muat turun.</p>
      </div>

      {/* Resources list categorized */}
      <div className={`p-6 rounded-3xl border text-left ${
        darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
      }`}>
        <div className="divide-y divide-slate-105 dark:divide-slate-800">
          {downloadResources.map((res) => (
            <div key={res.id} className="flex flex-wrap items-center justify-between py-4 text-xs gap-3">
              <div className="flex gap-3 items-start flex-1 min-w-[200px]">
                <span className="text-[9px] bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-400 px-2 py-0.5 rounded uppercase font-mono font-bold self-start mt-0.5">{res.format}</span>
                <div className="flex flex-col">
                  <span className="font-extrabold text-slate-850 dark:text-slate-100 leading-relaxed">{res.title}</span>
                  <span className="text-[10px] text-slate-400 mt-0.5 font-semibold">Kategori: {res.category} | Saiz: **{res.size}**</span>
                </div>
              </div>

              <button
                onClick={() => showToastNotification(`Siri fail "${res.title}" sedang disiapkan untuk dimuat turun ke komputer peranti anda!`, "success")}
                className="px-3.5 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-[10px] font-bold tracking-tight transition-colors flex items-center gap-1 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Muat Turun</span>
              </button>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}

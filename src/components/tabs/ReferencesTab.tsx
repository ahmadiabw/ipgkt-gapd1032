/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { academicReferences } from '../../data/courseData';

interface ReferencesTabProps {
  darkMode: boolean;
}

export function ReferencesTab({ darkMode }: ReferencesTabProps) {
  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex flex-col gap-1.5 border-b pb-5">
        <span className="text-[10px] font-bold tracking-widest text-blue-600 uppercase font-mono">Bibliografi Khas GAPD1032</span>
        <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight">Rujukan Akademik Berautoriti (APA 7th Edition)</h1>
        <p className="text-xs text-slate-500">Senarai rujukan asas, tambahan, serta manual perundangan siber rasmi yang dipetakan di dalam pelan MK.</p>
      </div>

      {/* References layout segmented */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
        
        {/* Left: Books & Journals */}
        <div className="space-y-6">
          
          {/* Books sub-card */}
          <div className={`p-6 rounded-3xl border hover:scale-[1.015] hover:shadow-lg hover:border-blue-500/30 transition-all duration-200 cursor-pointer ${
            darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-205'
          }`}>
            <h2 className="text-xs font-bold uppercase tracking-wider text-blue-600 mb-4 font-mono">Buku Rujukan Asas</h2>
            <div className="space-y-3">
              {academicReferences.books.map((book, i) => (
                <p key={i} className="text-xs leading-relaxed text-slate-700 dark:text-slate-200 pl-4 -indent-4 font-sans font-semibold">
                  {book}
                </p>
              ))}
            </div>
          </div>

          {/* Journals */}
          <div className={`p-6 rounded-3xl border hover:scale-[1.015] hover:shadow-lg hover:border-emerald-500/30 transition-all duration-200 cursor-pointer ${
            darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
          }`}>
            <h2 className="text-xs font-bold uppercase tracking-wider text-emerald-505 mb-4 font-mono">Artikel Jurnal & Kertas Kerja</h2>
            <div className="space-y-3">
              {academicReferences.journals.map((journ, i) => (
                <p key={i} className="text-xs leading-relaxed text-slate-700 dark:text-slate-200 pl-4 -indent-4 font-sans font-semibold italic">
                  {journ}
                </p>
              ))}
            </div>
          </div>

        </div>

        {/* Right: Official Documents & Websites */}
        <div className="space-y-6">
          
          {/* Official docs */}
          <div className={`p-6 rounded-3xl border hover:scale-[1.015] hover:shadow-lg hover:border-purple-500/30 transition-all duration-200 cursor-pointer ${
            darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
          }`}>
            <h2 className="text-xs font-bold uppercase tracking-wider text-purple-500 mb-4 font-mono">Dokumen Rasmi KPM & IPGM</h2>
            <div className="space-y-3">
              {academicReferences.officialDocuments.map((doc, i) => (
                <p key={i} className="text-xs leading-relaxed text-slate-700 dark:text-slate-200 pl-4 -indent-4 font-semibold">
                  {doc}
                </p>
              ))}
            </div>
          </div>

          {/* Web resources */}
          <div className={`p-6 rounded-3xl border hover:scale-[1.015] hover:shadow-lg hover:border-indigo-500/30 transition-all duration-200 cursor-pointer ${
            darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
          }`}>
            <h2 className="text-xs font-bold uppercase tracking-wider text-indigo-500 mb-4 font-mono">Sumber Rangkaian Web Global (ISTE)</h2>
            <div className="space-y-3">
              {academicReferences.webResources.map((web, i) => (
                <p key={i} className="text-xs leading-relaxed text-slate-900 dark:text-slate-100 pl-4 -indent-4 font-bold break-all hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                  {web}
                </p>
              ))}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}

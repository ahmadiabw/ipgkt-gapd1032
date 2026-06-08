/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { courseInfo } from '../../data/courseData';

interface AssessmentTabProps {
  darkMode: boolean;
}

export function AssessmentTab({ darkMode }: AssessmentTabProps) {
  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex flex-col gap-1.5 border-b pb-5">
        <span className="text-[10px] font-bold tracking-widest text-blue-600 uppercase font-mono">Kerangka Pentaksiran Kursus</span>
        <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight">Pentaksiran & Rubrik GAPD1032</h1>
        <p className="text-xs text-slate-500">Skema pecahan pemarkahan, kriteria pemetaan pentaksiran berterusan sepanjang pengajian.</p>
      </div>

      {/* Continuous assessment cards overview with detailed progress timeline */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Left: Continuous assessment detail cards */}
        <div className="md:col-span-2 space-y-4 text-left">
          {courseInfo.assessments.map((ass, idx) => (
            <div key={idx} className={`p-5 rounded-3xl border flex gap-4 ${
              darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
            }`}>
              <div className="text-3xl font-extrabold text-blue-605 dark:text-blue-400 font-mono w-14">{ass.percentage}%</div>
              <div className="text-xs flex-1">
                <h3 className="font-extrabold text-slate-850 dark:text-slate-100">{ass.method}</h3>
                <p className="text-slate-500 mt-1 leading-relaxed">{ass.details}</p>
                <span className="text-[10px] font-bold text-emerald-505 dark:text-emerald-450 block uppercase font-mono mt-2 tracking-wide">PERUNTUKAN SLT: {ass.sltHours} JAM</span>
              </div>
            </div>
          ))}
        </div>

        {/* Right: Rubric timeline and standards criteria info */}
        <div className={`p-6 rounded-3xl border text-xs shadow-sm text-left ${
          darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
        }`}>
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-4 font-mono">Glosari Tahap Pencapaian IPG</h3>
          
          <div className="space-y-4">
            {[
              { grade: "A / A- (Amat Cemerlang)", desc: "Mempamerkan hujah bertulis tajam, integrasi model pedagogi TPACK/3E yang berstruktur tinggi." },
              { grade: "B+ / B / B- (Kepujian)", desc: "Menyediakan bahan bantu PdP digital lancar dengan penggunaan instrumen siber yang betul." },
              { grade: "C+ / C (Lulus)", desc: "Memiliki kefahaman teori pengajaran berasaskan standard pelajar ISTE secara memuaskan." }
            ].map((crit, i) => (
              <div key={i} className="flex flex-col border-b dark:border-slate-800 pb-3 last:border-none last:pb-0">
                <span className="font-extrabold text-blue-600 dark:text-blue-400 block leading-tight">{crit.grade}</span>
                <p className="text-[10px] text-slate-500 leading-normal mt-1">{crit.desc}</p>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
}

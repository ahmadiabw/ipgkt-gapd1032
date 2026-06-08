/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { courseInfo, topicsData } from '../../data/courseData';

interface CourseInfoTabProps {
  darkMode: boolean;
  setSelectedTopicId: (id: number) => void;
  setCurrentTab: (tab: string) => void;
}

export function CourseInfoTab({
  darkMode,
  setSelectedTopicId,
  setCurrentTab
}: CourseInfoTabProps) {
  return (
    <div className="space-y-6">
      
      {/* Summary Header */}
      <div className="flex flex-col gap-1.5 border-b pb-5">
        <span className="text-[10px] font-bold tracking-widest text-blue-600 uppercase font-mono">RMK GAPD1032</span>
        <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight">Maklumat Kursus</h1>
        <p className="text-xs text-slate-500">Struktur silibus rasmi pengajian Asas Pembelajaran Digital peringkat Institut Pendidikan Guru Malaysia.</p>
      </div>

      {/* Course Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Left Block: Sinopsis Dwi-Bahasa */}
        <div className={`p-6 rounded-3xl border hover:scale-[1.012] hover:shadow-lg hover:border-blue-500/30 transition-all duration-200 cursor-pointer ${
          darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
        }`}>
          <h2 className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400 mb-3">Sinopsis Kursus</h2>
          <div className="space-y-4">
            <div>
              <span className="text-[10px] font-bold text-slate-600 dark:text-slate-400 block mb-1">BAHASA MELAYU</span>
              <p className="text-xs leading-relaxed text-slate-900 dark:text-slate-100 font-bold">{courseInfo.synopsis}</p>
            </div>
            <div className="border-t pt-3 dark:border-slate-800">
              <span className="text-[10px] font-bold text-slate-600 dark:text-slate-400 block mb-1">ENGLISH VERSION</span>
              <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-300 font-bold italic">{courseInfo.synopsisEnglish}</p>
            </div>
          </div>
        </div>

        {/* Right Block: CLOs outcomes */}
        <div className={`p-6 rounded-3xl border hover:scale-[1.012] hover:shadow-lg hover:border-blue-500/30 transition-all duration-200 cursor-pointer ${
          darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
        }`}>
          <h2 className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400 mb-4">Hasil Pembelajaran Kursus (CLO)</h2>
          <div className="space-y-4">
            {courseInfo.clos.map((clo, index) => (
              <div key={index} className="flex gap-3 items-start border-b dark:border-slate-800 pb-3 last:border-none last:pb-0">
                <span className="text-xs bg-blue-600 text-white font-extrabold px-2.5 py-1 rounded-lg flex-shrink-0 font-mono">{clo.code}</span>
                <div className="text-xs">
                  <p className="font-bold text-slate-950 dark:text-slate-100 leading-normal">{clo.statement}</p>
                  <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-bold mt-1 block font-mono">{clo.domain}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* PLO mapping values */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
        {courseInfo.plos.map((plo, i) => (
          <div key={i} className={`p-4 rounded-2xl border ${darkMode ? 'bg-slate-900 border-slate-850' : 'bg-slate-50 border-slate-200'}`}>
            <span className="text-xs font-bold text-emerald-600 dark:text-emerald-500 font-mono tracking-wider">{plo.code}</span>
            <h3 className="text-xs font-extrabold text-slate-950 dark:text-slate-50 mt-1">{plo.name}</h3>
            <p className="text-[10px] text-slate-700 dark:text-slate-300 leading-relaxed mt-1 font-semibold">{plo.desc}</p>
          </div>
        ))}
      </div>

      {/* Grade Distribution & SLT Hours */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Grade Breakdown Column */}
        <div className={`p-6 rounded-3xl border md:col-span-1 ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
          <h2 className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400 mb-4">Pembahagian Markah Pentaksiran</h2>
          
          <div className="space-y-4">
            {[
              { name: "Projek Pembelajaran Digital", percentage: 50, color: "bg-blue-600" },
              { name: "Penulisan Reflektif (1k kata)", percentage: 30, color: "bg-emerald-500" },
              { name: "Sesi Ujian/Kuiz Objektif", percentage: 20, color: "bg-amber-500" },
            ].map((pct, i) => (
              <div key={i} className="text-xs">
                <div className="flex justify-between items-center font-bold mb-1.5">
                  <span className="text-slate-800 dark:text-slate-200">{pct.name}</span>
                  <span className="font-mono text-emerald-500">{pct.percentage}%</span>
                </div>
                <div className="w-full h-2 bg-slate-200 dark:bg-slate-950 border dark:border-slate-850 rounded-full overflow-hidden">
                  <div className={`h-full ${pct.color}`} style={{ width: `${pct.percentage}%` }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Weekly learning roadmap planner */}
        <div className={`p-6 rounded-3xl border md:col-span-2 ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
          <h2 className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400 mb-4">Jadual Pengajian Mingguan (Silibus Outline)</h2>
          
          <div className="max-h-72 overflow-y-auto pr-2 divide-y divide-slate-100 dark:divide-slate-800 space-y-2">
            {courseInfo.weeklySchedule.map((sched, i) => (
              <div key={i} className="flex gap-3 py-2.5 items-start text-xs">
                <span className="text-[10px] bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 px-2.5 py-1 rounded font-bold font-mono uppercase">{sched.week}</span>
                <div className="flex flex-col flex-1">
                  <span className="font-bold text-slate-950 dark:text-slate-100">Topik {sched.topicId}: {topicsData.find(t => t.id === sched.topicId)?.title}</span>
                  <span className="text-[10px] text-slate-600 dark:text-slate-350 mt-0.5 leading-relaxed font-bold">{sched.details}</span>
                </div>
                <button
                  onClick={() => {
                    setSelectedTopicId(sched.topicId);
                    setCurrentTab('modules');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="text-[9px] text-blue-600 hover:underline font-bold self-center cursor-pointer"
                >
                  Ke Sesi
                </button>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
}

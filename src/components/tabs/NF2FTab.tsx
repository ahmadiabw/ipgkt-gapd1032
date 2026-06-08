/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ExternalLink } from 'lucide-react';
import { topicsData } from '../../data/courseData';
import { StudentProgress } from '../../types';

interface NF2FTabProps {
  darkMode: boolean;
  nf2fTopicId: number;
  setNf2fTopicId: (id: number) => void;
  progress: StudentProgress;
  handleToggleNf2fCompletion: (id: number) => void;
  showToastNotification: (message: string, type?: 'success' | 'warning' | 'info') => void;
}

export function NF2FTab({
  darkMode,
  nf2fTopicId,
  setNf2fTopicId,
  progress,
  handleToggleNf2fCompletion,
  showToastNotification
}: NF2FTabProps) {
  const activeTopic = topicsData.find(t => t.id === nf2fTopicId) || topicsData[0];
  const isCompleted = !!progress.completedNf2f[activeTopic.id];

  return (
    <div className="space-y-6">
      
      {/* Header layout */}
      <div className="flex flex-col gap-1.5">
        <span className="text-[10px] font-bold tracking-widest text-blue-600 uppercase font-mono">Pembelajaran Berpandu (NF2F)</span>
        <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight">Guided NF2F Learning Modules</h1>
        <p className="text-xs text-slate-500">Modul pembelajaran berpandu luar-kuliah (bukan bersemuka) berstruktur jam yang menepati jumlah SLT kurikulum GAPD1032.</p>
        
        {/* Topic pil selector */}
        <div className="flex flex-wrap gap-2 mt-2">
          {topicsData.map((topic) => (
            <button
              key={topic.id}
              onClick={() => {
                setNf2fTopicId(topic.id);
                window.scrollTo({ top: 150, behavior: 'smooth' });
              }}
              className={`px-3 py-1.5 text-xs font-extrabold rounded-2xl border transition-all cursor-pointer ${
                nf2fTopicId === topic.id
                  ? 'bg-blue-600 text-white border-blue-600 shadow-md shadow-blue-500/20'
                  : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
              }`}
            >
              Topik {topic.id}
            </button>
          ))}
        </div>
      </div>

      {/* Content Box for active topic list guided */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left: General activity timeline schedule with specific minutes timers */}
        <div className="lg:col-span-2 space-y-6">
          
          <div className={`p-6 rounded-3xl border shadow-sm ${
            darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
          }`}>
            <div className="flex justify-between items-center mb-4 text-left">
              <div className="flex flex-col">
                <h2 className="text-sm font-extrabold tracking-tight">Pelan Aktiviti Mandiri Topik {activeTopic.id}</h2>
                <p className="text-[10px] text-slate-500 font-bold">Anggaran Jumlah Masa Ditugaskan: <b className="text-blue-600 dark:text-blue-400">{activeTopic.nf2f.totalMinutes} Minit</b> (Menepati Jam Pembatasan SLT)</p>
              </div>
              <span className="text-xs bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-400 px-2.5 py-1 rounded-lg font-bold font-mono">
                {activeTopic.nf2f.totalMinutes} MIN
              </span>
            </div>

            <div className="space-y-4 relative pl-4 border-l border-slate-200 dark:border-slate-800 text-left">
              {activeTopic.nf2f.activityList.map((item, index) => (
                <div key={index} className="relative py-2 text-xs">
                  <span className="absolute -left-[21px] top-4.5 w-2 h-2 rounded-full bg-blue-600"></span>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[11px] font-bold text-slate-800 dark:text-slate-100">{item.name}</span>
                    <span className="text-[10px] bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 px-2 py-0.5 rounded font-mono font-bold">{item.estimatedMinutes} Minit</span>
                  </div>
                  <p className="text-[10px] text-slate-500 mt-1 leading-normal font-medium">{item.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Reflection & prompt responses interface */}
          <div className={`p-6 rounded-3xl border shadow-sm text-left ${
            darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
          }`}>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">Forum Refleksi & Cabaran KBAT</h3>
            <p className="text-[11px] text-zinc-500 mb-3 font-semibold">Papan soalan pemikiran kritikal di bawah dirangka khas bagi menguji huraian logik siswa:</p>

            <div className="p-4 rounded-2xl bg-slate-55 dark:bg-slate-950 text-xs flex flex-col gap-2.5 border dark:border-slate-850">
              <span className="text-[9px] font-bold text-emerald-500 uppercase tracking-widest font-mono">SOALAN PENAAKULAN</span>
              <p className="font-extrabold text-slate-800 dark:text-slate-100">{activeTopic.tutorial.problemSolving}</p>
              <textarea
                placeholder="Taip jawapan perbincangan hujah anda di sini untuk diserahkan ke jurnal..."
                rows={4}
                className={`w-full p-2.5 rounded-xl border text-xs font-medium focus:outline-none focus:ring-1 focus:ring-emerald-500 leading-relaxed font-sans mt-1 ${
                  darkMode ? 'bg-slate-900 border-slate-800 text-slate-100 placeholder-slate-700' : 'bg-white border-slate-200 text-slate-800'
                }`}
              />
              <button
                onClick={() => {
                  showToastNotification("Ulasan draf jawapan forum siber anda disimpan secara tempatan!", "success");
                }}
                className="self-end px-3 py-1.5 bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg text-[10px] font-bold transition-all cursor-pointer"
              >
                Simpan Draf Forum
              </button>
            </div>
          </div>

        </div>

        {/* Right: progress checklist details */}
        <div className="space-y-6 text-left">
          
          <div className={`p-6 rounded-3xl border text-xs flex flex-col justify-between ${
            darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
          }`}>
            <div>
              <h3 className="text-sm font-extrabold tracking-tight mb-2">Checklist Sesi Mandiri</h3>
              <p className="text-[10px] text-slate-400 mb-4 font-semibold">Pastikan anda sudah melengkapkan rujukan bagi kesemua tugasan sebelum mengesahkan status.</p>
              
              <div className="space-y-3">
                {activeTopic.nf2f.activityList.map((ac, idx) => (
                  <label key={idx} className="flex gap-2.5 items-start cursor-pointer group">
                    <input 
                      type="checkbox" 
                      readOnly 
                      checked={isCompleted} 
                      className="mt-0.5 rounded border-slate-300 text-blue-600 focus:ring-blue-500 dark:border-slate-800 bg-transparent"
                    />
                    <div className="flex flex-col">
                      <span className="font-bold text-slate-800 dark:text-slate-200 group-hover:text-blue-500 transition-colors">{ac.type} Misi</span>
                      <span className="text-[10px] text-slate-500 leading-none">{ac.name}</span>
                    </div>
                  </label>
                ))}
              </div>
            </div>

            <button
              onClick={() => handleToggleNf2fCompletion(activeTopic.id)}
              className={`w-full py-2.5 rounded-xl font-bold text-xs mt-6 cursor-pointer text-center transition-all ${
                isCompleted
                  ? 'bg-emerald-500 text-white shadow-inner'
                  : 'bg-indigo-600 hover:bg-indigo-700 text-white'
              }`}
            >
              {isCompleted ? "Misi Disahkan Lengkap" : "Tandakan Selesai Sesi"}
            </button>
          </div>

          {/* Additional scholarly reference block */}
          <div className={`p-6 rounded-3xl border ${
            darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
          }`}>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3 font-mono">Bacaan Tambahan Topik</h3>
            <div className="space-y-3">
              {activeTopic.readings.map((read, idx) => (
                <div key={idx} className="p-3 bg-slate-50/50 dark:bg-slate-950 rounded-2xl border dark:border-slate-850 text-[10px]">
                  <span className="font-bold text-blue-550 dark:text-blue-400 block uppercase font-mono tracking-widest leading-none">{read.type}</span>
                  <p className="font-extrabold text-slate-800 dark:text-slate-100 mt-1">{read.title}</p>
                  <span className="text-slate-500 mt-0.5 block">{read.author} ({read.year})</span>
                  <a
                    href="#/"
                    onClick={(e) => {
                      e.preventDefault();
                      showToastNotification(`Membuka pautan: ${read.title} sedia dimuat draf.`);
                    }}
                    className="text-blue-650 hover:underline mt-1.5 flex items-center gap-1 font-bold"
                  >
                    <span>{read.linkText}</span>
                    <ExternalLink className="w-2.5 h-2.5" />
                  </a>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>

    </div>
  );
}

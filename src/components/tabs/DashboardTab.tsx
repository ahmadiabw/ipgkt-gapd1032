/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { TrendingUp, Sparkles, BookOpen } from 'lucide-react';
import { courseInfo } from '../../data/courseData';
import { StudentProgress } from '../../types';

interface DashboardTabProps {
  darkMode: boolean;
  progress: StudentProgress;
  calculatedProgressPct: number;
  chatInquiry: string;
  setChatInquiry: (val: string) => void;
  chatAnswer: string | null;
  setChatAnswer: (val: string | null) => void;
  handleAskCikgu: () => void;
  setCurrentTab: (tab: string) => void;
  showToastNotification: (message: string, type?: 'success' | 'warning' | 'info') => void;
  courseInfo?: any;
}

export function DashboardTab({
  darkMode,
  progress,
  calculatedProgressPct,
  chatInquiry,
  setChatInquiry,
  chatAnswer,
  setChatAnswer,
  handleAskCikgu,
  setCurrentTab,
  showToastNotification,
  courseInfo: courseInfoProp
}: DashboardTabProps) {
  const info = courseInfoProp || courseInfo;
  return (
    <div className="space-y-6">
      
      {/* Hero Banner Grid Gradient */}
      <div className="rounded-3xl p-6 sm:p-8 md:p-10 text-white relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-955 to-blue-950 shadow-2xl border border-slate-800">
        <div className="absolute right-0 top-0 w-1/3 h-full opacity-10 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-400 via-emerald-400 to-slate-900 rounded-full blur-3xl"></div>
        
        <div className="max-w-2xl text-left flex flex-col gap-2">
          <span className="inline-block bg-blue-600 text-white font-mono font-extrabold text-[10px] uppercase tracking-widest px-3 py-1 rounded-full w-max">
            Portal Akademik Premium IPG
          </span>
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight mt-1 leading-tight text-slate-50">
            {courseInfo.name}
          </h1>
          <span className="text-sm font-semibold font-mono text-emerald-400">{courseInfo.code} • Kusus Elektif (terbuka)</span>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-xl font-medium mt-2">
            Kursus ini dirangka bagi melahirkan guru pelatih bersahaja digital, kompeten dari segi pedagogi TPACK, model 3E, serta beridentiti warganegara digital yang bertanggungjawab di alam siber.
          </p>
          
          <div className="flex flex-wrap gap-x-6 gap-y-2 mt-4 text-[11px] font-bold text-slate-300 border-t border-slate-800 pt-3">
            <span>Semester: <b className="text-white">{courseInfo.semester}</b></span>
            <span>Unit Kredit: <b className="text-white">{courseInfo.credit}</b></span>
            <span>Jumlah SLT: <b className="text-white">{courseInfo.slt} Jam</b></span>
          </div>
        </div>
      </div>

      {/* Progress Tracker Widget & Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Left: Interactive Circular Ring or Bar for Student Status */}
        <div className={`p-6 rounded-3xl border shadow-sm ${
          darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
        } md:col-span-2 flex flex-col justify-between`}>
          <div className="flex items-center justify-between mb-4">
            <div className="flex flex-col">
              <h2 className="text-sm font-extrabold tracking-tight">Pencapaian Pelajar (Student Milestones)</h2>
              <p className="text-[10px] text-slate-500">Progres ini diselaraskan mengikut amalan hasil pembelajaran CLO</p>
            </div>
            <TrendingUp className="w-5 h-5 text-blue-600" />
          </div>

          {/* Tracker breakdown bars */}
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 py-2">
            {[
              { name: "Topik Diselesai", state: progress.completedTopics.length, total: 8, color: "bg-blue-600 text-blue-600" },
              { name: "Kuiz Lulus", state: Object.keys(progress.completedQuizzes).length, total: 8, color: "bg-emerald-500 text-emerald-500" },
              { name: "NF2F Ditelaah", state: Object.keys(progress.completedNf2f).filter(k => progress.completedNf2f[Number(k)]).length, total: 8, color: "bg-amber-500 text-amber-500" },
              { name: "Tugasan Tutorial", state: Object.keys(progress.completedTutorials).filter(k => progress.completedTutorials[Number(k)]).length, total: 8, color: "bg-rose-500 text-rose-500" }
            ].map((item, idx) => {
              const pct = Math.round((item.state / item.total) * 100);
              return (
                <div key={idx} className="bg-slate-50 dark:bg-slate-950 p-3 rounded-2xl border dark:border-slate-855 flex flex-col justify-between h-24">
                  <span className="text-[10px] font-bold text-slate-400 uppercase leading-none">{item.name}</span>
                  <div className="flex flex-col mt-2">
                    <span className="text-xl font-bold tracking-tight">{item.state} / {item.total}</span>
                    <div className="w-full h-1 bg-slate-200 dark:bg-slate-800 rounded-full mt-1.5 overflow-hidden">
                      <div className={`h-full ${item.color.split(' ')[0]}`} style={{ width: `${pct}%` }}></div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-4 pt-3 border-t dark:border-slate-800 flex justify-between items-center text-xs">
            <span className="font-semibold text-slate-500">Peta Kemajuan Keseluruhan Portal</span>
            <span className="font-extrabold text-blue-600 dark:text-blue-400">{calculatedProgressPct}% Lengkap</span>
          </div>
        </div>

        {/* Right: Academic Calendar / Timeline widget */}
        <div className={`p-6 rounded-3xl border shadow-sm ${
          darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
        } flex flex-col justify-between`}>
          <h2 className="text-sm font-extrabold tracking-tight mb-3">Pentaksiran Berterusan</h2>
          
          <div className="space-y-3">
            {info.assessments.map((ass: any, i: number) => (
              <div key={i} className="flex gap-2.5 items-start text-xs border-l-2 border-slate-300 dark:border-slate-705 pl-3 py-0.5">
                <div className="flex flex-col flex-1 text-left">
                  <span className="font-bold text-slate-800 dark:text-slate-200">{ass.method}</span>
                  <span className="text-[10px] text-slate-400">Pemberatan: <b>{ass.percentage}%</b> • SLT: {ass.sltHours} Jam</span>
                </div>
                <span className="text-[9px] bg-blue-100 dark:bg-blue-950/40 text-blue-700 dark:text-blue-400 px-1.5 py-0.5 rounded font-bold font-mono uppercase">AKSES</span>
              </div>
            ))}
          </div>

          <button 
            onClick={() => {
              setCurrentTab('assessment');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="w-full py-2 bg-slate-100 dark:bg-slate-850 dark:hover:bg-slate-800 hover:bg-slate-200 text-[11px] font-bold rounded-xl transition-all mt-4 text-center cursor-pointer"
          >
            Lihat Rubrik Penuh & Timeline
          </button>
        </div>
      </div>

      {/* Quick Navigation Cards */}
      <div>
        <h2 className="text-sm font-extrabold tracking-tight mb-4">Pautan Pintasan Modul Portal</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            { tab: 'course', heading: 'Course Info', desc: 'Rancangan Maklumat Kursus', color: 'from-blue-500' },
            { tab: 'modules', heading: 'Lecture Notes', desc: 'Silibus Nota 8 Topik', color: 'from-emerald-500' },
            { tab: 'nf2f', heading: 'NF2F Guided Learning', desc: 'Aktiviti Jam Mandiri', color: 'from-amber-500' },
            { tab: 'tutorial', heading: 'Tugasan Tutorial', desc: 'Kajian Kes & Kolaboratif', color: 'from-purple-500' },
            { tab: 'assessment', heading: 'Assessment Details', desc: 'Pemarkahan & Kriteria', color: 'from-pink-500' },
            { tab: 'downloads', heading: 'Download Centre', desc: 'Slaid & Dokumen Sokongan', color: 'from-indigo-400' },
            { tab: 'references', heading: 'References APA 7', desc: 'Akademik Berautoriti', color: 'from-rose-500' },
            { tab: 'modules', heading: 'Interactive Quiz', desc: 'Ujian CLO Terbina', color: 'from-cyan-500' }
          ].map((card, i) => (
            <button
              key={i}
              onClick={() => {
                setCurrentTab(card.tab);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className={`p-4 rounded-2xl border text-left hover:-translate-y-1 hover:shadow-md transition-all duration-300 flex flex-col justify-between h-28 cursor-pointer ${
                darkMode ? 'bg-slate-900 border-slate-850' : 'bg-white border-slate-200'
              }`}
            >
              <span className={`w-2 h-6 rounded-full bg-gradient-to-b ${card.color}`}></span>
              <div className="flex flex-col mt-2">
                <span className="text-xs font-extrabold tracking-tight text-slate-850 dark:text-slate-100">{card.heading}</span>
                <span className="text-[10px] text-slate-400 mt-0.5 leading-tight line-clamp-1">{card.desc}</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Chatbot & Q&A Interactive Widget */}
      <div className={`p-6 rounded-3xl border shadow-sm relative overflow-hidden ${
        darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
      }`}>
        <div className="absolute right-0 bottom-0 opacity-10">
          <Sparkles className="w-48 h-48 text-blue-600" />
        </div>
        
        <div className="flex items-center gap-2 mb-3">
          <Sparkles className="w-5 h-5 text-blue-600 animate-pulse" />
          <h2 className="text-sm font-extrabold tracking-tight">Tanya Cikgu Digital (Enjin Carian Kurikulum Pintar)</h2>
        </div>
        <p className="text-[11px] text-slate-500 leading-relaxed mb-4 max-w-xl">
          Mempunyai soalan akademik mengenai subtopik kursus GAPD1032? Taip tajuk subjek (cth: <b>TPACK</b>, <b>Reka bentuk 3E</b>, <b>Netiket siber</b>, <b>Akta MCMC</b>) di bawah untuk mengekstrak penjelasan khusus dengan serta-merta.
        </p>

        <div className="flex gap-2 max-w-2xl">
          <input
            type="text"
            placeholder="Tanyakan topik: cth. Apakah maksud Model 3E?"
            value={chatInquiry}
            onChange={(e) => setChatInquiry(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleAskCikgu()}
            className={`flex-1 px-3 py-2 rounded-xl text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-blue-500 ${
              darkMode ? 'bg-slate-950 border-slate-800 text-slate-100 placeholder-slate-600' : 'bg-slate-100 border-slate-200 text-slate-800 placeholder-slate-400'
            }`}
          />
          <button
            onClick={handleAskCikgu}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold transition-all cursor-pointer"
          >
            Tanya Cikgu
          </button>
        </div>

        {chatAnswer && (
          <div className={`p-4 rounded-2xl border text-xs leading-relaxed mt-4 transition-colors max-w-3xl ${
            darkMode ? 'bg-slate-950/60 border-slate-800 text-slate-300' : 'bg-blue-5/50 border-blue-100 text-slate-800'
          }`}>
            <p className="whitespace-pre-line">{chatAnswer.replace(/\*\*/g, '')}</p>
            <button
              onClick={() => setChatAnswer(null)}
              className="mt-2 text-[10px] text-blue-650 hover:underline font-bold cursor-pointer"
            >
              Padam Jawapan
            </button>
          </div>
        )}
      </div>

      {/* Announcement & Motivation Footer */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Left: Announcements */}
        <div className={`p-6 rounded-3xl border shadow-sm ${
          darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
        }`}>
          <div className="flex items-center gap-2 mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-ping"></span>
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400">Pengumuman Terkini</h2>
          </div>
          <div className="space-y-4">
            <div className="text-xs">
              <span className="font-bold text-blue-600 dark:text-blue-400 block">Slaid Kuliah & Tugasan Ditambah</span>
              <p className="text-[11px] text-slate-500 mt-0.5">Semua 8 Slaid PDF sedia dimuat turun daripada Pusat Muat Turun (Download Centre). Sila ambil cakna.</p>
            </div>
            <div className="text-xs">
              <span className="font-bold text-emerald-500 block">Penulisan Reflektif Dibuka</span>
              <p className="text-[11px] text-slate-500 mt-0.5">Penghantaran tugasan reflektif (1000 patah perkataan) rujuk tugasan pentaksiran berterusan. Sila semak rubrik penilaian.</p>
            </div>
          </div>
        </div>

        {/* Right: Quote */}
        <div className={`p-6 rounded-3xl border shadow-sm flex flex-col justify-between hover:scale-[1.015] hover:shadow-lg hover:border-blue-500/30 transition-all duration-200 cursor-pointer ${
          darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
        }`}>
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-2">Kata-kata Motivasi Pendidikan</span>
          <blockquote className="text-xs italic font-bold text-slate-900 dark:text-slate-100 leading-relaxed">
            "Teknologi tidak akan sesekali menggantikan peranan guru yang hebat. Namun, guru yang memanfaatkan teknologi dalam membentuk pengajaran bermakna akan memimpin perubahan tamadun pendidikan."
          </blockquote>
          <cite className="text-[10px] not-italic text-blue-600 font-bold tracking-tight block mt-3">— Adaptasi Pendidikan Era Digital IPG</cite>
        </div>

      </div>

    </div>
  );
}

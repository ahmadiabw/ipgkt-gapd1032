/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { 
  Layers, 
  FileText, 
  Award, 
  Check, 
  Sparkles, 
  Copy, 
  Printer, 
  ChevronUp, 
  ChevronDown, 
  Video, 
  Play, 
  BookMarked, 
  HelpCircle 
} from 'lucide-react';
import { topicsData } from '../../data/courseData';
import { StudentProgress } from '../../types';
import { LectureSlides } from '../LectureSlides';
import { InteractiveSandbox } from '../InteractiveSandbox';
import { getVideoConfigForTopic } from '../../data/videoConfig';

interface ModulesTabProps {
  darkMode: boolean;
  selectedTopicId: number;
  setSelectedTopicId: (id: number) => void;
  moduleSubTab: 'slides' | 'notes' | 'quizzes';
  setModuleSubTab: (tab: 'slides' | 'notes' | 'quizzes') => void;
  progress: StudentProgress;
  saveProgress: (p: StudentProgress) => void;
  currentSlideIndex: number;
  setCurrentSlideIndex: (idx: number) => void;
  notebookNotes: Record<number, string>;
  saveNotebookNotes: (topicId: number, text: string) => void;
  expandedNotes: Record<number, boolean>;
  setExpandedNotes: React.Dispatch<React.SetStateAction<Record<number, boolean>>>;
  flippedCards: Record<number, boolean>;
  setFlippedCards: React.Dispatch<React.SetStateAction<Record<number, boolean>>>;
  expandedFaq: Record<number, boolean>;
  setExpandedFaq: React.Dispatch<React.SetStateAction<Record<number, boolean>>>;
  activeQuizQuestionIndex: number;
  setActiveQuizQuestionIndex: (idx: number) => void;
  quizAnswers: Record<number, number>;
  setQuizAnswers: React.Dispatch<React.SetStateAction<Record<number, number>>>;
  quizSubmitted: boolean;
  setQuizSubmitted: (val: boolean) => void;
  quizScore: number | null;
  setQuizScore: (val: number | null) => void;
  showToastNotification: (message: string, type?: 'success' | 'warning' | 'info') => void;
}

export function ModulesTab({
  darkMode,
  selectedTopicId,
  setSelectedTopicId,
  moduleSubTab,
  setModuleSubTab,
  progress,
  saveProgress,
  currentSlideIndex,
  setCurrentSlideIndex,
  notebookNotes,
  saveNotebookNotes,
  expandedNotes,
  setExpandedNotes,
  flippedCards,
  setFlippedCards,
  expandedFaq,
  setExpandedFaq,
  activeQuizQuestionIndex,
  setActiveQuizQuestionIndex,
  quizAnswers,
  setQuizAnswers,
  quizSubmitted,
  setQuizSubmitted,
  quizScore,
  setQuizScore,
  showToastNotification
}: ModulesTabProps) {
  const activeTopic = topicsData.find(t => t.id === selectedTopicId) || topicsData[0];
  const isCompleted = progress.completedTopics.includes(activeTopic.id);
  const videoConfig = getVideoConfigForTopic(activeTopic.id);

  return (
    <div className="space-y-6">
      
      {/* Topic Switcher Bar */}
      <div className="flex flex-col gap-2">
        <span className="text-[10px] font-bold tracking-widest text-blue-600 uppercase font-mono">Modul Silibus GAPD1032</span>
        <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight">Koleksi Amali & Pengisian Topik</h1>
        
        {/* Topic Pill selectors */}
        <div className="flex flex-wrap gap-2 mt-2">
          {topicsData.map((topic) => (
            <button
              key={topic.id}
              onClick={() => {
                setSelectedTopicId(topic.id);
                // Reset quiz states for the new topic
                setQuizAnswers({});
                setQuizSubmitted(false);
                setQuizScore(null);
                setActiveQuizQuestionIndex(0);
                window.scrollTo({ top: 300, behavior: 'smooth' });
              }}
              className={`px-3 py-2 text-xs font-extrabold rounded-2xl border transition-all cursor-pointer ${
                selectedTopicId === topic.id
                  ? 'bg-blue-600 text-white border-blue-600 shadow-md shadow-blue-500/20'
                  : 'bg-white dark:bg-slate-900 border-slate-205 dark:border-slate-800 text-slate-600 hover:bg-slate-105 dark:text-slate-300 dark:hover:bg-slate-800'
              }`}
            >
              Topik {topic.id}
            </button>
          ))}
        </div>
      </div>

      {/* Active Topic Content presentation container */}
      <div className="space-y-6">
        
        {/* Banner Info Top Card */}
        <div className={`p-6 rounded-3xl border ${darkMode ? 'bg-gradient-to-br from-slate-900 to-slate-950 border-slate-800' : 'bg-gradient-to-br from-blue-50/40 to-white border-slate-200'} shadow-sm relative overflow-hidden`}>
          <div className="absolute top-0 right-0 p-8 opacity-5">
            <Layers className="w-48 h-48 animate-pulse" />
          </div>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 relative z-10">
            <div className="space-y-1">
              <span className="text-[10px] bg-blue-100 dark:bg-blue-950 text-blue-600 dark:text-blue-400 px-2.5 py-1 rounded font-bold font-mono uppercase">Topik Utama {activeTopic.id}</span>
              <h2 className="text-lg sm:text-xl font-extrabold tracking-tight text-slate-950 dark:text-slate-50">{activeTopic.title}</h2>
              <p className="text-xs text-slate-500 leading-relaxed max-w-2xl font-semibold">"{activeTopic.synopsis}"</p>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => {
                  const isSubscribed = progress.completedTopics.includes(activeTopic.id);
                  let updated;
                  if (isSubscribed) {
                    updated = progress.completedTopics.filter(id => id !== activeTopic.id);
                    showToastNotification(`Topik ${activeTopic.id} diletak semula sebagai Belum Selesai.`, 'info');
                  } else {
                    updated = [...progress.completedTopics, activeTopic.id];
                    showToastNotification(`Tahniah! Topik ${activeTopic.id} ditandai Selesai Pengajian!`, 'success');
                  }
                  saveProgress({ ...progress, completedTopics: updated });
                }}
                className={`px-4 py-2 rounded-xl text-xs font-bold shadow-sm transition-all flex items-center gap-1.5 cursor-pointer ${
                  isCompleted 
                    ? 'bg-emerald-600 hover:bg-emerald-700 text-white' 
                    : 'bg-blue-600 hover:bg-blue-700 text-white'
                }`}
              >
                {isCompleted ? (
                  <>
                    <Check className="w-3.5 h-3.5" /> Selesai Diikuti
                  </>
                ) : "Tandakan Selesai Sesi"}
              </button>
            </div>
          </div>

          {/* Achievements outcomes pill */}
          <div className="border-t border-slate-100 dark:border-slate-800/60 mt-4 pt-4">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-2">Hasil Pembelajaran Kursus (CLO):</span>
            <div className="flex flex-wrap gap-2">
              {activeTopic.outcomes.map((out, idx) => (
                <span key={idx} className="inline-flex items-center gap-1 text-[10px] font-semibold text-slate-600 dark:text-slate-350 bg-slate-100 dark:bg-slate-850 px-2.5 py-1 rounded-lg border border-slate-200/50 dark:border-slate-800">
                  <Sparkles className="w-3 h-3 text-blue-500" /> {out}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* SUB-TABS SELECTOR FOR ACTIVE MODULE */}
        <div className="flex bg-slate-100 dark:bg-slate-850/50 p-1 rounded-xl max-w-max border border-slate-200 dark:border-slate-800">
          <button
            onClick={() => setModuleSubTab('slides')}
            className={`px-4 py-2 text-xs font-black rounded-lg transition-all flex items-center gap-2 cursor-pointer ${
              moduleSubTab === 'slides'
                ? 'bg-white dark:bg-slate-900 text-blue-600 dark:text-blue-400 shadow-sm'
                : 'text-slate-700 dark:text-slate-300 hover:text-blue-600'
            }`}
          >
            <Layers className="w-3.5 h-3.5" /> Slaid & Simulasi
          </button>
          <button
            onClick={() => setModuleSubTab('notes')}
            className={`px-4 py-2 text-xs font-black rounded-lg transition-all flex items-center gap-2 cursor-pointer ${
              moduleSubTab === 'notes'
                ? 'bg-white dark:bg-slate-900 text-blue-600 dark:text-blue-400 shadow-sm'
                : 'text-slate-700 dark:text-slate-300 hover:text-blue-600'
            }`}
          >
            <FileText className="w-3.5 h-3.5" /> Nota & Video Hub
          </button>
          <button
            onClick={() => setModuleSubTab('quizzes')}
            className={`px-4 py-2 text-xs font-black rounded-lg transition-all flex items-center gap-2 cursor-pointer ${
              moduleSubTab === 'quizzes'
                ? 'bg-white dark:bg-slate-900 text-blue-600 dark:text-blue-400 shadow-sm'
                : 'text-slate-700 dark:text-slate-300 hover:text-blue-600'
            }`}
          >
            <Award className="w-3.5 h-3.5" /> Makmal Pengukuhan
          </button>
        </div>

        {/* ========================================================= */}
        {/* SUB-TAB 1: LECTURE SLIDES & INTERACTIVE SIMULATORS */}
        {/* ========================================================= */}
        {moduleSubTab === 'slides' && (
          <div className="space-y-6">
            {/* Slide viewer component */}
            <LectureSlides 
              topicId={activeTopic.id}
              currentSlideIndex={currentSlideIndex}
              setCurrentSlideIndex={setCurrentSlideIndex}
              darkMode={darkMode}
            />

            {/* Interactive Topic Simulator/Sandbox component */}
            <InteractiveSandbox 
              topicId={activeTopic.id}
              darkMode={darkMode}
              showToastNotification={showToastNotification}
            />
          </div>
        )}

        {/* ========================================================= */}
        {/* SUB-TAB 2: COMPREHENSIVE LECTURE NOTES & VIDEO CENTER */}
        {/* ========================================================= */}
        {moduleSubTab === 'notes' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* Left Columns - Accordion Notes (span-2) */}
            <div className="lg:col-span-2 space-y-6">
              <div className={`p-6 rounded-3xl border ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'} space-y-4 shadow-sm`}>
                <div className="flex items-center justify-between border-b pb-4 border-slate-100 dark:border-slate-800">
                  <div className="flex items-center gap-2">
                    <FileText className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                    <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">Buku Catatan Pengajian Lengkap</h3>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => {
                        const textToCopy = activeTopic.notes.map((n, i) => `Subtopik ${i+1}: ${n.title}\n${n.content}`).join('\n\n');
                        navigator.clipboard.writeText(textToCopy);
                        showToastNotification("Nota disalin ke papan klip secara lancar!", "success");
                      }}
                      className="p-1.5 rounded-lg border hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 hover:scale-110 active:scale-95 transition-all duration-150 cursor-pointer"
                      title="Salin Semua Nota"
                    >
                      <Copy className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => window.print()}
                      className="p-1.5 rounded-lg border hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 hover:scale-110 active:scale-95 transition-all duration-150 cursor-pointer"
                      title="Cetak Kuliah"
                    >
                      <Printer className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Accordions subnotes */}
                <div className="space-y-3.5">
                  {activeTopic.notes.map((sub, sIdx) => {
                    const isOpen = expandedNotes[sIdx] || false;
                    return (
                      <div 
                        key={sIdx} 
                        className={`rounded-xl border transition-all duration-300 ${
                          isOpen
                            ? 'border-blue-100 dark:border-blue-900/50 bg-blue-50/10 hover:border-blue-200'
                            : 'border-slate-100 dark:border-slate-800 bg-transparent'
                        }`}
                      >
                        <button
                          onClick={() => setExpandedNotes(prev => {
                            const updated = { ...prev };
                            updated[sIdx] = !isOpen;
                            return updated;
                          })}
                          className="w-full flex items-center justify-between px-4 py-3.5 text-left cursor-pointer"
                        >
                          <span className="text-xs font-extrabold text-slate-800 dark:text-slate-200">
                            Subtopik {sIdx + 1}: {sub.title}
                          </span>
                          {isOpen ? <ChevronUp className="w-3.5 h-3.5 text-slate-400" /> : <ChevronDown className="w-3.5 h-3.5 text-slate-400" />}
                        </button>
                        
                        {isOpen && (
                          <div className="px-4 pb-4 pt-1 text-xs text-slate-600 dark:text-slate-350 leading-relaxed font-semibold whitespace-pre-line border-t border-slate-100/60 dark:border-slate-800/40">
                            {sub.content}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right column - Embedded Video + Note diary (span-1) */}
            <div className="space-y-6 col-span-1">
              
              {/* Video Hub Card */}
              <div className={`p-4 rounded-3xl border ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'} space-y-4 shadow-sm`}>
                <div className="flex items-center gap-1.5">
                  <Video className="w-4 h-4 text-red-500" />
                  <h3 className="text-xs font-bold text-slate-900 dark:text-slate-100">Kuliah Video & Rujukan Utama</h3>
                </div>

                <div className="aspect-video relative rounded-2xl bg-black overflow-hidden shadow">
                  {videoConfig.videoUrl ? (
                    <iframe
                      className="w-full h-full border-0"
                      src={videoConfig.videoUrl}
                      title={videoConfig.videoTitle || `Video Kuliah Topik ${activeTopic.id}`}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    ></iframe>
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center text-slate-500 text-xs">
                      Tiada Video Dirakamkan
                    </div>
                  )}
                </div>

                {/* Info Tip fail coding */}
                <div className="p-3 bg-blue-50/50 dark:bg-blue-950/20 rounded-xl border border-blue-100/50 dark:border-blue-900/30 text-[10px] text-slate-600 dark:text-slate-400 leading-normal flex items-start gap-1.5 font-medium">
                  <span className="font-mono text-[9px] bg-blue-100 dark:bg-blue-950 text-blue-600 dark:text-blue-400 px-1 py-0.5 rounded uppercase font-bold flex-shrink-0">TIPS</span>
                  <span>Kemaskini pautan video Topik {activeTopic.id} ini di fail coding: <code className="font-mono text-blue-600 dark:text-blue-400 font-bold bg-white dark:bg-slate-900/60 px-1.5 py-0.5 rounded break-all">src/data/videoConfig.ts</code></span>
                </div>

                {/* Interactive Chapter Timestamp Seekers */}
                <div className="space-y-2">
                  <span className="text-[9px] font-bold text-slate-400 block uppercase">Pintasan Masa Video (Chapters & Pautan Pantas):</span>
                  <div className="flex flex-col gap-1.5">
                    {(videoConfig.chapters || []).map((ch, cIdx) => (
                      <button
                        key={cIdx}
                        onClick={() => {
                          showToastNotification(`Menyelaraskan video ke minit ${ch.time} (Simulasi).`, 'info');
                        }}
                        className="text-left py-1.5 px-2.5 rounded-lg border text-[10px] font-bold hover:bg-slate-50 dark:hover:bg-slate-850 flex justify-between items-center cursor-pointer border-slate-100 dark:border-slate-800 text-slate-700 dark:text-slate-300"
                      >
                        <span className="flex items-center gap-1">
                          <Play className="w-3 h-3 text-blue-600" /> {ch.label}
                        </span>
                        <span className="font-mono text-blue-600 dark:text-blue-400">[{ch.time}]</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Personal Note Taking Diary */}
              <div className={`p-5 rounded-3xl border ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'} space-y-3.5 shadow-sm`}>
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-1.5">
                    <BookMarked className="w-4 h-4 text-indigo-500" />
                    <h3 className="text-xs font-bold text-slate-900 dark:text-slate-100">Buku Catatan Peribadi</h3>
                  </div>
                  {notebookNotes[activeTopic.id] && (
                    <button
                      onClick={() => {
                        saveNotebookNotes(activeTopic.id, "");
                        showToastNotification("Nota dibersihkan.", "warning");
                      }}
                      className="text-[9px] text-rose-500 font-bold hover:underline cursor-pointer"
                    >
                      Padam
                    </button>
                  )}
                </div>

                <textarea
                  value={notebookNotes[activeTopic.id] || ''}
                  onChange={e => saveNotebookNotes(activeTopic.id, e.target.value)}
                  placeholder="Tulis ulasan ringkas anda disini sambil menonton kuliah..."
                  className="w-full text-xs p-3 rounded-xl min-h-36 border focus:outline-none focus:ring-1 focus:ring-blue-500 bg-slate-50 dark:bg-slate-950 font-semibold"
                />

                <div className="flex justify-between items-center">
                  <button
                    onClick={() => {
                      const noteTxt = notebookNotes[activeTopic.id] || "";
                      if (!noteTxt.trim()) {
                        showToastNotification("Tiada kuantiti teks untuk disalin.", "warning");
                        return;
                      }
                      navigator.clipboard.writeText(noteTxt);
                      showToastNotification("Nota peribadi disalin ke papan klip secara lancar!", "success");
                    }}
                    className="py-1.5 px-3 bg-slate-205 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 text-[10px] font-black rounded-lg cursor-pointer text-slate-900 dark:text-slate-100 transition-all duration-150 hover:scale-[1.03]"
                  >
                    Copy / Salin
                  </button>
                  <button
                    onClick={() => {
                      const noteTxt = notebookNotes[activeTopic.id] || "";
                      if (!noteTxt.trim()) {
                        showToastNotification("Sila tulis sesuatu sebelum muat turun.", "warning");
                        return;
                      }
                      const url = window.URL.createObjectURL(new Blob([noteTxt], { type: "text/plain" }));
                      const a = document.createElement("a");
                      a.href = url;
                      a.download = `Nota_Siswa_Topik_${activeTopic.id}.txt`;
                      a.click();
                      showToastNotification("Fail teks anda dimuat turun!", "success");
                    }}
                    className="py-1 px-3 bg-blue-600 hover:bg-blue-700 text-[10px] font-bold text-white rounded-lg cursor-pointer"
                  >
                    Download (.txt)
                  </button>
                </div>

                <span className="text-[9px] text-slate-400 block text-center italic mt-1 font-semibold">
                  ● Tersimpan secara automatik dalam simpanan browser anda.
                </span>
              </div>

            </div>

          </div>
        )}

        {/* ========================================================= */}
        {/* SUB-TAB 3: ASSESSMENT LAB (Interactive Step-by-Step Quiz) */}
        {/* ========================================================= */}
        {moduleSubTab === 'quizzes' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* Left Columns - Step Quiz (span-2) */}
            <div className="lg:col-span-2 space-y-6">
              <div className={`p-6 rounded-3xl border ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'} shadow-sm space-y-4`}>
                <div className="flex items-center gap-1.5 border-b pb-4 border-slate-100 dark:border-slate-800">
                  <Award className="w-4 h-4 text-blue-600" />
                  <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">Ujian Diagnostik Formatif Interaktif (Quiz)</h3>
                </div>

                {quizScore === null ? (
                  <>
                    {(() => {
                      const currentQuestion = activeTopic.quiz[activeQuizQuestionIndex];
                      if (!currentQuestion) return <div className="text-center text-xs">Silibus kuiz tidak ditemui.</div>;

                      const selectedOption = quizAnswers[activeQuizQuestionIndex];
                      const stepSubmitted = quizSubmitted;

                      return (
                        <div className="space-y-4">
                          {/* Progress Info */}
                          <div className="flex justify-between items-center text-[10px] font-mono font-black text-slate-500 dark:text-slate-400">
                            <span>SOALAN {activeQuizQuestionIndex + 1} DARIPADA {activeTopic.quiz.length}</span>
                            <span className="bg-slate-200 dark:bg-slate-850 px-3 py-1 rounded-full uppercase text-slate-800 dark:text-slate-200 border border-slate-300 dark:border-slate-800">Peringkat Diagnostik</span>
                          </div>

                          {/* Header Question */}
                          <h4 className="text-sm font-black leading-relaxed text-slate-950 dark:text-slate-50">
                            {currentQuestion.question}
                          </h4>

                          {/* Choice Options list */}
                          <div className="space-y-2.5 pt-2">
                            {currentQuestion.options.map((opt, oIdx) => {
                              const isOptionSelected = selectedOption === oIdx;
                              const isOptionCorrect = currentQuestion.correctAnswerIndex === oIdx;
                              
                              let btnClass = 'border-slate-300 dark:border-slate-800 bg-white dark:bg-slate-900/60 text-slate-950 dark:text-slate-100 font-black hover:bg-slate-50 dark:hover:bg-slate-900/90 shadow-sm';
                              
                              if (stepSubmitted) {
                                if (isOptionCorrect) {
                                  btnClass = 'bg-emerald-500/15 border-emerald-500 text-emerald-950 dark:text-emerald-300 font-extrabold shadow-sm';
                                } else if (isOptionSelected) {
                                  btnClass = 'bg-rose-500/15 border-rose-500 text-rose-950 dark:text-rose-300 font-extrabold shadow-sm';
                                } else {
                                  btnClass = 'opacity-50 border-slate-205 dark:border-slate-800 bg-transparent text-slate-500 dark:text-slate-500';
                                }
                              } else if (isOptionSelected) {
                                btnClass = 'border-blue-600 dark:border-blue-500 bg-blue-500/10 dark:bg-blue-500/20 text-blue-900 dark:text-blue-300 font-extrabold ring-1 ring-blue-500';
                              }

                              return (
                                <button
                                  key={oIdx}
                                  disabled={stepSubmitted}
                                  onClick={() => setQuizAnswers(prev => ({ ...prev, [activeQuizQuestionIndex]: oIdx }))}
                                  className={`w-full text-left p-3.5 text-xs font-bold rounded-xl border transition-all flex items-start gap-2.5 ${btnClass} ${!stepSubmitted && 'hover:scale-[1.01] active:scale-[0.99] cursor-pointer duration-150'}`}
                                >
                                  <span className={`font-mono w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 text-[10px] font-black ${
                                    isOptionSelected 
                                      ? 'bg-blue-605 text-white' 
                                      : 'bg-slate-200 dark:bg-slate-800 text-slate-950 dark:text-slate-100'
                                  }`}>
                                    {String.fromCharCode(65 + oIdx)}
                                  </span>
                                  <span className="flex-1 leading-normal">{opt}</span>
                                </button>
                              );
                            })}
                          </div>

                          {/* Explanations Area if submitted */}
                          {stepSubmitted && (
                            <div className="p-4 rounded-xl bg-slate-100 dark:bg-slate-955 border border-slate-300 dark:border-slate-800 space-y-2 animate-fadeIn shadow-inner">
                              <span className="text-[9px] font-black text-slate-500 dark:text-slate-400 uppercase tracking-widest block font-mono">Penerangan Penyelesaian:</span>
                              <p className="text-xs leading-relaxed text-slate-955 dark:text-slate-50 font-black whitespace-pre-line">
                                {selectedOption === currentQuestion.correctAnswerIndex 
                                  ? "✓ Tepat Sekali! " 
                                  : "✗ Kurang Tepat. "}
                                {currentQuestion.explanation}
                              </p>
                            </div>
                          )}

                          {/* Submit or Navigation CTA */}
                          <div className="flex gap-2 justify-end pt-4 border-t border-slate-100 dark:border-slate-800">
                            {!stepSubmitted ? (
                              <button
                                onClick={() => {
                                  if (selectedOption === undefined) {
                                    showToastNotification("Sila pilih satu jawapan dahulu.", "warning");
                                    return;
                                  }
                                  setQuizSubmitted(true);
                                }}
                                className="px-4 py-2 text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 rounded-xl cursor-pointer"
                              >
                                Semak Jawapan
                              </button>
                            ) : (
                              <button
                                onClick={() => {
                                  const isLast = activeQuizQuestionIndex === (activeTopic.quiz.length - 1);
                                  if (isLast) {
                                    // Calculate overall score
                                    let scoreCount = 0;
                                    activeTopic.quiz.forEach((q, idx) => {
                                      if (quizAnswers[idx] === q.correctAnswerIndex) {
                                        scoreCount += 1;
                                      }
                                    });
                                    const finalScore = Math.round((scoreCount / activeTopic.quiz.length) * 100);
                                    setQuizScore(finalScore);

                                    // Track quiz in progress
                                    const updatedQuizzes = { ...progress.completedQuizzes, [activeTopic.id]: finalScore };
                                    saveProgress({ ...progress, completedQuizzes: updatedQuizzes });
                                  } else {
                                    setActiveQuizQuestionIndex(activeQuizQuestionIndex + 1);
                                    setQuizSubmitted(false);
                                  }
                                }}
                                className="px-4 py-2 text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 rounded-xl flex items-center gap-1.5 cursor-pointer"
                              >
                                {activeQuizQuestionIndex === (activeTopic.quiz.length - 1) ? "Lihat Keputusan" : "Soalan Seterusnya"}
                              </button>
                            )}
                          </div>
                        </div>
                      );
                    })()}
                  </>
                ) : (
                  <div className="text-center p-6 space-y-4">
                    <div className="w-20 h-20 rounded-full border-4 border-blue-500 text-blue-600 flex items-center justify-center font-black text-2xl mx-auto shadow-sm">
                      {quizScore}%
                    </div>
                    <div className="space-y-1">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Peringkat Kecekapan Anda</h4>
                      <h3 className="text-sm font-extrabold text-slate-900 dark:text-slate-100">
                        {quizScore === 100 && "🏆 Pakar Asas Pembelajaran Digital (Sempurna!!)"}
                        {quizScore >= 50 && quizScore < 100 && "✨ Peneroka Digital Mekar (Cemerlang!)"}
                        {quizScore < 50 && "🌱 Pelajar Tunas Harapan (Teruskan Usaha!)"}
                      </h3>
                      <p className="text-[11px] text-slate-500 leading-relaxed max-w-sm mx-auto font-medium">
                        Anda menduduki pemeriksaan formatif mini bagi mengukuhkan kefasihan konsep silibus GAPD1032.
                      </p>
                    </div>

                    <div className="flex gap-2 justify-center pt-2">
                      <button
                        onClick={() => {
                          setQuizAnswers({});
                          setQuizSubmitted(false);
                          setQuizScore(null);
                          setActiveQuizQuestionIndex(0);
                        }}
                        className="px-4 py-2 border hover:bg-slate-55 rounded-xl text-xs font-bold cursor-pointer text-slate-700 dark:text-slate-300"
                      >
                        Ambil Semula
                      </button>
                      <button
                        onClick={() => {
                          showToastNotification("Memulakan cetakan siber Lencana Perkembangan!", "success");
                          window.print();
                        }}
                        className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold cursor-pointer"
                      >
                        Cetak Kelayakan Mini
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Right column - Flashcards & FAQs (span-1) */}
            <div className="space-y-6 col-span-1">
              
              {/* Flashcards Widget */}
              <div className={`p-5 rounded-3xl border ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-205'} shadow-sm space-y-4`}>
                <div className="flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-purple-500" />
                  <h3 className="text-xs font-bold text-slate-900 dark:text-slate-100">Kad Imbasan Istilah (Flashcards)</h3>
                </div>

                <div className="space-y-3.5">
                  {activeTopic.flashcards.slice(0, 3).map((card, cIndex) => {
                    const isFlipped = flippedCards[cIndex] || false;
                    return (
                      <div 
                        key={cIndex}
                        onClick={() => setFlippedCards(prev => {
                          const updated = { ...prev };
                          updated[cIndex] = !isFlipped;
                          return updated;
                        })}
                        className={`rounded-2xl p-4 border text-center cursor-pointer min-h-24 flex flex-col justify-center transition-all duration-300 ${
                          isFlipped 
                            ? 'bg-purple-500/10 border-purple-450/60 text-purple-700 dark:text-purple-300 font-bold' 
                            : 'bg-slate-50/50 dark:bg-slate-950/40 border-slate-200 text-slate-950 dark:text-slate-100 font-black'
                        }`}
                      >
                        {!isFlipped ? (
                          <div className="space-y-1">
                            <span className="text-[9px] font-bold text-slate-400 block uppercase tracking-widest font-mono">Side A — Klik untuk Flip</span>
                            <h4 className="text-xs leading-snug">{card.front}</h4>
                          </div>
                        ) : (
                          <div className="space-y-1">
                            <span className="text-[9px] font-bold text-purple-500 block uppercase tracking-widest font-mono">Side B — Kupasan Minda</span>
                            <p className="text-[11px] font-semibold leading-relaxed whitespace-pre-line">{card.back}</p>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* FAQs Widget */}
              <div className={`p-5 rounded-3xl border ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'} shadow-sm space-y-4`}>
                <div className="flex items-center gap-1.5">
                  <HelpCircle className="w-4 h-4 text-blue-500" />
                  <h3 className="text-xs font-bold text-slate-900 dark:text-slate-100">Soalan Lazim Forum (FAQs)</h3>
                </div>

                <div className="divide-y divide-slate-100 dark:divide-slate-800/60 max-h-56 overflow-y-auto pr-1">
                  {activeTopic.faqs.map((faq, fIdx) => {
                    const isOpen = expandedFaq[fIdx] || false;
                    return (
                      <div key={fIdx} className="py-2.5 font-sans">
                        <button
                          onClick={() => setExpandedFaq(prev => {
                            const updated = { ...prev };
                            updated[fIdx] = !isOpen;
                            return updated;
                          })}
                          className="w-full text-left text-xs font-black text-slate-800 dark:text-slate-200 flex justify-between items-center py-1 cursor-pointer hover:text-blue-600"
                        >
                          <span>{faq.question}</span>
                          {isOpen ? <ChevronUp className="w-3.5 h-3.5 text-blue-600" /> : <ChevronDown className="w-3.5 h-3.5 text-slate-400" />}
                        </button>
                        {isOpen && (
                          <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed font-semibold pb-1.5 pt-1">
                            {faq.answer}
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

            </div>

          </div>
        )}

      </div>

    </div>
  );
}

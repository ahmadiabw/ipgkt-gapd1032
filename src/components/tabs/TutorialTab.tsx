/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Download, HelpCircle, Users } from 'lucide-react';
import { motion } from 'motion/react';
import { topicsData } from '../../data/courseData';
import { StudentProgress } from '../../types';

interface TutorialTabProps {
  darkMode: boolean;
  tutorialTopicId: number;
  setTutorialTopicId: (id: number) => void;
  progress: StudentProgress;
  handleToggleTutorialCompletion: (id: number) => void;
  showAnswerGuide: Record<number, boolean>;
  setShowAnswerGuide: React.Dispatch<React.SetStateAction<Record<number, boolean>>>;
  showToastNotification: (message: string, type?: 'success' | 'warning' | 'info') => void;
}

export function TutorialTab({
  darkMode,
  tutorialTopicId,
  setTutorialTopicId,
  progress,
  handleToggleTutorialCompletion,
  showAnswerGuide,
  setShowAnswerGuide,
  showToastNotification
}: TutorialTabProps) {
  const activeTopic = topicsData.find(t => t.id === tutorialTopicId) || topicsData[0];
  const hasGuide = !!showAnswerGuide[activeTopic.id];

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex flex-col gap-1.5">
        <span className="text-[10px] font-bold tracking-widest text-blue-600 uppercase font-mono">Bekerja Melalui Kes</span>
        <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight">Kajian Kes & Perbincangan Tutorial</h1>
        <p className="text-xs text-slate-500">Uji kebolehan praktikal anda melalui penyelesaian tugasan kajian kes, kolaboratif dan perbincangan fizikal.</p>
        
        {/* Switer Topics */}
        <div className="flex flex-wrap gap-2 mt-2">
          {topicsData.map((topic) => (
            <button
              key={topic.id}
              onClick={() => {
                setTutorialTopicId(topic.id);
                // Reset active answer views by returning a clean state mutation
                setShowAnswerGuide(prev => ({ ...prev, [topic.id]: false }));
                window.scrollTo({ top: 150, behavior: 'smooth' });
              }}
              className={`px-3 py-1.5 text-xs font-extrabold rounded-2xl border transition-all cursor-pointer ${
                tutorialTopicId === topic.id
                  ? 'bg-blue-600 text-white border-blue-600 shadow-md shadow-blue-500/20'
                  : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-600 hover:bg-slate-105 dark:text-slate-300 dark:hover:bg-slate-800'
              }`}
            >
              Topik {topic.id}
            </button>
          ))}
        </div>
      </div>

      {/* Active Tutorial Content sheet */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left layout: details case study, collaborate and problems */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Main Worksheet card */}
          <div className={`p-6 rounded-3xl border shadow-sm text-left ${
            darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
          }`}>
            <span className="text-[10px] font-bold text-indigo-505 dark:text-indigo-400 uppercase tracking-widest font-mono">Tugas Kerja Bertulis</span>
            <h2 className="text-base sm:text-lg font-extrabold tracking-tight mt-1">{activeTopic.tutorial.worksheetTitle}</h2>
            <p className="text-xs text-slate-500 leading-relaxed mt-2 font-medium">{activeTopic.tutorial.instructions}</p>
            
            <div className="flex gap-2.5 mt-5">
              <button
                onClick={() => showToastNotification("Menyediakan fail Muat Turun PDF bagi Lembaran Kerja Tutorial...", "info")}
                className="px-3.5 py-2 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-xl text-xs font-bold text-slate-700 dark:text-slate-255 flex items-center gap-1.5 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download PDF</span>
              </button>
              
              <button
                onClick={() => setShowAnswerGuide(prev => ({ ...prev, [activeTopic.id]: !hasGuide }))}
                className="px-3.5 py-2 bg-blue-50 dark:bg-blue-950/40 text-blue-650 dark:text-blue-400 rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer"
              >
                <HelpCircle className="w-3.5 h-3.5" />
                <span>{hasGuide ? 'Sembunyikan Kunci' : 'View Answer Guide'}</span>
              </button>
            </div>
          </div>

          {/* Case Study Details */}
          <div className={`p-6 rounded-3xl border shadow-sm text-left ${
            darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
          }`}>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3 font-mono">Kajian Kes Pendidikan (School Case Analysis)</h3>
            <blockquote className="bg-slate-50 dark:bg-slate-950 p-4 border-l-4 border-blue-605 rounded-2xl text-xs text-slate-700 dark:text-slate-300 leading-relaxed font-sans mb-3">
              {activeTopic.tutorial.caseStudy}
            </blockquote>
          </div>

          {/* Collaborative Section */}
          <div className={`p-6 rounded-3xl border shadow-sm text-left ${
            darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
          }`}>
            <div className="flex items-center gap-2 mb-3">
              <Users className="w-4 h-4 text-emerald-555" />
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 font-mono">Misi Kolaboratif & Bina Slaid</h3>
            </div>
            <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed font-medium">
              {activeTopic.tutorial.collaborativeTask}
            </p>
          </div>

          {/* Answer Guide Display if toggled */}
          {hasGuide && (
            <motion.div 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-6 rounded-3xl border border-blue-200 bg-blue-50/20 text-xs text-blue-950 dark:border-blue-900/50 dark:bg-blue-950/20 dark:text-blue-200 text-left"
            >
              <span className="font-extrabold uppercase text-[10px] tracking-widest text-blue-600">Panduan Cadangan Jawapan (Skema Pendidikan):</span>
              <p className="mt-2 leading-relaxed font-medium">{activeTopic.tutorial.answerGuide}</p>
            </motion.div>
          )}

        </div>

        {/* Right: Submission progress card */}
        <div className="space-y-6 text-left">
          
          <div className={`p-6 rounded-3xl border text-xs ${
            darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
          }`}>
            <h3 className="text-sm font-extrabold tracking-tight mb-2">Penyerahan Tugasan</h3>
            <p className="text-[10px] text-slate-500 leading-relaxed mb-4">Sila tampal pautan penganjuran pelan / slaid kolaboratif Canva/Drive kumpulan anda di bawah untuk rekod pengajian pensyarah:</p>
            
            <input
              type="text"
              placeholder="Tampal pautan hantar: cth. https://docs.google.com/..."
              className={`w-full p-2 rounded-lg border text-xs font-medium focus:outline-none focus:ring-1 focus:ring-blue-500 ${
                darkMode ? 'bg-slate-950 border-slate-800 text-slate-100' : 'bg-white border-slate-200'
              }`}
            />

            <button
              onClick={() => handleToggleTutorialCompletion(activeTopic.id)}
              className={`w-full py-2.5 rounded-xl font-bold text-xs mt-4 cursor-pointer text-center transition-all ${
                progress.completedTutorials[activeTopic.id]
                  ? 'bg-emerald-500 text-white'
                  : 'bg-blue-600 hover:bg-blue-700 text-white'
              }`}
            >
              {progress.completedTutorials[activeTopic.id] ? "Hantaran Berjaya Ditandakan" : "Submit Tutorial"}
            </button>
          </div>

        </div>

      </div>

    </div>
  );
}

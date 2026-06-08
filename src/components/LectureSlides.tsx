/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { 
  Sparkles, 
  Layers, 
  Globe, 
  RotateCw, 
  TrendingUp, 
  Sliders, 
  Lightbulb, 
  Users, 
  Shield, 
  PenTool, 
  Cpu, 
  Video, 
  BookMarked, 
  Award, 
  Smile, 
  MessageSquare, 
  Compass, 
  CheckCircle, 
  ChevronRight, 
  RefreshCw, 
  Zap, 
  FileText, 
  Heart, 
  Laptop, 
  Smartphone, 
  Anchor, 
  Lock, 
  HelpCircle, 
  AlertCircle, 
  Check, 
  Eye,
  ChevronLeft,
  Gamepad2
} from 'lucide-react';
import { topicsSlidesData, SlideContent } from '../data/slidesData';

interface LectureSlidesProps {
  topicId: number;
  currentSlideIndex: number;
  setCurrentSlideIndex: (idx: number) => void;
  darkMode: boolean;
}

export function LectureSlides({ topicId, currentSlideIndex, setCurrentSlideIndex, darkMode }: LectureSlidesProps) {
  const slides = topicsSlidesData[topicId] || [];
  const currentSlide = slides[currentSlideIndex] || slides[0];

  if (!currentSlide) {
    return (
      <div className="p-6 text-center text-slate-500">
        Tiada slaid kuliah direkodkan untuk topik ini.
      </div>
    );
  }

  const renderLucideIcon = (iconName: string) => {
    switch (iconName) {
      case 'Sparkles': return <Sparkles className="w-5 h-5 text-blue-500" />;
      case 'Cloud': return <Layers className="w-5 h-5 text-amber-500" />;
      case 'Globe': return <Globe className="w-5 h-5 text-emerald-500" />;
      case 'RotateCw': return <RotateCw className="w-5 h-5 text-purple-500" />;
      case 'TrendingUp': return <TrendingUp className="w-5 h-5 text-green-500" />;
      case 'Sliders': return <Sliders className="w-5 h-5 text-blue-500" />;
      case 'Lightbulb': return <Lightbulb className="w-5 h-5 text-yellow-500" />;
      case 'UserPlus': return <Users className="w-5 h-5 text-pink-500" />;
      case 'Shield': return <Shield className="w-5 h-5 text-red-500" />;
      case 'PenTool': return <PenTool className="w-5 h-5 text-indigo-500" />;
      case 'Terminal': return <Cpu className="w-5 h-5 text-teal-500" />;
      case 'Video': return <Video className="w-5 h-5 text-cyan-500" />;
      case 'Users': return <Users className="w-5 h-5 text-indigo-500" />;
      case 'Bookmark': return <BookMarked className="w-5 h-5 text-purple-500" />;
      case 'Award': return <Award className="w-5 h-5 text-orange-500" />;
      case 'Palette': return <Sliders className="w-5 h-5 text-pink-500" />;
      case 'Smile': return <Smile className="w-5 h-5 text-amber-500" />;
      case 'MessageCircle': return <MessageSquare className="w-5 h-5 text-emerald-500" />;
      case 'Compass': return <Compass className="w-5 h-5 text-pink-500" />;
      case 'Target': return <CheckCircle className="w-5 h-5 text-red-500" />;
      case 'ChevronsUp': return <TrendingUp className="w-5 h-5 text-teal-500" />;
      case 'Maximize': return <ChevronRight className="w-5 h-5 text-blue-500" />;
      case 'RefreshCw': return <RefreshCw className="w-5 h-5 text-indigo-500" />;
      case 'Briefcase': return <Users className="w-5 h-5 text-orange-500" />;
      case 'Zap': return <Zap className="w-5 h-5 text-yellow-500" />;
      case 'Activity': return <TrendingUp className="w-5 h-5 text-emerald-500" />;
      case 'Layers': return <Layers className="w-5 h-5 text-purple-500" />;
      case 'Clipboard': return <FileText className="w-5 h-5 text-blue-500" />;
      case 'Heart': return <Heart className="w-5 h-5 text-rose-500" />;
      case 'Laptop': return <Laptop className="w-5 h-5 text-blue-500" />;
      case 'Smartphone': return <Smartphone className="w-5 h-5 text-green-500" />;
      case 'Anchor': return <Anchor className="w-5 h-5 text-teal-500" />;
      case 'BookOpen': return <BookMarked className="w-5 h-5 text-blue-500" />;
      case 'Gamepad2': return <Gamepad2 className="w-5 h-5 text-indigo-500" />;
      case 'Eye': return <Eye className="w-5 h-5 text-cyan-500" />;
      case 'Cpu': return <Cpu className="w-5 h-5 text-teal-500" />;
      case 'LineChart': return <TrendingUp className="w-5 h-5 text-blue-500" />;
      case 'Trello': return <Layers className="w-5 h-5 text-blue-500" />;
      case 'Shuffle': return <RefreshCw className="w-5 h-5 text-purple-500" />;
      case 'Scissors': return <Layers className="w-5 h-5 text-pink-500" />;
      case 'File': return <FileText className="w-5 h-5 text-yellow-500" />;
      case 'User': return <Users className="w-5 h-5 text-green-500" />;
      case 'Key': return <Lock className="w-5 h-5 text-red-500" />;
      case 'Lock': return <Lock className="w-5 h-5 text-red-500" />;
      case 'LifeBuoy': return <HelpCircle className="w-5 h-5 text-indigo-500" />;
      case 'ShieldAlert': return <AlertCircle className="w-5 h-5 text-red-500" />;
      case 'AlertOctagon': return <AlertCircle className="w-5 h-5 text-orange-500" />;
      case 'Copyright': return <FileText className="w-5 h-5 text-blue-500" />;
      case 'ShieldCheck': return <Check className="w-5 h-5 text-green-500" />;
      default: return <Sparkles className="w-5 h-5 text-blue-500" />;
    }
  };

  return (
    <div className={`rounded-3xl border ${darkMode ? 'bg-slate-950 border-slate-800/80 shadow-emerald-950/10' : 'bg-slate-50 border-blue-200 shadow-blue-100/40'} shadow-2xl overflow-hidden transition-all duration-300`}>
      {/* Top Slide Navigation Breadcrumb bar */}
      <div className={`flex items-center justify-between px-6 py-4 border-b ${darkMode ? 'border-slate-800 bg-slate-900/80' : 'border-blue-100 bg-white'} transition-colors`}>
        <div className="flex items-center gap-2">
          <BookMarked className="w-5 h-5 text-blue-600 dark:text-blue-400" />
          <span className="text-xs font-black tracking-wide text-slate-900 dark:text-slate-100 uppercase font-sans">Slaid Pilihan Minggu Ini</span>
        </div>
        <div className="flex gap-2">
          {slides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSlideIndex(idx)}
              className={`w-8 h-2.5 rounded-full transition-all duration-300 hover:scale-110 cursor-pointer ${
                idx === currentSlideIndex 
                  ? 'bg-blue-600 dark:bg-blue-500 w-12 shadow-sm' 
                  : darkMode ? 'bg-slate-800 hover:bg-slate-700' : 'bg-slate-300 hover:bg-slate-400'
              }`}
              title={`Slaid ${idx + 1}`}
            />
          ))}
        </div>
      </div>

      <div className="p-6 sm:p-8 space-y-6">
        {/* Badge & Title */}
        <div className="space-y-2">
          <span className="inline-flex items-center gap-1 text-[10px] font-black tracking-widest text-blue-700 dark:text-blue-300 font-mono uppercase bg-blue-100 dark:bg-blue-950/60 px-3 py-1 rounded-full border border-blue-200 dark:border-blue-900">
            <Sparkles className="w-3 h-3" /> {currentSlide.badge}
          </span>
          <h2 className="text-2xl font-black tracking-tight text-slate-950 dark:text-slate-50">{currentSlide.title}</h2>
          <p className="text-xs text-slate-900 dark:text-slate-100 font-black">{currentSlide.subtitle}</p>
        </div>

        {/* Visual Canvas Block */}
        <div className={`rounded-2xl border p-5 sm:p-6 shadow-md transition-all duration-300 ${
          darkMode 
            ? 'bg-gradient-to-br from-slate-900 to-slate-950 border-slate-800' 
            : 'bg-gradient-to-br from-blue-50/60 via-white to-blue-50/20 border-blue-200/60 shadow-indigo-50/50'
        }`}>
          {currentSlide.visualType === 'grid' && currentSlide.visualData.items && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {currentSlide.visualData.items.map((item, index) => (
                <div 
                  key={index} 
                  className={`p-5 rounded-xl border transition-all duration-300 hover:scale-[1.03] hover:shadow-xl cursor-pointer ${
                    item.highlight 
                      ? 'bg-blue-500/10 dark:bg-blue-950/40 border-blue-400 dark:border-blue-800 shadow-md' 
                      : darkMode 
                        ? 'bg-slate-900 hover:bg-slate-850 border-slate-800' 
                        : 'bg-white hover:bg-slate-50 border-slate-200 shadow-sm'
                  }`}
                >
                  <div className={`p-2.5 w-max rounded-lg mb-3 ${darkMode ? 'bg-slate-850' : 'bg-slate-100'}`}>
                    {renderLucideIcon(item.icon)}
                  </div>
                  <h4 className="text-xs font-extrabold text-slate-950 dark:text-slate-100 mb-1.5">{item.title}</h4>
                  <p className="text-[11px] leading-relaxed text-slate-900 dark:text-slate-100 font-extrabold">{item.desc}</p>
                </div>
              ))}
            </div>
          )}

          {currentSlide.visualType === 'diagram' && currentSlide.visualData.items && (
            <div className="space-y-4 max-w-xl mx-auto">
              <span className="text-[10px] font-black uppercase tracking-wider text-slate-500 dark:text-slate-400 block text-center mb-1">
                {currentSlide.visualData.title || "Rajah Aliran Kebolehan"}
              </span>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 relative">
                {currentSlide.visualData.items.map((item, index) => (
                  <React.Fragment key={index}>
                    <div className={`flex-1 p-4 rounded-xl border text-center relative shadow-md transition-all duration-200 hover:scale-[1.05] hover:shadow-xl cursor-pointer z-10 ${
                      darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
                    }`}>
                      <div className={`mx-auto p-2 w-max rounded-full mb-2.5 ${darkMode ? 'bg-slate-850' : 'bg-slate-100'}`}>
                        {renderLucideIcon(item.icon)}
                      </div>
                      <h4 className="text-xs font-black text-slate-950 dark:text-slate-200 mb-1">{item.title}</h4>
                      <p className="text-[10px] leading-snug text-slate-900 dark:text-slate-100 font-extrabold">{item.desc}</p>
                    </div>
                    {index < (currentSlide.visualData.items.length - 1) && (
                      <div className="hidden sm:block text-slate-800 dark:text-slate-200 font-black text-xl">➔</div>
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>
          )}

          {currentSlide.visualType === 'compare' && currentSlide.visualData.headers && currentSlide.visualData.rows && (
            <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800 shadow-inner">
              <table className="w-full text-left text-[11px] divide-y divide-slate-200 dark:divide-slate-800">
                <thead>
                  <tr className={darkMode ? 'bg-slate-900' : 'bg-slate-100'}>
                    {currentSlide.visualData.headers.map((h, index) => (
                      <th key={index} className="px-5 py-3 font-black text-slate-950 dark:text-slate-50 rounded-lg">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className={`divide-y divide-slate-200 dark:divide-slate-800 ${darkMode ? 'bg-slate-950/70' : 'bg-white/70'}`}>
                  {currentSlide.visualData.rows.map((row, rIdx) => (
                    <tr key={rIdx} className={darkMode ? 'hover:bg-slate-800/40' : 'hover:bg-slate-100'}>
                      {row.map((cell, cIdx) => (
                        <td key={cIdx} className="px-5 py-3.5 leading-relaxed text-slate-950 dark:text-slate-100 font-extrabold">
                          {cIdx === 0 ? <strong className="text-blue-700 dark:text-blue-400 font-black">{cell}</strong> : cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {currentSlide.visualType === 'takeaway' && currentSlide.visualData.points && (
            <div className="flex flex-col md:flex-row md:items-stretch gap-5">
              <div className="flex-1 space-y-3">
                {currentSlide.visualData.points.map((p, index) => (
                  <div key={index} className="flex gap-2.5 items-start">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-emerald-500/20 text-emerald-700 dark:text-emerald-400 flex items-center justify-center font-black text-xs border border-emerald-500/30">
                      ✓
                    </span>
                    <p className="text-xs text-slate-950 dark:text-slate-50 leading-relaxed font-black">{p}</p>
                  </div>
                ))}
              </div>
              <div className="md:w-1/3 bg-blue-500/10 dark:bg-blue-950/25 border border-blue-300 dark:border-blue-900 rounded-xl p-4 flex flex-col justify-center">
                <span className="text-[9px] font-black font-auto tracking-widest text-blue-700 dark:text-blue-300 uppercase mb-1.5 block">Aspirasi Nasional</span>
                <p className="text-[11px] leading-relaxed text-slate-950 dark:text-slate-100 font-extrabold">Silibus IPG diselaraskan untuk melahirkan pendidik berpaksikan falsafah kemanusiaan di era global.</p>
              </div>
            </div>
          )}
        </div>

        {/* Narrative & Explanation */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
          <div className="md:col-span-2 space-y-2">
            <h3 className="text-xs font-black uppercase tracking-wider text-slate-700 dark:text-slate-300">Penerangan Kuliah</h3>
            <p className="text-xs leading-relaxed text-slate-950 dark:text-slate-50 font-black">{currentSlide.explanation}</p>
          </div>
          <div className={`p-5 rounded-2xl border flex items-start gap-3 transition-transform hover:scale-[1.02] ${
            darkMode 
              ? 'bg-amber-950/20 border-amber-900/60' 
              : 'bg-amber-50 border-amber-300 shadow-sm shadow-amber-100'
          }`}>
            <div className={`p-1.5 rounded-md mt-0.5 ${darkMode ? 'bg-amber-900/50 text-amber-300' : 'bg-amber-200 text-amber-900'}`}>
              <Lightbulb className="w-4 h-4 font-black" />
            </div>
            <div className="space-y-1">
              <h4 className="text-[10px] font-black uppercase tracking-wider text-amber-900 dark:text-amber-400">Intisari Minda</h4>
              <p className="text-[11px] leading-relaxed text-amber-950 dark:text-amber-200 font-extrabold">{currentSlide.takeaway}</p>
            </div>
          </div>
        </div>

        {/* Navigation Buttons Row */}
        <div className={`flex items-center justify-between border-t pt-5 ${darkMode ? 'border-slate-800' : 'border-blue-200'}`}>
          <button
            onClick={() => setCurrentSlideIndex(currentSlideIndex - 1)}
            disabled={currentSlideIndex === 0}
            className={`px-4 py-2.5 text-xs rounded-xl font-bold flex items-center gap-1.5 transition-all duration-300 cursor-pointer ${
              currentSlideIndex === 0 
                ? 'text-slate-400 dark:text-slate-600 cursor-not-allowed opacity-50' 
                : 'text-slate-800 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-900 hover:scale-105'
            }`}
          >
            <ChevronLeft className="w-4 h-4" /> Sebelumnya
          </button>
          
          <span className="text-[11px] font-mono font-black text-slate-900 dark:text-slate-100">
            Slaid {currentSlideIndex + 1} / {slides.length}
          </span>

          <button
            onClick={() => {
              if (currentSlideIndex < slides.length - 1) {
                setCurrentSlideIndex(currentSlideIndex + 1);
              }
            }}
            disabled={currentSlideIndex === slides.length - 1}
            className={`px-4 py-2.5 text-xs rounded-xl font-bold flex items-center gap-1.5 transition-all duration-300 cursor-pointer ${
              currentSlideIndex === slides.length - 1 
                ? 'text-slate-400 dark:text-slate-600 cursor-not-allowed opacity-50' 
                : 'text-white bg-blue-600 hover:bg-blue-705 dark:bg-blue-600 dark:hover:bg-blue-500 shadow-md shadow-blue-200 dark:shadow-none hover:scale-105 active:scale-95'
            }`}
          >
            Seterusnya <ChevronRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </div>
  );
}

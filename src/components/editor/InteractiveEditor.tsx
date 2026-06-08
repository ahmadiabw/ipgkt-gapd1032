/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Save, 
  Settings, 
  BookOpen, 
  Award, 
  FileText, 
  ListChecks, 
  Download, 
  Info, 
  Plus, 
  Trash2, 
  RefreshCw, 
  Sliders, 
  HelpCircle, 
  Play,
  RotateCcw,
  Check
} from 'lucide-react';

interface InteractiveEditorProps {
  darkMode: boolean;
  courseInfoState: any;
  setCourseInfoState: (info: any) => void;
  topicsDataState: any[];
  setTopicsDataState: (topics: any[]) => void;
  downloadResourcesState: any[];
  setDownloadResourcesState: (resources: any[]) => void;
  academicReferencesState: any;
  setAcademicReferencesState: (refs: any) => void;
  topicsSlidesDataState: any;
  setTopicsSlidesDataState: (slides: any) => void;
  showToastNotification: (message: string, type?: 'success' | 'warning' | 'info') => void;
}

export function InteractiveEditor({
  darkMode,
  courseInfoState,
  setCourseInfoState,
  topicsDataState,
  setTopicsDataState,
  downloadResourcesState,
  setDownloadResourcesState,
  academicReferencesState,
  setAcademicReferencesState,
  topicsSlidesDataState,
  setTopicsSlidesDataState,
  showToastNotification
}: InteractiveEditorProps) {
  // --- ADMIN AUTHENTICATION STATE ---
  const [isAdmin, setIsAdmin] = useState<boolean>(() => {
    return localStorage.getItem('gapd1032_cms_admin_auth') === 'true';
  });
  const [authPinInput, setAuthPinInput] = useState<string>('');
  const [authError, setAuthError] = useState<string>('');

  const handleAdminVerify = (e: React.FormEvent) => {
    e.preventDefault();
    if (authPinInput === 'admin1032') {
      setIsAdmin(true);
      localStorage.setItem('gapd1032_cms_admin_auth', 'true');
      showToastNotification("Log masuk admin berjaya! Membuka gerbang CMS siber...", "success");
      setAuthError('');
    } else {
      setAuthError("Kunci laluan salah siber! Akses ditolak. Sila hubungi pembina sistem bagi mendapatkan kebenaran.");
      showToastNotification("Gagal log masuk pentadbir.", "warning");
    }
  };

  const handleAdminLogout = () => {
    if (confirm("Adakah anda pasti mahu log keluar daripada portal Pentadbir CMS?")) {
      setIsAdmin(false);
      localStorage.removeItem('gapd1032_cms_admin_auth');
      showToastNotification("Log keluar dari portal admin berjaya.", "info");
    }
  };

  // Active editing category / tab
  const [editorTab, setEditorTab] = useState<'info' | 'topics' | 'nf2ftutorial' | 'downloads'>('info');
  
  // Selected topic id for topic editor tab
  const [selectedTopicId, setSelectedTopicId] = useState<number>(1);
  
  // Busy status
  const [isSaving, setIsSaving] = useState<boolean>(false);

  // Deep clone helper
  const clone = (obj: any) => JSON.parse(JSON.stringify(obj));

  // --- LOCAL EDITING STATES ---
  const [localCourseInfo, setLocalCourseInfo] = useState<any>(clone(courseInfoState));
  const [localTopicsData, setLocalTopicsData] = useState<any[]>(clone(topicsDataState));
  const [localDownloadResources, setLocalDownloadResources] = useState<any[]>(clone(downloadResourcesState));
  const [localAcademicReferences, setLocalAcademicReferences] = useState<any>(clone(academicReferencesState));
  const [localTopicsSlidesData, setLocalTopicsSlidesData] = useState<any>(clone(topicsSlidesDataState));

  // Sync state if external changes occur (or on reset)
  const handleResetToBackup = () => {
    if (confirm("Adakah anda pasti mahu mengembalikan draf editor ke nilai asal? Semua pengeditan belum disimpan akan hilang.")) {
      setLocalCourseInfo(clone(courseInfoState));
      setLocalTopicsData(clone(topicsDataState));
      setLocalDownloadResources(clone(downloadResourcesState));
      setLocalAcademicReferences(clone(academicReferencesState));
      setLocalTopicsSlidesData(clone(topicsSlidesDataState));
      showToastNotification("Draf editor dikembalikan mengikut kod asal.", "info");
    }
  };

  // --- PERSISTENCE LOGIC (SERVER SYNC) ---
  const handleSaveToFilesystem = async (dataType: 'courseData' | 'slidesData') => {
    setIsSaving(true);
    showToastNotification("Memproses penyimpanan ke fail coding siber...", "info");

    let payload: any = {};
    if (dataType === 'courseData') {
      payload = {
        courseInfo: localCourseInfo,
        topicsData: localTopicsData,
        downloadResources: localDownloadResources,
        academicReferences: localAcademicReferences
      };
    } else if (dataType === 'slidesData') {
      payload = {
        topicsSlidesData: localTopicsSlidesData
      };
    }

    try {
      const response = await fetch('/api/save-data', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          type: dataType,
          content: payload
        }),
      });

      const result = await response.json();

      if (response.ok && result.success) {
        // Sync parent states to update the UI instantly
        if (dataType === 'courseData') {
          setCourseInfoState(clone(localCourseInfo));
          setTopicsDataState(clone(localTopicsData));
          setDownloadResourcesState(clone(localDownloadResources));
          setAcademicReferencesState(clone(localAcademicReferences));
          // Persist to local storage to resist refreshes
          localStorage.setItem('gapd1032_course_info', JSON.stringify(localCourseInfo));
          localStorage.setItem('gapd1032_topics_data', JSON.stringify(localTopicsData));
          localStorage.setItem('gapd1032_download_resources', JSON.stringify(localDownloadResources));
          localStorage.setItem('gapd1032_academic_references', JSON.stringify(localAcademicReferences));
        } else if (dataType === 'slidesData') {
          setTopicsSlidesDataState(clone(localTopicsSlidesData));
          localStorage.setItem('gapd1032_topics_slides_data', JSON.stringify(localTopicsSlidesData));
        }

        showToastNotification(result.message || "Tindakan berjaya!", "success");
      } else {
        throw new Error(result.error || "Ralat tidak dikenali");
      }
    } catch (error: any) {
      console.error("Save error:", error);
      showToastNotification(`Percubaan gagal siber: ${error.message}`, "warning");
    } finally {
      setIsSaving(false);
    }
  };

  // --- LOCAL UPDATE UTILITIES ---
  const updateCourseInfoField = (field: string, value: any) => {
    setLocalCourseInfo((prev: any) => {
      const copy = { ...prev };
      copy[field] = value;
      return copy;
    });
  };

  const updateAssessmentValue = (idx: number, key: string, value: any) => {
    setLocalCourseInfo((prev: any) => {
      const copy = clone(prev);
      if (copy.assessments[idx]) {
        copy.assessments[idx][key] = value;
      }
      return copy;
    });
  };

  const selectedTopic = localTopicsData.find((t: any) => t.id === selectedTopicId) || localTopicsData[0];

  const updateTopicField = (field: string, value: any) => {
    setLocalTopicsData((prev: any[]) => {
      return prev.map((t) => {
        if (t.id === selectedTopicId) {
          return { ...t, [field]: value };
        }
        return t;
      });
    });
  };

  // Update specific outcome in topicsData
  const updateOutcome = (outcomeIdx: number, value: string) => {
    setLocalTopicsData((prev: any[]) => {
      return prev.map((t) => {
        if (t.id === selectedTopicId) {
          const outcomes = [...t.outcomes];
          outcomes[outcomeIdx] = value;
          return { ...t, outcomes };
        }
        return t;
      });
    });
  };

  // Update sub-note in topicsData
  const updateSubNote = (noteIdx: number, key: 'title' | 'content', value: string) => {
    setLocalTopicsData((prev: any[]) => {
      return prev.map((t) => {
        if (t.id === selectedTopicId) {
          const notes = clone(t.notes);
          if (notes[noteIdx]) {
            notes[noteIdx][key] = value;
          }
          return { ...t, notes };
        }
        return t;
      });
    });
  };

  // Update FAQ in topicsData
  const updateFaq = (faqIdx: number, key: 'question' | 'answer', value: string) => {
    setLocalTopicsData((prev: any[]) => {
      return prev.map((t) => {
        if (t.id === selectedTopicId) {
          const faqs = clone(t.faqs);
          if (faqs[faqIdx]) {
            faqs[faqIdx][key] = value;
          }
          return { ...t, faqs };
        }
        return t;
      });
    });
  };

  // Update Quiz in topicsData
  const updateQuizQuestion = (qIdx: number, key: string, value: any) => {
    setLocalTopicsData((prev: any[]) => {
      return prev.map((t) => {
        if (t.id === selectedTopicId) {
          const quiz = clone(t.quiz);
          if (quiz[qIdx]) {
            quiz[qIdx][key] = value;
          }
          return { ...t, quiz };
        }
        return t;
      });
    });
  };

  const updateQuizOption = (qIdx: number, optIdx: number, value: string) => {
    setLocalTopicsData((prev: any[]) => {
      return prev.map((t) => {
        if (t.id === selectedTopicId) {
          const quiz = clone(t.quiz);
          if (quiz[qIdx] && quiz[qIdx].options) {
            quiz[qIdx].options[optIdx] = value;
          }
          return { ...t, quiz };
        }
        return t;
      });
    });
  };

  // NF2F Guided Activities Edit
  const updateNf2fActivity = (actIdx: number, key: 'name' | 'description' | 'estimatedMinutes', value: any) => {
    setLocalTopicsData((prev: any[]) => {
      return prev.map((t) => {
        if (t.id === selectedTopicId) {
          const nf2f = clone(t.nf2f);
          if (nf2f && nf2f.activityList && nf2f.activityList[actIdx]) {
            nf2f.activityList[actIdx][key] = value;
            // update sum minutes
            const sum = nf2f.activityList.reduce((acc: number, item: any) => acc + (Number(item.estimatedMinutes) || 0), 0);
            nf2f.totalMinutes = sum;
          }
          return { ...t, nf2f };
        }
        return t;
      });
    });
  };

  // Tutorial Worksheets Edit
  const updateTutorialField = (key: string, value: string) => {
    setLocalTopicsData((prev: any[]) => {
      return prev.map((t) => {
        if (t.id === selectedTopicId) {
          const tutorial = { ...t.tutorial, [key]: value };
          return { ...t, tutorial };
        }
        return t;
      });
    });
  };

  // Download resources list edits
  const updateDownloadResource = (id: string, key: string, value: any) => {
    setLocalDownloadResources((prev) => {
      return prev.map((item) => {
        if (item.id === id) {
          return { ...item, [key]: value };
        }
        return item;
      });
    });
  };

  if (!isAdmin) {
    return (
      <div className={`p-4 sm:p-8 rounded-3xl border transition-all ${
        darkMode ? 'bg-slate-900 border-slate-805 text-slate-100' : 'bg-white border-slate-200 text-slate-800'
      } max-w-md mx-auto my-12 shadow-2xl`}>
        <div className="text-center space-y-4">
          <div className="w-16 h-16 rounded-3xl bg-blue-100 dark:bg-blue-950/50 flex items-center justify-center mx-auto border border-blue-200/50 dark:border-blue-800 animate-pulse">
            <Sliders className="w-8 h-8 text-blue-600 dark:text-blue-400" />
          </div>

          <div className="space-y-1.5">
            <h2 className="text-lg font-black tracking-tight">Kunci Keselamatan CMS</h2>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed max-w-sm mx-auto">
              Silibus GAPD1032 dilindungi oleh pagar keselamatan. Hanya pensyarah atau pentadbir silibus sahaja dibenarkan membuat perubahan dinamik.
            </p>
          </div>

          <form onSubmit={handleAdminVerify} className="space-y-3 pt-2 text-left">
            <div className="flex flex-col gap-1.5">
              <label className="text-[9px] uppercase font-black text-slate-450">Masukkan Kod Akses / Kunci PIN</label>
              <input 
                type="password" 
                placeholder="••••••••" 
                value={authPinInput}
                onChange={(e) => setAuthPinInput(e.target.value)}
                className={`w-full px-4.5 py-3 border rounded-2xl text-xs font-mono tracking-widest text-center focus:ring-2 focus:ring-blue-500 focus:outline-none ${
                  darkMode ? 'bg-slate-950 border-slate-800 text-slate-100' : 'bg-slate-50 border-slate-200 text-slate-800'
                }`}
              />
            </div>

            {authError && (
              <p className="text-[10px] text-red-500 font-bold bg-red-500/10 p-2.5 rounded-xl border border-red-500/20 text-center">
                ⚠️ {authError}
              </p>
            )}

            <button 
              type="submit"
              className="w-full py-3.5 bg-blue-600 hover:bg-blue-500 text-white rounded-2xl text-xs font-black shadow-lg shadow-blue-600/20 active:scale-[0.98] transition-all cursor-pointer flex items-center justify-center gap-1.5"
            >
              Log Masuk Portal CMS
            </button>
          </form>

          <div className="p-3 bg-amber-500/10 rounded-2xl border border-amber-500/20 text-[10px] text-amber-600 dark:text-amber-400 leading-relaxed font-sans mt-4 text-center">
            💡 <b>Nota Akses Pengajar:</b> Sila gunakan kunci laluan <b>"admin1032"</b> untuk demonstrasi kemas kini & simulasi penyelarasan kod siber.
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`space-y-6 ${darkMode ? 'text-slate-100' : 'text-slate-800'}`}>
      
      {/* Header Banner */}
      <div className="rounded-3xl p-6 sm:p-8 text-white relative overflow-hidden bg-gradient-to-br from-indigo-900 via-[#1E1B4B] to-slate-950 shadow-2xl border border-indigo-950">
        <div className="absolute right-0 top-0 w-1/4 h-full opacity-10 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-400 via-purple-400 to-indigo-900 rounded-full blur-3xl"></div>
        
        <div className="max-w-3xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div className="space-y-1.5 text-left">
            <span className="inline-flex items-center gap-1.5 bg-blue-600 text-white font-mono font-black text-[9px] uppercase tracking-widest px-3 py-1 rounded-full w-max">
              <Sliders className="w-3 h-3" />
              STUDIO PENGURUS KANDUNGAN (CMS) • MOD PENTADBIR
            </span>
            <h1 className="text-xl sm:text-2xl md:text-3xl font-black tracking-tight leading-none text-slate-50">
              Gerbang Kawalan Utama Silibus & Slaid GAPD1032
            </h1>
            <p className="text-xs text-slate-300 max-w-xl font-medium">
              Ubah kandungan teks seiring kehendak kuliah secara dinamik. Sebarang perubahan yang anda simpan di panel ini akan diselaraskan serta-merta ke visual kurikulum, bahagian kuiz, dan memanipulasi fail coding asal sistem dengan selamat!
            </p>
          </div>
          
          <div className="flex flex-wrap gap-2 w-full sm:w-auto">
            <button 
              onClick={handleAdminLogout}
              className="px-3.5 py-4 bg-red-950/40 border border-red-500/20 hover:bg-red-900/60 text-red-200 hover:text-white rounded-2xl text-xs font-black transition-all cursor-pointer flex items-center justify-center gap-1"
              title="Keluar dari mod pentadbir"
            >
              Keluar Admin
            </button>
            <button 
              onClick={handleResetToBackup}
              title="Kembalikan Draf"
              className="px-3.5 py-4 bg-slate-900/60 border border-slate-700/50 hover:bg-slate-800 text-slate-200 hover:text-white rounded-2xl text-xs font-black transition-all cursor-pointer flex items-center justify-center gap-1.5"
            >
              <RotateCcw className="w-4 h-4" />
              Reset Draf
            </button>
            <button 
              onClick={() => handleSaveToFilesystem('courseData')}
              disabled={isSaving}
              className="px-5 py-4 bg-emerald-600 hover:bg-emerald-500 disabled:bg-emerald-800 text-white rounded-2xl text-xs font-black shadow-lg shadow-emerald-700/20 transition-all cursor-pointer flex items-center justify-center gap-2"
            >
              <Save className="w-4 h-4" />
              {isSaving ? "Menyimpan siber..." : "Simpan & Sync Kod"}
            </button>
          </div>
        </div>
      </div>

      {/* Editor Main Section tabs */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        
        {/* Navigation panel */}
        <div className="lg:col-span-1 space-y-3">
          <div className={`p-4 rounded-3xl border ${
            darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
          } shadow-sm space-y-1`}>
            <span className="text-[9px] font-black tracking-wider uppercase text-slate-400 block px-3 mb-2">Halaman Sasaran</span>
            {[
              { id: 'info', label: '1. Papan Pemuka & Info Kursus', desc: 'Tajuk, kod & tugasan pentaksiran', icon: Award },
              { id: 'topics', label: '2. Silibus Nota & Kuiz (8 Topik)', desc: 'Ekstrak subtopik, nota, faqs & soalan', icon: BookOpen },
              { id: 'nf2ftutorial', label: '3. NF2F & Tugasan Tutorial', desc: 'Masa, latihan kasus, arahan kuiz', icon: ListChecks },
              { id: 'downloads', label: '4. Pusat Muat Turun', desc: 'File resources dll', icon: Download }
            ].map((tab) => {
              const TabIcon = tab.icon;
              const isActive = editorTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setEditorTab(tab.id as any)}
                  className={`w-full text-left px-3.5 py-3 rounded-2xl transition-all flex items-start gap-3 cursor-pointer ${
                    isActive 
                      ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20' 
                      : 'hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400'
                  }`}
                >
                  <TabIcon className="w-4 h-4 mt-0.5 flex-shrink-0" />
                  <div className="flex flex-col text-left">
                    <span className="text-[11px] font-extrabold tracking-tight leading-none mb-0.5">{tab.label}</span>
                    <span className={`text-[9px] leading-tight ${isActive ? 'text-blue-10' : 'text-slate-400'}`}>{tab.desc}</span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Topic selector (If topics selected) */}
          {['topics', 'nf2ftutorial'].includes(editorTab) && (
            <div className={`p-4 rounded-3xl border ${
              darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
            } shadow-sm`}>
              <span className="text-[9px] font-black tracking-wider uppercase text-slate-400 block px-3 mb-3">Pilih Topik Subjek</span>
              <div className="grid grid-cols-4 lg:grid-cols-2 gap-2">
                {localTopicsData.map((topic) => {
                  const isSelected = selectedTopicId === topic.id;
                  return (
                    <button
                      key={topic.id}
                      onClick={() => setSelectedTopicId(topic.id)}
                      className={`py-2 px-1 rounded-xl text-center text-xs font-bold leading-tight transition-all cursor-pointer ${
                        isSelected 
                          ? 'bg-emerald-600 text-white font-extrabold shadow-sm' 
                          : 'bg-slate-50 dark:bg-slate-950 border border-slate-200/50 dark:border-slate-850 hover:bg-slate-100 dark:hover:bg-slate-850 text-slate-600 dark:text-slate-400'
                      }`}
                    >
                      Topik {topic.id}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Code target info box */}
          <div className="p-4 bg-blue-50/55 dark:bg-blue-950/20 border border-blue-100 dark:border-blue-900/40 rounded-3xl flex gap-2.5">
            <Info className="w-4.5 h-4.5 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" />
            <p className="text-[10px] text-slate-500 dark:text-slate-400 leading-relaxed font-sans">
              <b>Kunci Sinkronisasi Auto:</b> Perubahan draf disalurkan terus ke fail pembolehubah <code className="text-blue-600 dark:text-blue-400 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-850 px-1 py-0.5 rounded font-mono">src/data/courseData.ts</code> semasa anda menekan butang <b>Simpan & Sync Kod</b>.
            </p>
          </div>
        </div>

        {/* Editing Body areas */}
        <div className="lg:col-span-3">
          <div className={`p-6 rounded-3xl border shadow-sm ${
            darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
          }`}>
            
            {/* 1. INFO TAB CONTENT */}
            {editorTab === 'info' && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-sm font-extrabold flex items-center gap-1.5 border-b pb-2 mb-4">
                    <Award className="w-4 h-4 text-blue-600" />
                    Tetapan Butiran Papan Pemuka & Kursus
                  </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] uppercase font-black text-slate-400">Nama Kursus GAPD1032</label>
                    <input 
                      type="text" 
                      value={localCourseInfo.name}
                      onChange={(e) => updateCourseInfoField('name', e.target.value)}
                      className={`w-full px-3 py-2 border rounded-xl text-xs focus:ring-1 focus:ring-blue-500 font-sans ${
                        darkMode ? 'bg-slate-950 border-slate-800 text-slate-100' : 'bg-slate-50 border-slate-200 text-slate-800'
                      }`}
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] uppercase font-black text-slate-400">Kod Kursus Akademik</label>
                    <input 
                      type="text" 
                      value={localCourseInfo.code}
                      onChange={(e) => updateCourseInfoField('code', e.target.value)}
                      className={`w-full px-3 py-2 border rounded-xl text-xs focus:ring-1 focus:ring-blue-500 font-sans ${
                        darkMode ? 'bg-slate-950 border-slate-800 text-slate-100' : 'bg-slate-50 border-slate-200 text-slate-800'
                      }`}
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] uppercase font-black text-slate-400">Semester Pengajian</label>
                    <input 
                      type="text" 
                      value={localCourseInfo.semester}
                      onChange={(e) => updateCourseInfoField('semester', e.target.value)}
                      className={`w-full px-3 py-2 border rounded-xl text-xs focus:ring-1 focus:ring-blue-500 font-sans ${
                        darkMode ? 'bg-slate-950 border-slate-800 text-slate-100' : 'bg-slate-50 border-slate-200 text-slate-800'
                      }`}
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] uppercase font-black text-slate-400">Klasifikasi Kursus</label>
                    <input 
                      type="text" 
                      value={localCourseInfo.classification}
                      onChange={(e) => updateCourseInfoField('classification', e.target.value)}
                      className={`w-full px-3 py-2 border rounded-xl text-xs focus:ring-1 focus:ring-blue-500 font-sans ${
                        darkMode ? 'bg-slate-950 border-slate-800 text-slate-100' : 'bg-slate-50 border-slate-200 text-slate-800'
                      }`}
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] uppercase font-black text-slate-400">Nilai Jam Kredit (Jam Kredit)</label>
                    <input 
                      type="number" 
                      value={localCourseInfo.credit}
                      onChange={(e) => updateCourseInfoField('credit', Number(e.target.value))}
                      className={`w-full px-3 py-2 border rounded-xl text-xs focus:ring-1 focus:ring-blue-500 font-sans ${
                        darkMode ? 'bg-slate-950 border-slate-800 text-slate-100' : 'bg-slate-50 border-slate-200 text-slate-800'
                      }`}
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] uppercase font-black text-slate-400">Jumlah Jam SLT (Syllabus Student Learning Time)</label>
                    <input 
                      type="number" 
                      value={localCourseInfo.slt}
                      onChange={(e) => updateCourseInfoField('slt', Number(e.target.value))}
                      className={`w-full px-3 py-2 border rounded-xl text-xs focus:ring-1 focus:ring-blue-500 font-sans ${
                        darkMode ? 'bg-slate-950 border-slate-800 text-slate-100' : 'bg-slate-50 border-slate-200 text-slate-800'
                      }`}
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] uppercase font-black text-slate-400">Sinopsis Kursus Pelajar</label>
                  <textarea 
                    value={localCourseInfo.synopsis}
                    onChange={(e) => updateCourseInfoField('synopsis', e.target.value)}
                    rows={4}
                    className={`w-full px-3 py-2 border rounded-xl text-xs focus:ring-1 focus:ring-blue-500 font-sans leading-relaxed ${
                      darkMode ? 'bg-slate-950 border-slate-800 text-slate-100' : 'bg-slate-50 border-slate-200 text-slate-800'
                    }`}
                  />
                </div>

                {/* assessments continuous editor */}
                <div className="space-y-4 pt-2">
                  <h3 className="text-xs font-black uppercase text-blue-600 flex items-center gap-1">
                    <Check className="w-4 h-4" />
                    Pemberatan Bilah Pentaksiran Berterusan (Papan Pemuka)
                  </h3>
                  <p className="text-[10px] text-slate-400 mt-0.5 leading-relaxed">
                    Ia memaparkan agihan peratusan dan tugasan pentaksiran di tab Papan Pemuka / Dashboard secara langsung.
                  </p>

                  <div className="space-y-4">
                    {localCourseInfo.assessments.map((ass: any, index: number) => (
                      <div key={index} className="p-4 border rounded-2xl bg-slate-50/50 dark:bg-slate-950/40 dark:border-slate-850 space-y-3">
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                          <div className="sm:col-span-2 flex flex-col gap-1.5">
                            <label className="text-[9px] uppercase font-extrabold text-slate-400">Kaedah Pentaksiran {index + 1}</label>
                            <input 
                              type="text" 
                              value={ass.method}
                              onChange={(e) => updateAssessmentValue(index, 'method', e.target.value)}
                              className={`px-3 py-1.5 border rounded-xl text-[11px] focus:ring-1 focus:ring-blue-500 font-bold ${
                                darkMode ? 'bg-slate-950 border-slate-800' : 'bg-white border-slate-200'
                              }`}
                            />
                          </div>
                          <div className="col-span-1 flex flex-col gap-1.5">
                            <label className="text-[9px] uppercase font-extrabold text-slate-400">Peratusan (%)</label>
                            <input 
                              type="number" 
                              value={ass.percentage}
                              onChange={(e) => updateAssessmentValue(index, 'percentage', Number(e.target.value))}
                              className={`px-3 py-1.5 border rounded-xl text-[11px] focus:ring-1 focus:ring-blue-500 font-bold ${
                                darkMode ? 'bg-slate-950 border-slate-800' : 'bg-white border-slate-200'
                              }`}
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                          <div className="sm:col-span-1 flex flex-col gap-1.5">
                            <label className="text-[9px] uppercase font-extrabold text-slate-400">Kadar Jam SLT</label>
                            <input 
                              type="number" 
                              value={ass.sltHours}
                              onChange={(e) => updateAssessmentValue(index, 'sltHours', Number(e.target.value))}
                              className={`px-3 py-1.5 border rounded-xl text-[11px] focus:ring-1 focus:ring-blue-500 ${
                                darkMode ? 'bg-slate-950 border-slate-800' : 'bg-white border-slate-200'
                              }`}
                            />
                          </div>
                          <div className="sm:col-span-2 flex flex-col gap-1.5">
                            <label className="text-[9px] uppercase font-extrabold text-slate-400">Perincian / Keterangan</label>
                            <input 
                              type="text" 
                              value={ass.details}
                              onChange={(e) => updateAssessmentValue(index, 'details', e.target.value)}
                              className={`px-3 py-1.5 border rounded-xl text-[11px] focus:ring-1 focus:ring-blue-500 ${
                                darkMode ? 'bg-slate-950 border-slate-800' : 'bg-white border-slate-200'
                              }`}
                            />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* 2. TOPICS TAB CONTENT */}
            {editorTab === 'topics' && selectedTopic && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-sm font-extrabold border-b pb-2 mb-4 flex justify-between items-center text-emerald-600 dark:text-emerald-400">
                    <span className="flex items-center gap-1.5">
                      <BookOpen className="w-5 h-5" />
                      Maklumat & Silibus Topik {selectedTopic.id}: {selectedTopic.title.substring(0, 35)}...
                    </span>
                  </h2>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] uppercase font-black text-slate-400">Tajuk Modul Topik {selectedTopic.id}</label>
                  <input 
                    type="text" 
                    value={selectedTopic.title}
                    onChange={(e) => updateTopicField('title', e.target.value)}
                    className={`w-full px-3 py-2 border rounded-xl text-xs font-extrabold focus:ring-1 focus:ring-blue-500 font-sans ${
                      darkMode ? 'bg-slate-950 border-slate-800 text-slate-100' : 'bg-slate-50 border-slate-200 text-slate-800'
                    }`}
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] uppercase font-black text-slate-400">Sinopsis Deskripsi Topik</label>
                  <textarea 
                    value={selectedTopic.synopsis}
                    onChange={(e) => updateTopicField('synopsis', e.target.value)}
                    rows={2}
                    className={`w-full px-3 py-2 border rounded-xl text-xs focus:ring-1 focus:ring-blue-500 font-sans ${
                      darkMode ? 'bg-slate-950 border-slate-800 text-slate-100' : 'bg-slate-50 border-slate-200 text-slate-800'
                    }`}
                  />
                </div>

                {/* Sub-notes Editor Accordion style */}
                <div className="space-y-3 pt-2">
                  <span className="text-xs font-black uppercase text-blue-600 block">Isi Kandungan Nota Kuliah</span>
                  <div className="space-y-3">
                    {selectedTopic.notes.map((note: any, index: number) => (
                      <div key={index} className="p-4 border rounded-2xl dark:border-slate-850 bg-slate-50/50 dark:bg-slate-950/20 space-y-2">
                        <div className="flex flex-col gap-1">
                          <label className="text-[9px] uppercase font-bold text-slate-400">Tajuk Subtopik {index + 1}</label>
                          <input 
                            type="text" 
                            value={note.title}
                            onChange={(e) => updateSubNote(index, 'title', e.target.value)}
                            className={`px-3 py-1.5 border rounded-xl text-xs font-bold leading-none ${
                              darkMode ? 'bg-slate-950 border-slate-800' : 'bg-white border-slate-200'
                            }`}
                          />
                        </div>
                        <div className="flex flex-col gap-1">
                          <label className="text-[9px] uppercase font-bold text-slate-400">Kandungan / Penjelasan Subtopik (Menyokong Markdown)</label>
                          <textarea 
                            value={note.content}
                            onChange={(e) => updateSubNote(index, 'content', e.target.value)}
                            rows={8}
                            className={`w-full px-3 py-2 border rounded-xl text-xs font-mono leading-relaxed ${
                              darkMode ? 'bg-slate-950 border-slate-800' : 'bg-white border-slate-200'
                            }`}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Lesson FAQs Edits */}
                <div className="space-y-3 pt-2">
                  <span className="text-xs font-black uppercase text-blue-600 block">Soalan Lazim (FAQ) Topik</span>
                  <div className="space-y-3">
                    {selectedTopic.faqs.map((faq: any, index: number) => (
                      <div key={index} className="p-4 border rounded-2xl dark:border-slate-850 bg-slate-50/50 dark:bg-slate-950/20 space-y-2">
                        <div className="flex flex-col gap-1">
                          <label className="text-[9px] uppercase font-bold text-slate-400">Soalan Kurikulum {index + 1}</label>
                          <input 
                            type="text" 
                            value={faq.question}
                            onChange={(e) => updateFaq(index, 'question', e.target.value)}
                            className={`px-3 py-1.5 border rounded-xl text-xs font-bold ${
                              darkMode ? 'bg-slate-950 border-slate-800' : 'bg-white border-slate-200'
                            }`}
                          />
                        </div>
                        <div className="flex flex-col gap-1">
                          <label className="text-[9px] uppercase font-bold text-slate-400">Jawapan / Penyelesaian Lazim</label>
                          <textarea 
                            value={faq.answer}
                            onChange={(e) => updateFaq(index, 'answer', e.target.value)}
                            rows={3}
                            className={`w-full px-3 py-2 border rounded-xl text-xs leading-relaxed ${
                              darkMode ? 'bg-slate-950 border-slate-800' : 'bg-white border-slate-200'
                            }`}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Quizzes editor */}
                <div className="space-y-4 pt-2">
                  <span className="text-xs font-black uppercase text-blue-600 block">Formulir Soalan Kuiz (CLO)</span>
                  <div className="space-y-4">
                    {selectedTopic.quiz.map((q: any, qIdx: number) => (
                      <div key={qIdx} className="p-4 border rounded-2xl dark:border-slate-850 bg-slate-50/55 dark:bg-slate-950/30 space-y-3">
                        <div className="flex flex-col gap-1.5">
                          <label className="text-[9px] uppercase font-bold text-slate-400">Soalan Kuiz {qIdx + 1}</label>
                          <input 
                            type="text" 
                            value={q.question}
                            onChange={(e) => updateQuizQuestion(qIdx, 'question', e.target.value)}
                            className={`px-3 py-2 border rounded-xl text-xs font-bold ${
                              darkMode ? 'bg-slate-950 border-slate-800' : 'bg-white border-slate-200'
                            }`}
                          />
                        </div>

                        {/* Options */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {q.options.map((opt: string, optIdx: number) => (
                            <div key={optIdx} className="flex flex-col gap-1">
                              <label className="text-[8px] uppercase font-extrabold text-slate-400 flex items-center justify-between">
                                <span>Pilihan Jawapan {String.fromCharCode(65 + optIdx)}</span>
                                {q.correctAnswerIndex === optIdx && (
                                  <span className="text-[8px] text-emerald-500 font-mono font-bold tracking-tight">Kunci Betul</span>
                                )}
                              </label>
                              <input 
                                type="text" 
                                value={opt}
                                onChange={(e) => updateQuizOption(qIdx, optIdx, e.target.value)}
                                className={`px-2 py-1.5 border rounded-xl text-[11px] ${
                                  darkMode ? 'bg-slate-950 border-slate-800' : 'bg-white border-slate-200'
                                }`}
                              />
                            </div>
                          ))}
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                          <div className="flex flex-col gap-1.5">
                            <label className="text-[9px] uppercase font-bold text-slate-400">Pilihan Jawapan Betul</label>
                            <select 
                              value={q.correctAnswerIndex}
                              onChange={(e) => updateQuizQuestion(qIdx, 'correctAnswerIndex', Number(e.target.value))}
                              className={`px-3 py-1.5 border rounded-xl text-xs focus:ring-1 focus:ring-blue-500 ${
                                darkMode ? 'bg-slate-950 border-slate-800 text-white' : 'bg-white border-slate-200 text-slate-800'
                              }`}
                            >
                              <option value={0}>Pilihan A</option>
                              <option value={1}>Pilihan B</option>
                              <option value={2}>Pilihan C</option>
                              <option value={3}>Pilihan D</option>
                            </select>
                          </div>

                          <div className="sm:col-span-2 flex flex-col gap-1.5">
                            <label className="text-[9px] uppercase font-bold text-slate-400">Penjelasan Penerangan Kunci Jawapan</label>
                            <input 
                              type="text" 
                              value={q.explanation}
                              onChange={(e) => updateQuizQuestion(qIdx, 'explanation', e.target.value)}
                              className={`px-3 py-1.5 border rounded-xl text-xs ${
                                darkMode ? 'bg-slate-950 border-slate-800' : 'bg-white border-slate-200'
                              }`}
                            />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* 3. NF2F & TUTORIAL TAB CONTENT */}
            {editorTab === 'nf2ftutorial' && selectedTopic && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-sm font-extrabold border-b pb-2 mb-4 flex items-center justify-between text-yellow-600 dark:text-yellow-400">
                    <span className="flex items-center gap-1.5">
                      <ListChecks className="w-5 h-5" />
                      Guided Learning NF2F & Tugasan Tutorial: Topik {selectedTopic.id}
                    </span>
                  </h2>
                </div>

                {/* NF2F activity edits */}
                <div className="space-y-3">
                  <h3 className="text-xs font-black uppercase text-blue-600 block">Struktur Aktiviti Guided NF2F</h3>
                  <p className="text-[10px] text-slate-450 leading-relaxed mb-1">
                    Ubah huraian tajuk, aktiviti, dan penetapan jam SLT dalam aktiviti guided. Jumlah masa dikira secara automatik. (Jumlah semasa: <b>{selectedTopic.nf2f?.totalMinutes || 0} minit</b>).
                  </p>

                  <div className="space-y-3">
                    {selectedTopic.nf2f?.activityList?.map((act: any, idx: number) => (
                      <div key={idx} className="p-4 border rounded-2xl dark:border-slate-850 bg-slate-50/50 dark:bg-slate-950/20 space-y-2">
                        <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                          <div className="sm:col-span-3 flex flex-col gap-1">
                            <label className="text-[9px] uppercase font-bold text-slate-400">Aktiviti {idx + 1} • Tajuk Aktiviti ({act.type})</label>
                            <input 
                              type="text" 
                              value={act.name}
                              onChange={(e) => updateNf2fActivity(idx, 'name', e.target.value)}
                              className={`px-3 py-1.5 border rounded-xl text-xs font-bold ${
                                darkMode ? 'bg-slate-950 border-slate-800' : 'bg-white border-slate-200'
                              }`}
                            />
                          </div>
                          <div className="col-span-1 flex flex-col gap-1">
                            <label className="text-[9px] uppercase font-bold text-slate-400">Anggaran Minit (Minit)</label>
                            <input 
                              type="number" 
                              value={act.estimatedMinutes}
                              onChange={(e) => updateNf2fActivity(idx, 'estimatedMinutes', Number(e.target.value))}
                              className={`px-3 py-1.5 border rounded-xl text-xs font-bold text-center ${
                                darkMode ? 'bg-slate-950 border-slate-800' : 'bg-white border-slate-200'
                              }`}
                            />
                          </div>
                        </div>

                        <div className="flex flex-col gap-1">
                          <label className="text-[9px] uppercase font-bold text-slate-400">Huraian Tugasan Aktiviti</label>
                          <input 
                            type="text" 
                            value={act.description}
                            onChange={(e) => updateNf2fActivity(idx, 'description', e.target.value)}
                            className={`px-3 py-1.5 border rounded-xl text-xs ${
                              darkMode ? 'bg-slate-950 border-slate-800' : 'bg-white border-slate-200'
                            }`}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Tutorial sheet edits */}
                <div className="space-y-4 pt-4 border-t dark:border-slate-800">
                  <h3 className="text-xs font-black uppercase text-blue-600 block">Struktur Maklumat Tugasan Tutorial</h3>
                  <p className="text-[10px] text-slate-450 leading-relaxed mb-2">
                    Kandungan ini menyusun soalan kajian kes kolaboratif dan lembaran kerja aktiviti yang dimuatkan dalam menu tab Tugasan Tutorial.
                  </p>

                  <div className="space-y-3">
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[9px] uppercase font-bold text-slate-400">Tajuk Lembaran Kerja Tutorial</label>
                      <input 
                        type="text" 
                        value={selectedTopic.tutorial?.worksheetTitle}
                        onChange={(e) => updateTutorialField('worksheetTitle', e.target.value)}
                        className={`w-full px-3 py-2 border rounded-xl text-xs font-extrabold ${
                          darkMode ? 'bg-slate-950 border-slate-800' : 'bg-white border-slate-200'
                        }`}
                      />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label className="text-[9px] uppercase font-bold text-slate-400">Arahan Ringkas</label>
                      <input 
                        type="text" 
                        value={selectedTopic.tutorial?.instructions}
                        onChange={(e) => updateTutorialField('instructions', e.target.value)}
                        className={`w-full px-3 py-2 border rounded-xl text-xs ${
                          darkMode ? 'bg-slate-950 border-slate-800' : 'bg-white border-slate-200'
                        }`}
                      />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label className="text-[9px] uppercase font-bold text-slate-400">Kajian Kes (Case Study)</label>
                      <textarea 
                        value={selectedTopic.tutorial?.caseStudy}
                        onChange={(e) => updateTutorialField('caseStudy', e.target.value)}
                        rows={2}
                        className={`w-full px-3 py-2 border rounded-xl text-xs ${
                          darkMode ? 'bg-slate-950 border-slate-800' : 'bg-white border-slate-200'
                        }`}
                      />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label className="text-[9px] uppercase font-bold text-slate-400">Tugasan Penyelesaian Masalah</label>
                      <textarea 
                        value={selectedTopic.tutorial?.problemSolving}
                        onChange={(e) => updateTutorialField('problemSolving', e.target.value)}
                        rows={2}
                        className={`w-full px-3 py-2 border rounded-xl text-xs ${
                          darkMode ? 'bg-slate-950 border-slate-800' : 'bg-white border-slate-200'
                        }`}
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="flex flex-col gap-1.5">
                        <label className="text-[9px] uppercase font-bold text-slate-400">Tugasan Kerja Kolaboratif Kumpulan</label>
                        <textarea 
                          value={selectedTopic.tutorial?.collaborativeTask}
                          onChange={(e) => updateTutorialField('collaborativeTask', e.target.value)}
                          rows={3}
                          className={`w-full px-3 py-2 border rounded-xl text-xs leading-relaxed ${
                            darkMode ? 'bg-slate-950 border-slate-800' : 'bg-white border-slate-200'
                          }`}
                        />
                      </div>

                      <div className="flex flex-col gap-1.5">
                        <label className="text-[9px] uppercase font-bold text-emerald-500 font-extrabold flex items-center gap-1">
                          <Check className="w-3 h-3" />
                          Panduan Jawapan (Answer Guide)
                        </label>
                        <textarea 
                          value={selectedTopic.tutorial?.answerGuide}
                          onChange={(e) => updateTutorialField('answerGuide', e.target.value)}
                          rows={3}
                          className={`w-full px-3 py-2 border rounded-xl text-xs border-emerald-500/20 leading-relaxed ${
                            darkMode ? 'bg-slate-950 border-emerald-900/10' : 'bg-emerald-50/20 border-emerald-100'
                          }`}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* 4. DOWNLOADS TAB CONTENT */}
            {editorTab === 'downloads' && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-sm font-extrabold flex items-center gap-1.5 border-b pb-2 mb-4 text-purple-600 dark:text-purple-400">
                    <Download className="w-5 h-5" />
                    Bahan-Bahan Sedia Muat Turun (Download Centre)
                  </h2>
                </div>

                <div className="space-y-3">
                  {localDownloadResources.map((res: any) => (
                    <div key={res.id} className="p-4 border rounded-2xl dark:border-slate-850 bg-slate-50/50 dark:bg-slate-950/20 space-y-2">
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                        <div className="md:col-span-2 flex flex-col gap-1">
                          <label className="text-[9px] uppercase font-bold text-slate-400">Tajuk FAIL Resource ({res.id})</label>
                          <input 
                            type="text" 
                            value={res.title}
                            onChange={(e) => updateDownloadResource(res.id, 'title', e.target.value)}
                            className={`px-3 py-1.5 border rounded-xl text-xs font-bold ${
                              darkMode ? 'bg-slate-950 border-slate-800' : 'bg-white border-slate-200'
                            }`}
                          />
                        </div>
                        <div className="flex flex-col gap-1">
                          <label className="text-[9px] uppercase font-bold text-slate-400">Kategori Bahan</label>
                          <input 
                            type="text" 
                            value={res.category}
                            onChange={(e) => updateDownloadResource(res.id, 'category', e.target.value)}
                            className={`px-3 py-1.5 border rounded-xl text-xs ${
                              darkMode ? 'bg-slate-950 border-slate-800' : 'bg-white border-slate-200'
                            }`}
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        <div className="flex flex-col gap-1">
                          <label className="text-[9px] uppercase font-bold text-slate-400">Saiz Fail (cth: 300 KB)</label>
                          <input 
                            type="text" 
                            value={res.size}
                            onChange={(e) => updateDownloadResource(res.id, 'size', e.target.value)}
                            className={`px-3 py-1.5 border rounded-xl text-xs text-center ${
                              darkMode ? 'bg-slate-950 border-slate-800' : 'bg-white border-slate-200'
                            }`}
                          />
                        </div>
                        <div className="flex flex-col gap-1">
                          <label className="text-[9px] uppercase font-bold text-slate-400">Format Fail (cth: PDF)</label>
                          <input 
                            type="text" 
                            value={res.format}
                            onChange={(e) => updateDownloadResource(res.id, 'format', e.target.value)}
                            className={`px-3 py-1.5 border rounded-xl text-xs text-center uppercase ${
                              darkMode ? 'bg-slate-950 border-slate-800' : 'bg-white border-slate-200'
                            }`}
                          />
                        </div>
                        <div className="flex flex-col gap-1">
                          <label className="text-[9px] uppercase font-bold text-slate-400">Pautan Fail (Link)</label>
                          <input 
                            type="text" 
                            value={res.link}
                            onChange={(e) => updateDownloadResource(res.id, 'link', e.target.value)}
                            className={`px-3 py-1.5 border rounded-xl text-xs ${
                              darkMode ? 'bg-slate-950 border-slate-800' : 'bg-white border-slate-200'
                            }`}
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Save bar floating on the bottom of content card */}
            <div className="mt-6 pt-4 border-t dark:border-slate-800/80 flex items-center justify-between">
              <div className="flex items-center gap-1.5 text-[10px] text-slate-450">
                <Check className="w-4 h-4 text-emerald-500" />
                Draf disunting disimpan automatik dalam state lokal
              </div>
              <button 
                onClick={() => handleSaveToFilesystem('courseData')}
                disabled={isSaving}
                className="px-4.5 py-2.5 bg-emerald-600 hover:bg-emerald-500 disabled:bg-emerald-800 text-white rounded-xl text-xs font-black shadow-md transition-all cursor-pointer flex items-center gap-1.5"
              >
                <Save className="w-4 h-4" />
                {isSaving ? "Menyimpan siber..." : "Simpan & Sync Fail Kod"}
              </button>
            </div>

          </div>
        </div>

      </div>

    </div>
  );
}

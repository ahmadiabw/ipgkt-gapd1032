/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef } from 'react';
import { 
  Sparkles, 
  Layout, 
  Code, 
  Plus, 
  Trash2, 
  Copy, 
  Check, 
  FileText, 
  Upload, 
  AlertTriangle,
  Loader2,
  HelpCircle,
  FileSpreadsheet,
  Grid,
  GitBranch,
  ArrowRight
} from 'lucide-react';

interface GridItem {
  title: string;
  desc: string;
  icon: string;
  highlight?: boolean;
}

export function SlideMaterialManager() {
  const [activeTab, setActiveTab] = useState<'ai' | 'build' | 'code'>('ai');
  const [copied, setCopied] = useState(false);

  // AI Generator States
  const [aiText, setAiText] = useState('');
  const [aiFile, setAiFile] = useState<File | null>(null);
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);
  const [aiSuccessMessage, setAiSuccessMessage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Form States for custom slide builder
  const [title, setTitle] = useState('Prinsip Asas Pembelajaran Digital');
  const [badge, setBadge] = useState('DRAF SLID BARU');
  const [subtitle, setSubtitle] = useState('Mengintegrasikan Teknologi bagi Meningkatkan Nilai Pedagogi Kursus');
  const [visualType, setVisualType] = useState<'grid' | 'diagram' | 'compare' | 'list'>('grid');
  const [explanation, setExplanation] = useState('Penerangan terperinci ini dikeluarkan untuk digunapakai oleh pensyarah dalam huraian dewan kuliah.');
  const [takeaway, setTakeaway] = useState('Teknologi bukanlah pengganti guru, sebaliknya ia pemangkin amalan kreatif masa kini.');

  // Visual Data Fields
  const [gridItems, setGridItems] = useState<GridItem[]>([
    { title: 'Pembelajaran Aktif', desc: 'Pelajar membina pemahaman baharu secara interaktif.', icon: 'Sparkles', highlight: true },
    { title: 'Akses Saksama', desc: 'Nota digital boleh dicapai dari mana-mana lokasi.', icon: 'Globe', highlight: false },
    { title: 'Penulisan Kolaboratif', desc: 'Menulis idea berpandukan kanvas awan secara langsung.', icon: 'Laptop', highlight: false }
  ]);

  const [compareHeaders, setCompareHeaders] = useState(['Dimensi', 'Luar Talian / Tradisional', 'Sistem Digital']);
  const [compareRows, setCompareRows] = useState([
    ['Akses Bahan kuliah', 'Nota fizikal diedarkan', 'E-Portal & Muat Turun Segera'],
    ['Model Pembelajaran', 'Satu-kumpulan standard', 'Personalisasi & Akses Pintar'],
    ['Penyimpanan Rekod', 'Borang manual kertas', 'Papan Pemuka Digital Automatik']
  ]);

  const [newGridTitle, setNewGridTitle] = useState('');
  const [newGridDesc, setNewGridDesc] = useState('');
  const [newGridIcon, setNewGridIcon] = useState('CheckCircle');

  const addGridItem = () => {
    if (newGridTitle && newGridDesc) {
      setGridItems([...gridItems, { title: newGridTitle, desc: newGridDesc, icon: newGridIcon, highlight: false }]);
      setNewGridTitle('');
      setNewGridDesc('');
    }
  };

  const removeGridItem = (index: number) => {
    setGridItems(gridItems.filter((_, i) => i !== index));
  };

  // Convert states to actual data block
  const visualDataObj = (() => {
    if (visualType === 'compare') {
      return {
        headers: compareHeaders,
        rows: compareRows
      };
    } else {
      return {
        items: gridItems
      };
    }
  })();

  const generatedCode = `{\n  id: ${Math.floor(Math.random() * 900) + 100},\n  title: "${title}",\n  badge: "${badge}",\n  subtitle: "${subtitle}",\n  visualType: "${visualType}",\n  visualData: ${JSON.stringify(visualDataObj, null, 4)},\n  explanation: "${explanation}",\n  takeaway: "${takeaway}"\n}`;

  // Copy TypeScript code Block
  const handleCopy = () => {
    navigator.clipboard.writeText(generatedCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Process Document and Call `/api/generate-slides` on full-stack backend
  const handleGenerateWithAI = async () => {
    if (!aiText.trim() && !aiFile) {
      setAiError("Sila masukkan nota teks, atau muat naik dokumen (PDF/Teks) pensyarah.");
      return;
    }

    setAiLoading(true);
    setAiError(null);
    setAiSuccessMessage(null);

    try {
      let filePayload: { base64: string; mimeType: string } | null = null;

      if (aiFile) {
        if (aiFile.type === 'application/pdf') {
          // Parse PDF as base64 and process in our Node backend using Gemini inlineData
          filePayload = await new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = () => {
              const base64 = (reader.result as string).split(',')[1];
              resolve({ base64, mimeType: aiFile.type });
            };
            reader.onerror = () => reject(new Error("Gagal membaca fail PDF."));
            reader.readAsDataURL(aiFile);
          });
        } else if (aiFile.type === 'text/plain') {
          // Read plain text file on client
          const textContent = await new Promise<string>((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = () => resolve(reader.result as string);
            reader.onerror = () => reject(new Error("Gagal membaca fail teks."));
            reader.readAsText(aiFile);
          });
          setAiText(prev => prev ? `${prev}\n\n${textContent}` : textContent);
        } else {
          setAiError("Format fail tidak disokong. Sila tukarkan dokumen Word (.docx) anda kepada PDF atau salin-tampal kandungan teks terus ke kotak teks di bawah.");
          setAiLoading(false);
          return;
        }
      }

      // POST to backend API
      const response = await fetch("/api/generate-slides", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          text: aiText,
          file: filePayload
        })
      });

      const resData = await response.json();
      if (!response.ok || !resData.success) {
        throw new Error(resData.error || "Gagal menghubungi penjana slaid kecerdasan buatan.");
      }

      const generatedObj = resData.data;

      // Map API outputs back to visual states
      setTitle(generatedObj.title || 'Tajuk Baru');
      setBadge(generatedObj.badge || 'AI GENERATOR');
      setSubtitle(generatedObj.subtitle || 'Draf pembelajaran digital dijana automatik.');
      setVisualType(generatedObj.visualType || 'grid');
      setExplanation(generatedObj.explanation || 'Tiada penerangan dijana.');
      setTakeaway(generatedObj.takeaway || 'Nilai murni pembelajaran digital.');

      if (generatedObj.visualType === 'compare') {
        if (generatedObj.headers) setCompareHeaders(generatedObj.headers);
        if (generatedObj.rows) setCompareRows(generatedObj.rows);
      } else {
        if (generatedObj.items) {
          setGridItems(generatedObj.items);
        } else {
          setGridItems([]);
        }
      }

      setAiSuccessMessage("Slaid pengajaran & infografik bertema digital berjaya dijana oleh Gemini AI! Skrin dipindahkan ke tab Reka Slaid.");
      
      // Auto switch tabs to 'build' view so they can review and polish
      setTimeout(() => {
        setActiveTab('build');
        setAiSuccessMessage(null);
      }, 1800);

    } catch (err: any) {
      console.error("AI client error:", err);
      setAiError(err.message || "Ralat komunikasi kecerdasan buatan berlaku.");
    } finally {
      setAiLoading(false);
    }
  };

  const clearFile = () => {
    setAiFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setAiFile(file);
      setAiError(null);
    }
  };

  return (
    <div id="slide-material-studio" className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm overflow-hidden select-none">
      {/* Upper Header Grid */}
      <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-5 mb-6 gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-blue-100 dark:bg-blue-950 flex items-center justify-center shadow-inner">
            <Sparkles className="w-5 h-5 text-blue-600 dark:text-blue-400 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-sm font-black text-slate-950 dark:text-slate-50 uppercase tracking-tight">Portal Akses Khas Pensyarah (AI)</h3>
              <span className="text-[9px] bg-red-100 dark:bg-red-950 text-red-600 dark:text-red-400 px-2 py-0.5 rounded font-black tracking-widest uppercase">EKSKLUSIF</span>
            </div>
            <p className="text-[10px] text-slate-500 dark:text-slate-400 font-bold">Jana slaid, diagram interaktif, dan jadual infografik menggunakan teknologi AI</p>
          </div>
        </div>

        {/* Tab switcher options */}
        <div className="bg-slate-100 dark:bg-slate-955 p-1 rounded-2xl flex gap-1 self-start">
          <button
            onClick={() => setActiveTab('ai')}
            className={`px-3 py-2 rounded-xl text-xs font-black transition-all cursor-pointer ${
              activeTab === 'ai'
                ? 'bg-blue-600 text-white shadow-md'
                : 'text-slate-550 hover:text-slate-800 dark:hover:text-slate-200'
            }`}
          >
            <span className="flex items-center gap-1.5"><Upload className="w-3.5 h-3.5" /> Fail ke Slaid (AI)</span>
          </button>
          
          <button
            onClick={() => setActiveTab('build')}
            className={`px-3 py-2 rounded-xl text-xs font-black transition-all cursor-pointer ${
              activeTab === 'build'
                ? 'bg-blue-600 text-white shadow-md'
                : 'text-slate-550 hover:text-slate-800 dark:hover:text-slate-200'
            }`}
          >
            <span className="flex items-center gap-1.5"><Layout className="w-3.5 h-3.5" /> Edit & Pratinjau</span>
          </button>

          <button
            onClick={() => setActiveTab('code')}
            className={`px-3 py-2 rounded-xl text-xs font-black transition-all cursor-pointer ${
              activeTab === 'code'
                ? 'bg-blue-600 text-white shadow-md'
                : 'text-slate-550 hover:text-slate-800 dark:hover:text-slate-200'
            }`}
          >
            <span className="flex items-center gap-1.5"><Code className="w-3.5 h-3.5" /> Salin Kod</span>
          </button>
        </div>
      </div>

      {/* AI DOCUMENT GENERATION VIEW */}
      {activeTab === 'ai' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 anim-fade-in">
          {/* LEFT: UPLOADER WIDGET */}
          <div className="lg:col-span-7 space-y-5">
            <div className="bg-blue-500/5 border border-blue-200 dark:border-blue-900/30 rounded-2xl p-4">
              <span className="text-[10px] font-black uppercase tracking-wider text-blue-600 dark:text-blue-400 block mb-1">Panduan Penggunaan</span>
              <p className="text-xs text-slate-705 dark:text-slate-300 font-medium leading-relaxed">
                Pensyarah hanya perlu memuat naik silibus kuliah dalam format **PDF (.pdf)**, dokumen nota pendek **Teks (.txt)** atau menampal isi kandungan terus ke dalam kotak input. Kecerdasan Buatan Gemini akan menstrukturkan nota tersebut menjadi reka bentuk visual slaid e-pembelajaran interaktif secara tersusun.
              </p>
            </div>

            {/* Drag & Drop File Container */}
            <div 
              onClick={() => fileInputRef.current?.click()}
              className={`border-2 border-dashed rounded-3xl p-8 text-center transition-all cursor-pointer flex flex-col items-center justify-center gap-3 ${
                aiFile 
                  ? 'border-emerald-500 bg-emerald-500/5' 
                  : 'border-slate-300 dark:border-slate-800 hover:border-blue-500 dark:hover:border-blue-700 bg-slate-50 dark:bg-slate-950 hover:bg-blue-500/5'
              }`}
            >
              <input 
                type="file" 
                ref={fileInputRef}
                onChange={handleFileChange}
                accept=".pdf,.txt"
                className="hidden" 
              />
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shadow-inner ${
                aiFile ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-600' : 'bg-slate-150 dark:bg-slate-900 text-slate-400'
              }`}>
                <Upload className="w-6 h-6 animate-bounce" />
              </div>

              <div>
                <span className="text-xs font-black text-slate-900 dark:text-slate-100 block">
                  {aiFile ? `Fail bersedia: ${aiFile.name}` : "Klik / Seret Fail PDF & Teks Di Sini"}
                </span>
                <span className="text-[10px] text-slate-500 font-bold block mt-1">
                  Format disokong: PDF (.pdf), Teks (.txt) sahaja (Had 15MB)
                </span>
              </div>

              {aiFile && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    clearFile();
                  }}
                  className="px-3 py-1 bg-red-100 hover:bg-red-200 dark:bg-red-950 text-red-600 dark:text-red-400 text-[10px] rounded-lg font-black transition-colors cursor-pointer"
                >
                  Padam Fail
                </button>
              )}
            </div>

            {/* Copy-Paste Text Fallback Area */}
            <div className="space-y-1.5">
              <label className="text-[11px] font-black text-slate-600 dark:text-slate-400 uppercase tracking-wide">
                ATAU TAMPAL NOTAS / KANDUNGAN SYARAHAN (TEKS)
              </label>
              <textarea
                value={aiText}
                onChange={(e) => setAiText(e.target.value)}
                placeholder="Tampal sebarang teks modul kuliah, nota, atau teks silibus Word/PDF yang ingin disusun ke reka bentuk slaid dalam Bahasa Melayu..."
                rows={6}
                className="w-full text-xs font-semibold p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all leading-relaxed"
              />
            </div>

            {/* Error Message bar */}
            {aiError && (
              <div className="p-3 bg-red-100/10 dark:bg-red-950/20 text-red-500 border border-red-500/30 rounded-2xl text-xs font-black flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 flex-shrink-0 text-red-500" />
                <span>{aiError}</span>
              </div>
            )}

            {/* Success message bar */}
            {aiSuccessMessage && (
              <div className="p-3 bg-emerald-100/10 dark:bg-emerald-950/20 text-emerald-500 border border-emerald-500/30 rounded-2xl text-xs font-black flex items-center gap-2">
                <Check className="w-4 h-4 flex-shrink-0 text-emerald-500 animate-bounce" />
                <span>{aiSuccessMessage}</span>
              </div>
            )}

            {/* Generate Action Button */}
            <button
              onClick={handleGenerateWithAI}
              disabled={aiLoading}
              className={`w-full py-4.5 rounded-2xl flex items-center justify-center gap-2 text-xs font-black tracking-tight text-white transition-all cursor-pointer shadow-lg shadow-blue-500/10 ${
                aiLoading 
                  ? 'bg-blue-500 cursor-not-allowed' 
                  : 'bg-blue-600 hover:bg-blue-700 shadow-blue-600/25'
              }`}
            >
              {aiLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin text-white" />
                  Menganalisis Fail & Menjana Slaid Pintar dengan Gemini...
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  Jana Slaid & Infografik Pembelajaran (AI)
                </>
              )}
            </button>
          </div>

          {/* RIGHT: SCHEMATIC GUIDE ABOUT INTEGRATION */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            <div className="bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 p-5 rounded-3xl space-y-4">
              <span className="text-[10px] font-black text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-200/50 dark:border-indigo-900/40 px-2.5 py-1 rounded-full uppercase tracking-wider inline-block">Proses Integrasi AI</span>
              <h4 className="text-xs font-black text-slate-900 dark:text-slate-100 uppercase font-mono">BAGAIMANA INFOGRAFIK DIHASILKAN?</h4>
              
              <ul className="space-y-4 text-[11px] text-slate-600 dark:text-slate-400 font-semibold leading-relaxed">
                <li className="flex gap-2.5 items-start">
                  <span className="w-5 h-5 rounded-full bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold flex items-center justify-center text-[10px] flex-shrink-0">1</span>
                  <div>
                    <span className="font-extrabold text-slate-805 dark:text-slate-200 block">Ekstraksi Unsur</span>
                    Gemini mengenalpasti isi teras, perbezaan konsep, dan fasa bertahap daripada dokumen pensyarah.
                  </div>
                </li>
                <li className="flex gap-2.5 items-start">
                  <span className="w-5 h-5 rounded-full bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold flex items-center justify-center text-[10px] flex-shrink-0">2</span>
                  <div>
                    <span className="font-extrabold text-slate-805 dark:text-slate-200 block">Pemilihan Layout Terbaik</span>
                    Memilih secara automatik layout antara **Grid Point** (ciri-ciri), **Diagram SAMR/Proses** (bertahap), atau **Jadual Komparatif** (Tradisinya vs Digital).
                  </div>
                </li>
                <li className="flex gap-2.5 items-start">
                  <span className="w-5 h-5 rounded-full bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold flex items-center justify-center text-[10px] flex-shrink-0">3</span>
                  <div>
                    <span className="font-extrabold text-slate-805 dark:text-slate-200 block">Jana Kod & Pratinjau</span>
                    Sistem membina model visual pratinjau segera dan memandankan skema modul web dengan kod TypeScript objek draf.
                  </div>
                </li>
              </ul>
            </div>

            <div className="p-4 bg-amber-500/5 border border-amber-300/30 rounded-2xl flex gap-3 items-start">
              <AlertTriangle className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" />
              <div>
                <span className="text-[10px] font-black uppercase text-amber-600 dark:text-amber-400 block mb-0.5">Nota Penting Format Fail</span>
                <p className="text-[10px] leading-relaxed font-bold text-slate-700 dark:text-slate-300">
                  Untuk mengelakkan gangguan, pastikan fail PDF anda bukan fail berbekalkan sekuriti kata laluan (password locked). Bagi fail bertaraf Microsoft Word (.docx), pengguna dinasihatkan menyalin isinya sahaja atau merekodkannya sebagai PDF terlebih dahulu.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* EDIT & PRATINJAU INTERACTIVE FORM VIEW */}
      {activeTab === 'build' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 anim-fade-in">
          {/* LEFT: FORM DESIGNER */}
          <div className="space-y-4">
            <h4 className="text-xs font-black uppercase text-blue-600 dark:text-blue-400 tracking-wider">Tetapan Asas Slaid (Suntingan Manual)</h4>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-[10px] font-bold text-slate-600 dark:text-slate-400 block mb-1">Badge Slaid (Contoh: Slaid 6 / 6)</label>
                <input
                  type="text"
                  value={badge}
                  onChange={(e) => setBadge(e.target.value)}
                  className="w-full text-xs font-bold border border-slate-200 dark:border-slate-800 rounded-xl p-2.5 bg-slate-50 dark:bg-slate-950 text-slate-950 dark:text-slate-100 focus:outline-none focus:ring-1 focus:ring-blue-600"
                />
              </div>
              <div>
                <label className="text-[10px] font-bold text-slate-600 dark:text-slate-400 block mb-1">Layout Slaid</label>
                <select
                  value={visualType}
                  onChange={(e: any) => setVisualType(e.target.value)}
                  className="w-full text-xs font-bold border border-slate-200 dark:border-slate-800 rounded-xl p-2.5 bg-slate-50 dark:bg-slate-950 text-slate-950 dark:text-slate-100 focus:outline-none focus:ring-1 focus:ring-blue-600 cursor-pointer"
                >
                  <option value="grid">Grid Point (Standard)</option>
                  <option value="diagram">Tahap Diagram SAMR / Aliran</option>
                  <option value="compare">Perbandingan (Jadual)</option>
                </select>
              </div>
            </div>

            <div>
              <label className="text-[10px] font-bold text-slate-600 dark:text-slate-400 block mb-1">Tajuk Utama Slaid</label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full text-xs font-bold border border-slate-200 dark:border-slate-800 rounded-xl p-2.5 bg-slate-50 dark:bg-slate-950 text-slate-950 dark:text-slate-100 placeholder-slate-400"
              />
            </div>

            <div>
              <label className="text-[10px] font-bold text-slate-600 dark:text-slate-400 block mb-1">Sub-Tajuk Slaid</label>
              <input
                type="text"
                value={subtitle}
                onChange={(e) => setSubtitle(e.target.value)}
                className="w-full text-xs font-bold border border-slate-200 dark:border-slate-800 rounded-xl p-2.5 bg-slate-50 dark:bg-slate-950 text-slate-950 dark:text-slate-100 placeholder-slate-400"
              />
            </div>

            {/* IF GRID OR DIAGRAM */}
            {(visualType === 'grid' || visualType === 'diagram') && (
              <div className="bg-slate-55/60 dark:bg-slate-955/40 p-4 border border-slate-200 dark:border-slate-800/80 rounded-2xl">
                <h5 className="text-[10px] font-black uppercase text-slate-700 dark:text-slate-300 tracking-wider mb-2 flex items-center justify-between">
                  <span>Bahan Visual ({gridItems.length} Elemen)</span>
                </h5>
                <div className="space-y-2 mb-3 max-h-40 overflow-y-auto">
                  {gridItems.map((item, idx) => (
                    <div key={idx} className="flex items-center justify-between text-xs bg-white dark:bg-slate-950 p-2 rounded-xl border border-slate-100 dark:border-slate-850">
                      <div>
                        <span className="font-extrabold text-blue-600 dark:text-blue-400">{item.title}</span>
                        <p className="text-[10px] text-slate-500 font-bold">{item.desc}</p>
                      </div>
                      <button
                        onClick={() => removeGridItem(idx)}
                        className="text-red-500 p-1 hover:bg-red-50 dark:hover:bg-red-950/30 rounded cursor-pointer transition-colors"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                  {gridItems.length === 0 && (
                    <p className="text-center py-4 text-xs italic text-slate-400 dark:text-slate-500">Sila tambah subpoint dengan borang di bawah.</p>
                  )}
                </div>

                {/* Form to insert item */}
                <div className="grid grid-cols-2 gap-2 mb-2">
                  <input
                    type="text"
                    placeholder="Tajuk sub-poin..."
                    value={newGridTitle}
                    onChange={(e) => setNewGridTitle(e.target.value)}
                    className="text-xs p-2.5 border border-slate-200 dark:border-slate-800 rounded-lg bg-white dark:bg-slate-950 text-slate-950 dark:text-slate-100"
                  />
                  <input
                    type="text"
                    placeholder="Huraian pendek..."
                    value={newGridDesc}
                    onChange={(e) => setNewGridDesc(e.target.value)}
                    className="text-xs p-2.5 border border-slate-200 dark:border-slate-800 rounded-lg bg-white dark:bg-slate-950 text-slate-950 dark:text-slate-100"
                  />
                </div>
                <button
                  onClick={addGridItem}
                  disabled={!newGridTitle || !newGridDesc}
                  className="w-full text-xs font-black bg-blue-600 hover:bg-blue-700 text-white p-2.5 rounded-xl flex items-center justify-center gap-1 cursor-pointer disabled:opacity-50"
                >
                  <Plus className="w-3.5 h-3.5" /> Simpan Poin
                </button>
              </div>
            )}

            {/* IF COMPARE */}
            {visualType === 'compare' && (
              <div className="bg-slate-50 dark:bg-slate-955/40 p-4 border border-indigo-200/50 dark:border-indigo-950/20 rounded-2xl">
                <span className="text-[10px] font-black uppercase text-indigo-700 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950 border border-indigo-200 dark:border-indigo-900/60 px-2.5 py-0.5 rounded-full mb-2 inline-block">Visual Perbandingan</span>
                <p className="text-[11px] text-slate-600 dark:text-slate-450 leading-relaxed font-semibold">
                  Slaid perbandingan akan dipaparkan dalam bentuk jadual baris data secara dinamik mengikut draf pensyarah dalam modul visual di sebelah kanan.
                </p>
              </div>
            )}

            <div>
              <label className="text-[10px] font-bold text-slate-600 dark:text-slate-400 block mb-1 font-mono">PENERANGAN BAHAN KULIAH (TEKSTUAL)</label>
              <textarea
                value={explanation}
                onChange={(e) => setExplanation(e.target.value)}
                rows={3}
                className="w-full text-xs font-semibold border border-slate-200 dark:border-slate-800 rounded-xl p-2.5 bg-slate-50 dark:bg-slate-950 text-slate-100 focus:outline-none focus:ring-1 focus:ring-blue-600 leading-normal"
              />
            </div>

            <div>
              <label className="text-[10px] font-bold text-slate-600 dark:text-slate-400 block mb-1 font-mono">INTISARI MINDA / TAKEAWAY</label>
              <input
                type="text"
                value={takeaway}
                onChange={(e) => setTakeaway(e.target.value)}
                className="w-full text-xs font-semibold border border-slate-200 dark:border-slate-850 rounded-xl p-2.5 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 border-amber-300 dark:border-amber-900"
              />
            </div>
          </div>

          {/* RIGHT: REALTIME RENDER */}
          <div className="space-y-4">
            <h4 className="text-xs font-black uppercase text-emerald-500 tracking-wider">Hasil Reka Slaid (Pratinjau)</h4>

            {/* Mockup Slide Container */}
            <div className="border border-slate-250 dark:border-slate-800 rounded-3xl p-6 bg-[#0B0F19] text-slate-200 shadow-xl space-y-5">
              <div className="flex justify-between items-start">
                <span className="text-[9px] font-black bg-blue-600 text-white px-2.5 py-1 rounded-lg uppercase tracking-wider">
                  {badge || 'DRAF'}
                </span>
                <span className="text-[8px] font-mono font-black text-slate-500 dark:text-slate-450 uppercase tracking-widest bg-slate-900 border border-slate-800 px-2 py-0.5 rounded">
                  PORTAL PRATINJAU SLID
                </span>
              </div>

              <div>
                <h2 className="text-lg font-black tracking-tight text-white leading-tight">{title}</h2>
                <p className="text-[11px] text-blue-400 font-extrabold mt-1">{subtitle}</p>
              </div>

              {/* Grid type mockup */}
              {visualType === 'grid' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pb-2 pt-1">
                  {gridItems.map((item, i) => (
                    <div key={i} className="bg-slate-900/60 p-3.5 rounded-2xl border border-slate-800 text-left hover:border-blue-500/30 transition-all">
                      <div className="flex items-center gap-2 mb-1.5">
                        <span className="bg-blue-600/20 text-blue-400 p-1 rounded-lg text-[9px] font-bold">★</span>
                        <span className="text-xs font-extrabold text-white block">{item.title}</span>
                      </div>
                      <p className="text-[10px] text-slate-450 leading-relaxed font-semibold">{item.desc}</p>
                    </div>
                  ))}
                  {gridItems.length === 0 && (
                    <p className="col-span-2 text-center py-4 text-xs italic text-slate-500">Tiada item diisytiharkan.</p>
                  )}
                </div>
              )}

              {/* Diagram type mockup */}
              {visualType === 'diagram' && (
                <div className="space-y-2.5 pb-2">
                  {gridItems.map((item, i) => (
                    <div key={i} className="flex gap-3 items-center text-xs">
                      <span className="w-6 h-6 bg-blue-600 text-white rounded-xl flex items-center justify-center font-black text-[10px] flex-shrink-0 shadow-lg shadow-blue-500/20">
                        {i + 1}
                      </span>
                      <div className="bg-slate-900/60 p-3 rounded-2xl flex-1 border border-slate-800 hover:border-blue-500/30 transition-all text-left">
                        <span className="font-extrabold text-white">{item.title}</span> 
                        <span className="text-slate-400 mx-2">—</span>
                        <span className="text-[10px] font-bold text-slate-300">{item.desc}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Compare table mockup */}
              {visualType === 'compare' && (
                <div className="overflow-x-auto rounded-2xl border border-slate-800 bg-slate-900/40 pb-1">
                  <table className="w-full text-left text-[10px] divide-y divide-slate-800">
                    <thead className="bg-[#1E293B] text-slate-200">
                      <tr>
                        {compareHeaders.map((h, i) => (
                          <th key={i} className="px-3.5 py-2.5 font-extrabold text-slate-300 font-semibold">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-850">
                      {compareRows.map((row, i) => (
                        <tr key={i} className="hover:bg-slate-900/30 transition-colors">
                          {row.map((cell, c) => (
                            <td key={c} className="px-3.5 py-2 font-bold text-slate-300">{cell}</td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {/* Narrative block */}
              <div className="border-t border-slate-850 pt-3.5 text-left">
                <span className="text-[8px] font-bold text-slate-500 uppercase tracking-widest block mb-1">
                  Penerangan Kuliah (Deraf Syarahan)
                </span>
                <p className="text-[10.5px] text-slate-300 leading-relaxed font-medium">
                  {explanation}
                </p>
              </div>

              {/* Takeaway message layout */}
              <div className="p-3.5 rounded-2xl bg-amber-500/5 border border-amber-900/30 text-left">
                <span className="text-[9px] font-black uppercase text-amber-500 block mb-0.5">
                  INTISARI UTAMA / MINDA KELAS
                </span>
                <p className="text-[10.5px] text-amber-200 leading-relaxed font-black">
                  “ {takeaway} ”
                </p>
              </div>
            </div>

            {/* Note instructions on updating file */}
            <div className="p-4 bg-blue-500/5 border border-blue-200 dark:border-blue-900/40 rounded-xl leading-relaxed text-left">
              <p className="text-[10.5px] text-slate-800 dark:text-slate-300 font-semibold">
                💡 **Cara Guna Slaid Ini:** Salin kod TypeScript dari Tab **Salin Kod** di bahagian atas, kemudian tampalkannya ke dalam fail `src/data/slidesData.ts` di bawah topik pilihan anda.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* RAW SOURCES EXPORT VIEW */}
      {activeTab === 'code' && (
        <div className="space-y-4 anim-fade-in text-left">
          <div className="flex items-center justify-between">
            <span className="text-xs font-black text-slate-900 dark:text-slate-100 uppercase font-mono tracking-wider">
              DRAF EKSPORT OBJEK SlideContent
            </span>
            <button
              onClick={handleCopy}
              className="px-4 py-2 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 rounded-xl text-xs font-black text-slate-800 dark:text-slate-100 flex items-center gap-1.5 cursor-pointer transition-colors"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
              {copied ? 'Telah Disalin!' : 'Salin Kod'}
            </button>
          </div>

          <div className="relative rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800">
            <pre className="p-4 bg-[rgb(11,15,25)] text-emerald-400 font-mono text-[11px] max-h-96 overflow-y-auto leading-relaxed">
              <code>{generatedCode}</code>
            </pre>
          </div>
        </div>
      )}
    </div>
  );
}

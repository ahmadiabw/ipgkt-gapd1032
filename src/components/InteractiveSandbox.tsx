/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Sparkles, 
  Layers, 
  Sliders, 
  Lightbulb, 
  Award, 
  RefreshCw, 
  Check, 
  Zap, 
  ChevronRight, 
  Shield, 
  Gamepad2, 
  Cpu, 
  Eye, 
  Compass, 
  Lock, 
  HelpCircle, 
  CheckCircle, 
  AlertCircle, 
  UserCheck, 
  Heart, 
  Users 
} from 'lucide-react';

interface InteractiveSandboxProps {
  topicId: number;
  darkMode: boolean;
  showToastNotification: (msg: string, type?: 'success' | 'info' | 'warning') => void;
}

export function InteractiveSandbox({ topicId, darkMode, showToastNotification }: InteractiveSandboxProps) {
  
  // ==========================================
  // TOPIC 1: SAMR Slide/Pill State
  // ==========================================
  const [samrState, setSamrState] = useState<'S' | 'A' | 'M' | 'R'>('S');

  // ==========================================
  // TOPIC 2: ISTE Traits Sliders
  // ==========================================
  const [isteScores, setIsteScores] = useState({ creative: 5, ethical: 5, collab: 5 });
  const [isteResult, setIsteResult] = useState({ title: '', desc: '', icon: 'UserCheck' });

  useEffect(() => {
    // Determine dynamic archetype
    const { creative, ethical, collab } = isteScores;
    if (ethical >= 8 && creative < 8) {
      setIsteResult({
        title: "Warganegara Digital Berhemah (Digital Citizen)",
        desc: "Anda mengutamakan keselamatan data peribadi, menghormati hak intelek, dan mempamerkan netiket harmoni di alam siber.",
        icon: "Shield"
      });
    } else if (creative >= 8 && ethical >= 8) {
      setIsteResult({
        title: "Pemimpin Reka Cipta Pintar (Innovative Designer)",
        desc: "Sinergi tinggi antara moral dan kompetensi kreatif. Anda memacu projek penyelesaian masalah yang selamat dan berimpak tinggi.",
        icon: "Sparkles"
      });
    } else if (creative >= 8 && collab < 8) {
      setIsteResult({
        title: "Pemikir Komputasional (Computational Thinker)",
        desc: "Anda mahir meleraikan masalah, mengenal pasti corak, dan menggerakkan siri algoritma canggih menggunakan teknologi.",
        icon: "Cpu"
      });
    } else if (collab >= 8) {
      setIsteResult({
        title: "Kolaborator Global Terbuka (Global Collaborator)",
        desc: "Anda menggunakan peranti pintar bagi merapatkan kefahaman rentas budaya bersama komuniti luar tanpa halangan geografi.",
        icon: "Compass"
      });
    } else {
      setIsteResult({
        title: "Pemelajar Mandiri Berdaya (Empowered Learner)",
        desc: "Anda menetapkan rantaian matlamat belajar secara tersusun, memantau kendiri, dan cekap memilih alatan digital.",
        icon: "UserCheck"
      });
    }
  }, [isteScores]);

  // ==========================================
  // TOPIC 3: Liz Kolb's 3E Lesson Audit
  // ==========================================
  const [auditScores, setAuditScores] = useState({ engage: 5, enhance: 5, extend: 5 });

  const getAuditTotal = () => auditScores.engage + auditScores.enhance + auditScores.extend;
  const getAuditRating = () => {
    const total = getAuditTotal();
    if (total >= 24) return { label: "Standard Gemilang! (Excellent Integration)", color: "text-emerald-600 dark:text-emerald-400 border-emerald-200 bg-emerald-50/30 dark:bg-emerald-950/20" };
    if (total >= 15) return { label: "Standard Mekar (Moderate Integration)", color: "text-blue-600 dark:text-blue-400 border-blue-200 bg-blue-50/30 dark:bg-blue-950/20" };
    return { label: "Standard Tunas (Needs Refinement)", color: "text-amber-600 dark:text-amber-400 border-amber-200 bg-amber-50/30 dark:bg-amber-950/20" };
  };

  // ==========================================
  // TOPIC 4: Formative Quiz Speedrun Game
  // ==========================================
  const [formativeStep, setFormativeStep] = useState<number>(0); // 0: Start, 1: Q1, 2: Q2, 3: Win
  const [formativeScore, setFormativeScore] = useState<number>(0);
  const [formativeLeaderboard, setFormativeLeaderboard] = useState([
    { name: "Pakar Ahmad (IPG)", score: 180 },
    { name: "Siti Cerdik", score: 140 },
    { name: "Siswa Anda", score: 0 }
  ]);

  const runFormativeQuiz = (isCorrect: boolean) => {
    const points = isCorrect ? 100 : 30;
    const newScore = formativeScore + points;
    setFormativeScore(newScore);
    
    // Update active leaderboard
    setFormativeLeaderboard(prev => {
      const updated = prev.map(p => p.name === "Siswa Anda" ? { ...p, score: newScore } : p);
      return updated.sort((a, b) => b.score - a.score);
    });

    if (isCorrect) {
      showToastNotification("Tahniah! +100 Mata Ditambah!", "success");
    } else {
      showToastNotification("+30 Mata Saguhati.", "info");
    }

    setFormativeStep(prev => prev + 1);
  };

  // ==========================================
  // TOPIC 5: Creative Commons License Mixer
  // ==========================================
  const [cc, setCc] = useState({ by: true, nc: false, nd: false, sa: false });

  const getCCString = () => {
    let str = "CC";
    if (cc.by) str += " BY";
    if (cc.nc) str += "-NC";
    if (cc.nd) {
      str += "-ND";
    } else if (cc.sa) {
      str += "-SA";
    }
    return str;
  };

  const getCCPermissions = () => {
    const comm = !cc.nc;
    const remix = !cc.nd;
    const shareAlike = cc.sa && !cc.nd;

    return {
      commercial: comm ? "YA" : "TIDAK",
      modification: remix ? "YA" : "TIDAK",
      republish: "YA (Dengan Atribusi)",
      desc: cc.nd 
        ? "Bahan boleh dikongsi semula secara asal tetapi DILARANG diubah suai."
        : cc.sa 
        ? "Ubah suai dibenarkan, tetapi wajib diterbit dengan lesen serupa."
        : "Ubah suai dibenarkan secara bebas di bawah atribusi."
    };
  };

  // ==========================================
  // TOPIC 6: AR/VR Viewfinder Simulator
  // ==========================================
  const [vrTarget, setVrTarget] = useState<string>('physics');
  const [vrActive, setVrActive] = useState<boolean>(false);

  // ==========================================
  // TOPIC 7: Decomposition Puzzle
  // ==========================================
  const [puzzleState, setPuzzleState] = useState<string[]>([]);
  const [puzzleResolved, setPuzzleResolved] = useState<boolean>(false);
  const [puzzleTries, setPuzzleTries] = useState<number>(0);

  const addPuzzleBlock = (block: string) => {
    if (puzzleState.includes(block)) return;
    const newState = [...puzzleState, block];
    setPuzzleState(newState);

    if (newState.length === 4) {
      const isCorrect = newState[0] === 'Leraian' && 
                        newState[1] === 'Pengecaman Corak' && 
                        newState[2] === 'Peniskalaan' && 
                        newState[3] === 'Algoritma';

      setPuzzleTries(t => t + 1);
      if (isCorrect) {
        setPuzzleResolved(true);
        showToastNotification("Solusi Lengkap! Pemikiran Komputasional anda Cemerlang!", "success");
      } else {
        showToastNotification("Turutan tidak tepat. Sila muat semula dan cuba kembali.", "warning");
      }
    }
  };

  const resetPuzzle = () => {
    setPuzzleState([]);
    setPuzzleResolved(false);
  };

  // ==========================================
  // TOPIC 8: Digital Scenarios Dilemma Court
  // ==========================================
  const [courtStep, setCourtStep] = useState<number>(1);
  const [courtLog, setCourtLog] = useState<Record<number, string>>({});

  const handleCourtVerdict = (step: number, action: 'lapor' | 'abaikan' | 'sokong') => {
    let resultText = '';
    if (step === 1) {
      resultText = action === 'lapor' 
        ? "Langkah Tepat! Phishing diselesaikan dengan mendokumen fail dan lapor Suruhanjaya MCMC (SKMM)." 
        : "Berisiko. Mengabaikan atau menyokong boleh mendedahkan maklumat peranti anda kepada perisian intip.";
    } else if (step === 2) {
      resultText = action === 'lapor' 
        ? "Warganegara Sejati! Buli siber mesti dilaporkan dengan segera bagi membela mangsa dari ancaman psikologi."
        : "Kurang peka. Berdiam diri meningkatkan kekerasan pembuli mengulangi buli maya.";
    } else {
      resultText = action === 'abaikan'
        ? "Betul. Bahan hak cipta dilarang keras cetak rompak; utamakan adaptasi lesen OER Creative Commons."
        : "Langkah kurang telus. Sentiasa utamakan rujukan dari bahan pengarang asal.";
    }

    setCourtLog(prev => ({ ...prev, [step]: resultText }));
    showToastNotification("Keputusan mahkamah siber direkodkan!", "info");
    if (courtStep < 3) {
      setCourtStep(prev => prev + 1);
    }
  };


  return (
    <div className={`rounded-3xl border p-6 ${darkMode ? 'bg-slate-900/40 border-slate-800' : 'bg-slate-50 border-slate-200'} space-y-6 mt-8`}>
      <div className="flex items-center gap-2 mb-2">
        <div className="p-1.5 rounded-lg bg-pink-100 dark:bg-pink-950/40 text-pink-700 dark:text-pink-400">
          <Gamepad2 className="w-4 h-4" />
        </div>
        <div>
          <h3 className="text-sm font-extrabold text-slate-900 dark:text-slate-50">Makmal Eksperimen & Sandbox</h3>
          <p className="text-[10px] text-slate-500">Uji kefahaman konsep anda secara interaktif menggunakan pembuat simulasi digital.</p>
        </div>
      </div>

      {/* ======================================================== */}
      {/* TOPIK 1: Model SAMR Transmuter */}
      {/* ======================================================== */}
      {topicId === 1 && (
        <div className="space-y-4">
          <span className="text-[10px] font-bold tracking-widest text-blue-600 font-mono block uppercase">Digital Transmuter Aktiviti (Model SAMR)</span>
          <p className="text-xs text-slate-600 dark:text-slate-400 font-medium">Klik pada tahap siber untuk melihat bagaimana tugasan biasa bermutasi:</p>
          
          <div className="grid grid-cols-4 gap-2 bg-slate-200/50 dark:bg-slate-950/60 p-1.5 rounded-xl border border-slate-100 dark:border-slate-850">
            {(['S', 'A', 'M', 'R'] as const).map(lev => (
              <button
                key={lev}
                onClick={() => setSamrState(lev)}
                className={`py-2 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                  samrState === lev 
                    ? 'bg-blue-600 text-white shadow-md' 
                    : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-900'
                }`}
              >
                {lev === 'S' && 'S - Substitution'}
                {lev === 'A' && 'A - Augmentation'}
                {lev === 'M' && 'M - Modification'}
                {lev === 'R' && 'R - Redefinition'}
              </button>
            ))}
          </div>

          <div className="p-4 rounded-2xl bg-white dark:bg-slate-950 border border-slate-100 dark:border-slate-800 grid grid-cols-1 sm:grid-cols-3 gap-4 items-center">
            <div className="sm:col-span-2 space-y-1.5">
              <span className="text-[10px] font-bold text-slate-400 uppercase font-mono">
                {samrState === 'S' && "Gantian Terus (Enhancement)"}
                {samrState === 'A' && "Peningkatan Kefungsian (Enhancement)"}
                {samrState === 'M' && "Reka Semula Arahan (Transformation)"}
                {samrState === 'R' && "Hasil Transformasi Mutlak (Transformation)"}
              </span>
              <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                {samrState === 'S' && "Tugasan: Menaip kertas kajian di Microsoft Word sahaja."}
                {samrState === 'A' && "Tugasan: Menaip di Word menggunakan fungsi semak ejaan auto."}
                {samrState === 'M' && "Tugasan: Mengulas esei bersama rakan secara 'real-time' di Google Docs."}
                {samrState === 'R' && "Tugasan: Menerbit esei di blog global dan menerima audio komen pakar luar."}
              </h4>
              <p className="text-[11px] text-slate-500 leading-relaxed font-semibold">
                {samrState === 'S' && "Meningkatkan kepantasan penulisan fizikal tanpa mengubah cara interaksi atau hasil kognitif tugasan asal."}
                {samrState === 'A' && "Teknologi menawarkan sedikit kemudahan tambahan (pembetulan ejaan) yang belum pernah wujud pada era kertas kerja fizikal."}
                {samrState === 'M' && "Perubahan penting dalam proses; pelajar mula berkolaborasi secara siber mendalam merentas sempadan."}
                {samrState === 'R' && "Membuka laluan kepada pencapaian kualitatif yang mustahil dilaksanakan sebelum terciptanya sistem pengkomputeran awan."}
              </p>
            </div>
            <div className="bg-slate-50 dark:bg-slate-900 p-3.5 rounded-xl border border-slate-100 dark:border-slate-800 space-y-1.5 text-center">
              <span className="text-[9px] font-bold text-blue-600 uppercase font-mono block">Pemilihan Alatan Digital</span>
              <span className="text-xs font-bold text-slate-800 dark:text-slate-200">
                {samrState === 'S' && "MS Word / PDF Reader"}
                {samrState === 'A' && "Grammarly / Google Sheets"}
                {samrState === 'M' && "Padlet / Google Slides"}
                {samrState === 'R' && "Canva Web Sites / Flip Video"}
              </span>
            </div>
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* TOPIK 2: ISTE Traits Sliders */}
      {/* ======================================================== */}
      {topicId === 2 && (
        <div className="space-y-4">
          <span className="text-[10px] font-bold tracking-widest text-purple-600 font-mono block uppercase">Penetap Archetype Standard Pelajar (ISTE)</span>
          <p className="text-xs text-slate-600 dark:text-slate-400 font-medium">Ubah suai kebolehan diri anda untuk meramal Profil ISTE anda:</p>

          <div className="space-y-3">
            <div>
              <div className="flex justify-between text-[11px] font-semibold text-slate-600 dark:text-slate-400 mb-1">
                <span>Kreativiti & Inovasi (Creative Design):</span>
                <strong>{isteScores.creative} / 10</strong>
              </div>
              <input
                type="range" min="1" max="10" value={isteScores.creative}
                onChange={e => setIsteScores(prev => ({ ...prev, creative: parseInt(e.target.value) }))}
                className="w-full text-blue-600 h-1 bg-slate-200 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer"
              />
            </div>
            <div>
              <div className="flex justify-between text-[11px] font-semibold text-slate-600 dark:text-slate-400 mb-1">
                <span>Kesedaran Moral & Etika Siber (Digital Ethics):</span>
                <strong>{isteScores.ethical} / 10</strong>
              </div>
              <input
                type="range" min="1" max="10" value={isteScores.ethical}
                onChange={e => setIsteScores(prev => ({ ...prev, ethical: parseInt(e.target.value) }))}
                className="w-full text-blue-600 h-1 bg-slate-200 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer"
              />
            </div>
          </div>

          <div className="p-4 rounded-xl bg-purple-500/10 dark:bg-purple-950/20 border border-purple-200/50 dark:border-purple-900/30 flex gap-3.5 items-start">
            <div className="p-2 rounded-lg bg-purple-500 text-white mt-1">
              {isteResult.icon === 'Shield' && <Shield className="w-5 h-5" />}
              {isteResult.icon === 'Sparkles' && <Sparkles className="w-5 h-5" />}
              {isteResult.icon === 'Cpu' && <Cpu className="w-5 h-5" />}
              {isteResult.icon === 'Compass' && <Compass className="w-5 h-5" />}
              {isteResult.icon === 'UserCheck' && <UserCheck className="w-5 h-5" />}
            </div>
            <div className="space-y-1.5">
              <span className="text-[10px] font-bold text-purple-600 uppercase font-mono">Archetype ISTE Padanan:</span>
              <h4 className="text-xs font-bold text-slate-900 dark:text-slate-100">{isteResult.title}</h4>
              <p className="text-[11px] text-slate-700 dark:text-slate-200 leading-relaxed font-semibold">{isteResult.desc}</p>
            </div>
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* TOPIK 3: Liz Kolb's 3E Lesson Audit */}
      {/* ======================================================== */}
      {topicId === 3 && (
        <div className="space-y-4">
          <span className="text-[10px] font-bold tracking-widest text-emerald-600 font-mono block uppercase">Audit Keberkesanan Reka Bentuk PdP (Model 3E)</span>
          <p className="text-xs text-slate-600 dark:text-slate-400 font-medium">Gunakan meter untuk menguji sama ada aktiviti siber anda melanggar prinsip 3E:</p>

          <div className="space-y-3 p-4 rounded-2xl bg-white dark:bg-slate-950 border border-slate-100 dark:border-slate-850">
            <div>
              <div className="flex justify-between text-[10px] font-semibold text-slate-500 mb-0.5">
                <span>Engage (Menarik fokus aktif terus tanpa bising hiasan siber):</span>
                <strong>{auditScores.engage} / 10</strong>
              </div>
              <input
                type="range" min="1" max="10" value={auditScores.engage}
                onChange={e => setAuditScores(prev => ({ ...prev, engage: parseInt(e.target.value) }))}
                className="w-full text-emerald-600 h-1 bg-slate-200 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer"
              />
            </div>
            <div>
              <div className="flex justify-between text-[10px] font-semibold text-slate-500 mb-0.5">
                <span>Enhance (Membantu memahami konsep abstrak sukar dibayangkan):</span>
                <strong>{auditScores.enhance} / 10</strong>
              </div>
              <input
                type="range" min="1" max="10" value={auditScores.enhance}
                onChange={e => setAuditScores(prev => ({ ...prev, enhance: parseInt(e.target.value) }))}
                className="w-full text-emerald-600 h-1 bg-slate-200 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer"
              />
            </div>
            <div>
              <div className="flex justify-between text-[10px] font-semibold text-slate-500 mb-0.5">
                <span>Extend (Menghubungkan amalan dengan kehidupan harian global):</span>
                <strong>{auditScores.extend} / 10</strong>
              </div>
              <input
                type="range" min="1" max="10" value={auditScores.extend}
                onChange={e => setAuditScores(prev => ({ ...prev, extend: parseInt(e.target.value) }))}
                className="w-full text-emerald-600 h-1 bg-slate-200 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer"
              />
            </div>
          </div>

          <div className={`p-4 rounded-xl border ${getAuditRating().color} flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3.5`}>
            <div className="space-y-1">
              <span className="text-[10px] font-bold font-mono uppercase tracking-wider block">Keputusan Audit Keberkesanan:</span>
              <h4 className="text-xs font-extrabold">{getAuditRating().label}</h4>
              <p className="text-[11px] leading-relaxed max-w-lg font-semibold">
                {getAuditTotal() >= 24 
                  ? "Sempurna! Reka bentuk bersepadu yang memenuhi kriteria pengupayaan murid melampaui waktu kelas fizikal."
                  : getAuditTotal() >= 15 
                  ? "Sederhana. Anda dinasihati menambah baik pemetaan elemen 'Extend' agar murid dapat berinteraksi dengan pakar industri luar."
                  : "Lemah. Fikir kembali kesesuaian perkakas digital; jangan gunakan peranti pintar sekadar perhiasan bilik darjah."}
              </p>
            </div>
            <div className="p-3 bg-white dark:bg-slate-900 border rounded-xl text-center self-stretch sm:self-center flex flex-col justify-center">
              <span className="text-[9px] font-bold text-slate-400 uppercase">Jumlah Skor</span>
              <strong className="text-lg font-extrabold text-slate-900 dark:text-slate-50">{getAuditTotal()} / 30</strong>
            </div>
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* TOPIK 4: Formative Quiz Speedrun Game */}
      {/* ======================================================== */}
      {topicId === 4 && (
        <div className="space-y-4">
          <span className="text-[10px] font-bold tracking-widest text-amber-600 font-mono block uppercase">Simulasi Pentaksiran Formatif (Quiz Speedrun)</span>
          
          {formativeStep === 0 && (
            <div className="p-5 text-center bg-white dark:bg-slate-950 rounded-2xl border border-slate-100 dark:border-slate-850 space-y-3">
              <h4 className="text-xs font-bold text-slate-800 dark:text-slate-100">Bilik Ujian Formatif Maya Aktif</h4>
              <p className="text-[11px] text-slate-500 leading-relaxed font-semibold">Alami bagaimana data masa nyata disiasat semasa aktiviti siber kelas:</p>
              <button
                onClick={() => setFormativeStep(1)}
                className="px-4 py-2 text-xs font-bold text-white bg-amber-600 hover:bg-amber-700 rounded-xl cursor-pointer"
              >
                Mula Sesi Speedrun
              </button>
            </div>
          )}

          {formativeStep === 1 && (
            <div className="p-4 bg-white dark:bg-slate-950 rounded-2xl border border-slate-100 dark:border-slate-850 space-y-3">
              <div className="flex justify-between text-[9px] font-mono font-bold text-slate-400">
                <span>Soalan 1 / 2</span>
                <span className="text-amber-500">Masa Berjalan</span>
              </div>
              <h4 className="text-xs font-extrabold text-slate-900 dark:text-slate-100">Antara berikut, yang manakah merupakan pentaksiran formatif alternatif berasaskan suara video?</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <button 
                  onClick={() => runFormativeQuiz(true)}
                  className="p-3 text-[11px] font-semibold text-left border rounded-xl hover:bg-slate-50 dark:hover:bg-slate-900 cursor-pointer"
                >
                  🟢 Flip (Asal: Flipgrid, menyokong ulasan suara visual)
                </button>
                <button 
                  onClick={() => runFormativeQuiz(false)}
                  className="p-3 text-[11px] font-semibold text-left border rounded-xl hover:bg-slate-50 dark:hover:bg-slate-900 cursor-pointer"
                >
                  🔴 Kertas peperiksaan tradisi lisan offline
                </button>
              </div>
            </div>
          )}

          {formativeStep === 2 && (
            <div className="p-4 bg-white dark:bg-slate-950 rounded-2xl border border-slate-100 dark:border-slate-850 space-y-3">
              <div className="flex justify-between text-[9px] font-mono font-bold text-slate-400">
                <span>Soalan 2 / 2</span>
                <span className="text-amber-500">Masa Berjalan</span>
              </div>
              <h4 className="text-xs font-extrabold text-slate-900 dark:text-slate-100">Mengapakah ganjaran gamifikasi (seperti bintang / lencana) berkesan menambah minat murid?</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <button 
                  onClick={() => runFormativeQuiz(true)}
                  className="p-3 text-[11px] font-semibold text-left border rounded-xl hover:bg-slate-50 dark:hover:bg-slate-900 cursor-pointer"
                >
                  🟢 Merangsang dopamine intrinsik persaingan sihat
                </button>
                <button 
                  onClick={() => runFormativeQuiz(false)}
                  className="p-3 text-[11px] font-semibold text-left border rounded-xl hover:bg-slate-50 dark:hover:bg-slate-900 cursor-pointer"
                >
                  🔴 Memaksa murid belajar secara tekanan kebimbangan
                </button>
              </div>
            </div>
          )}

          {formativeStep === 3 && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-center">
              <div className="p-5 sm:col-span-2 text-center bg-emerald-500/10 border border-emerald-200 rounded-2xl space-y-3">
                <h4 className="text-xs font-bold text-emerald-700 dark:text-emerald-400 flex items-center justify-center gap-1">
                  <Award className="w-4 h-4" /> Ujian Selesai! Anda Berjaya.
                </h4>
                <p className="text-lg font-black text-slate-900 dark:text-slate-50">Mata Anda: {formativeScore} Pts</p>
                <button
                  onClick={() => { setFormativeStep(0); setFormativeScore(0); }}
                  className="px-3.5 py-1.5 text-[10px] font-bold text-white bg-emerald-600 rounded-lg cursor-pointer"
                >
                  Cuba Sekali Lagi
                </button>
              </div>

              <div className="p-4 bg-white dark:bg-slate-950 border rounded-2xl space-y-2">
                <span className="text-[9px] font-bold text-slate-400 block uppercase">Papan Kedudukan (Leaderboard)</span>
                <div className="divide-y divide-slate-200">
                  {formativeLeaderboard.map((item, i) => (
                    <div key={i} className="flex justify-between py-1.5 text-xs">
                      <span className="font-semibold text-slate-700 dark:text-slate-300">
                        {i + 1}. {item.name}
                      </span>
                      <strong className="text-slate-900 dark:text-slate-100">{item.score} Pts</strong>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ======================================================== */}
      {/* TOPIK 5: Creative Commons License Mixer */}
      {/* ======================================================== */}
      {topicId === 5 && (
        <div className="space-y-4">
          <span className="text-[10px] font-bold tracking-widest text-indigo-600 font-mono block uppercase">OER Creative Commons License Mixer</span>
          <p className="text-xs text-slate-600 dark:text-slate-400 font-medium">Aktifkan parameter untuk mengasingkan hak undang-undang lesen OER anda:</p>

          <div className="grid grid-cols-2 gap-3 p-4 rounded-2xl bg-white dark:bg-slate-950 border border-slate-100 dark:border-slate-850">
            <label className="flex items-center gap-2 cursor-pointer text-xs font-semibold">
              <input type="checkbox" checked={cc.by} disabled className="rounded text-indigo-600" />
              <span>Attribution (BY - Mandatori)</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer text-xs font-semibold">
              <input type="checkbox" checked={cc.nc} onChange={e => setCc(prev => ({ ...prev, nc: e.target.checked }))} className="rounded text-indigo-600" />
              <span>Non-Commercial (NC)</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer text-xs font-semibold">
              <input type="checkbox" checked={cc.nd} onChange={e => setCc(prev => ({ ...prev, nd: e.target.checked, sa: e.target.checked ? false : prev.sa }))} className="rounded text-indigo-600" />
              <span>No Derivatives (ND)</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer text-xs font-semibold">
              <input type="checkbox" checked={cc.sa} disabled={cc.nd} onChange={e => setCc(prev => ({ ...prev, sa: e.target.checked }))} className="rounded text-indigo-600" />
              <span className={cc.nd ? 'text-slate-350 cursor-not-allowed' : ''}>Share Alike (SA)</span>
            </label>
          </div>

          <div className="p-4 rounded-xl bg-indigo-500/10 dark:bg-indigo-950/20 border border-indigo-200/50 dark:border-indigo-900/30 grid grid-cols-1 sm:grid-cols-3 gap-4 items-center">
            <div className="sm:col-span-2 space-y-1">
              <span className="text-[9px] font-bold text-indigo-600 font-mono block uppercase">Sintaks Lesen Terhasil:</span>
              <h4 className="text-sm font-extrabold text-indigo-700 dark:text-indigo-400">{getCCString()}</h4>
              <p className="text-[11px] leading-relaxed text-slate-500 dark:text-slate-400 font-semibold">{getCCPermissions().desc}</p>
            </div>
            <div className="p-3 bg-white dark:bg-slate-900 rounded-xl space-y-1 border text-center">
              <span className="text-[8px] font-bold text-slate-400 block uppercase">Keizinan Komersial?</span>
              <strong className={`text-xs ${cc.nc ? 'text-rose-600' : 'text-emerald-600'}`}>{getCCPermissions().commercial}</strong>
              <span className="text-[8px] font-bold text-slate-400 block uppercase mt-1">Boleh Ubahsuai?</span>
              <strong className={`text-xs ${cc.nd ? 'text-rose-600' : 'text-emerald-600'}`}>{getCCPermissions().modification}</strong>
            </div>
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* TOPIK 6: AR/VR Viewfinder Simulator */}
      {/* ======================================================== */}
      {topicId === 6 && (
        <div className="space-y-4">
          <span className="text-[10px] font-bold tracking-widest text-rose-600 font-mono block uppercase">Viewfinder Imersif Portal (AR/VR Simulator)</span>
          <p className="text-xs text-slate-600 dark:text-slate-400 font-medium">Pilih sasaran maya di bawah demi memulakan penyelidikan hologram imersif:</p>

          <div className="flex gap-2 bg-slate-100 dark:bg-slate-950 p-1.5 border rounded-xl">
            {['physics', 'anatomy', 'iot'].map(t => (
              <button
                key={t}
                onClick={() => { setVrTarget(t); setVrActive(false); }}
                className={`flex-1 py-1 px-3 text-[11px] font-bold rounded-lg transition-all cursor-pointer ${
                  vrTarget === t 
                    ? 'bg-rose-600 text-white shadow-sm' 
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-900 hover:scale-[1.03] transition-transform duration-150'
                }`}
              >
                {t === 'physics' && "Sistem Suria (Space AR)"}
                {t === 'anatomy' && "Jantung Manusia (Sains 3D)"}
                {t === 'iot' && "Penderia IoT (Smart Hijau)"}
              </button>
            ))}
          </div>

          <div className="relative rounded-2xl bg-slate-950 h-50 border border-slate-800 flex items-center justify-center overflow-hidden">
            {/* Viewfinder scanner overlays */}
            <div className="absolute inset-4 border border-rose-500/20 rounded-xl pointer-events-none flex items-center justify-center">
              <div className="w-10 h-10 border border-dashed border-rose-500/40 rounded-full animate-spin" />
            </div>
            <div className="absolute top-2 left-3 text-[9px] font-mono text-emerald-500">
              [TELEMETRY MONITOR: {vrActive ? "ACTIVE" : "STANDBY"}]
            </div>

            {vrActive ? (
              <div className="text-center space-y-2 z-10 px-4">
                <h4 className="text-sm font-black font-mono tracking-wider text-rose-500 uppercase">
                  {vrTarget === 'physics' && "● Menjejak: Marikh & Musytari Orbit"}
                  {vrTarget === 'anatomy' && "● Menjejak: Ventrikel Kiri & Injap Aorta"}
                  {vrTarget === 'iot' && "● Menjejak: Node Penderia Kelembapan 03"}
                </h4>
                <p className="text-[11px] leading-relaxed text-slate-300 max-w-md mx-auto">
                  {vrTarget === 'physics' && "Kadar Kelajuan: 24.07 km/s. Simulasi putaran zarah disahkan sepadan data d3 astrofizik."}
                  {vrTarget === 'anatomy' && "Kadar Denyutan: 72 BPM. Keadaan visual injap mengembang secara normal."}
                  {vrTarget === 'iot' && "Kelembapan Tanah: 42% (Normal). Menghantar isyarat air automatik melalui Arduino."}
                </p>
                <button
                  onClick={() => setVrActive(false)}
                  className="px-3 py-1 bg-slate-900 hover:bg-slate-800 text-white rounded-lg border border-slate-700 text-[10px] font-bold cursor-pointer"
                >
                  Tutup Sesi Scanner
                </button>
              </div>
            ) : (
              <div className="text-center space-y-3 z-10">
                <span className="text-[10px] text-slate-400 font-mono tracking-wider font-extrabold">Hologram Sedia Dipancarkan...</span>
                <button
                  onClick={() => setVrActive(true)}
                  className="px-4 py-2 text-xs font-bold text-white bg-rose-600 hover:bg-rose-700 rounded-xl flex items-center gap-1.5 mx-auto cursor-pointer"
                >
                  <Eye className="w-4 h-4" /> Lancarkan Simulasi AR Lens
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* TOPIK 7: Decomposition Puzzle */}
      {/* ======================================================== */}
      {topicId === 7 && (
        <div className="space-y-4">
          <span className="text-[10px] font-bold tracking-widest text-teal-600 font-mono block uppercase">Papan Susun Puzzle Pemikiran Komputasional (CT)</span>
          <p className="text-xs text-slate-600 dark:text-slate-400 font-medium">Susun turutan empat fasa CT bagi menyelesaikan masalah besar:</p>

          {puzzleResolved ? (
            <div className="p-5 text-center bg-emerald-500/10 border-2 border-dashed border-emerald-300/60 rounded-2xl space-y-2">
              <span className="text-sm font-bold text-emerald-700 flex items-center justify-center gap-1">
                ✓ Solusi Masalah Lengkap!
              </span>
              <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed max-w-md mx-auto">
                Anda mahir menstruktur isu: <strong>Leraian</strong> ➔ <strong>Pengecaman Corak</strong> ➔ <strong>Peniskalaan</strong> ➔ <strong>Algoritma</strong>. Cuba selesaikan amali ini di sekolah tanpa menggunakan peranti (CS Unplugged).
              </p>
              <button 
                onClick={resetPuzzle}
                className="px-4 py-1.5 text-xs text-white bg-emerald-600 hover:bg-emerald-700 rounded-lg cursor-pointer"
              >
                Uji Kembali
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              <div className="flex gap-1.5 overflow-x-auto py-1">
                {['Leraian', 'Pengecaman Corak', 'Peniskalaan', 'Algoritma'].map(block => (
                  <button
                    key={block}
                    onClick={() => addPuzzleBlock(block)}
                    disabled={puzzleState.includes(block)}
                    className={`px-3 py-2 text-[10px] sm:text-xs font-bold rounded-lg border transition-all flex-shrink-0 cursor-pointer ${
                      puzzleState.includes(block)
                        ? 'opacity-40 bg-slate-100 text-slate-400 border-slate-200 cursor-not-allowed'
                        : 'bg-white text-slate-800 border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    + Letak: {block}
                  </button>
                ))}
              </div>

              <div className="p-4 rounded-xl border border-dashed bg-slate-100/50 dark:bg-slate-950/40 text-center min-h-16 flex items-center justify-center flex-wrap gap-2">
                {puzzleState.length === 0 ? (
                  <span className="text-xs text-slate-400 font-medium">Turutan Anda Masih Kosong. Klik Blok Di Atas.</span>
                ) : (
                  <div className="flex items-center gap-2 flex-wrap">
                    {puzzleState.map((b, i) => (
                      <React.Fragment key={i}>
                        <span className="px-3 py-1.5 text-xs font-bold text-white bg-teal-600 rounded-lg shadow-sm">
                          {b}
                        </span>
                        {i < 3 && <span className="text-slate-400 font-bold">➔</span>}
                      </React.Fragment>
                    ))}
                  </div>
                )}
              </div>

              {puzzleState.length > 0 && (
                <button
                  onClick={resetPuzzle}
                  className="text-xs text-rose-600 font-semibold hover:underline block cursor-pointer"
                >
                  Padam & Bersihkan Papan
                </button>
              )}
            </div>
          )}
        </div>
      )}

      {/* ======================================================== */}
      {/* TOPIK 8: Digital Scenarios Dilemma Court */}
      {/* ======================================================== */}
      {topicId === 8 && (
        <div className="space-y-4">
          <span className="text-[10px] font-bold tracking-widest text-rose-600 font-mono block uppercase">Tribunal Dilemma Kewarganegaraan Digital</span>
          <p className="text-xs text-slate-600 dark:text-slate-400 font-medium">Pilih tindakan undang-undang atau etika berdasarkan cabaran siber harian:</p>

          <div className="p-4 rounded-2xl bg-white dark:bg-slate-950 border border-slate-200 space-y-3">
            {courtStep === 1 && (
              <div className="space-y-3">
                <span className="text-[9px] font-bold text-slate-400 uppercase font-mono">Kes 1: Menerima Mesej Phishing SMS</span>
                <h4 className="text-xs font-bold text-slate-900 dark:text-slate-100">
                  Seseorang yang mengaku pegawai bank menghantar mesej mendesak anda menekan pautan bagi menyelaraskan rekod akaun. Apakah tindakan anda?
                </h4>
                <div className="flex flex-wrap gap-2">
                  <button onClick={() => handleCourtVerdict(1, 'lapor')} className="px-3 py-1.5 text-[10px] font-bold text-white bg-blue-600 hover:bg-blue-700 rounded-lg cursor-pointer">
                    Lapor ke MCMC
                  </button>
                  <button onClick={() => handleCourtVerdict(1, 'abaikan')} className="px-3 py-1.5 text-[10px] font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg cursor-pointer">
                    Abaikan SMS
                  </button>
                </div>
              </div>
            )}

            {courtStep === 2 && (
              <div className="space-y-3">
                <span className="text-[9px] font-bold text-slate-400 uppercase font-mono">Kes 2: Mengesan Gejala Buli Siber</span>
                <h4 className="text-xs font-bold text-slate-900 dark:text-slate-100">
                  Rakan kelas anda dihujani dengan ratusan mesej cacian hiasan toksik di profil Instagram. Apakah peranan warganegara digital anda?
                </h4>
                <div className="flex flex-wrap gap-2">
                  <button onClick={() => handleCourtVerdict(2, 'lapor')} className="px-3 py-1.5 text-[10px] font-bold text-white bg-blue-600 hover:bg-blue-700 rounded-lg cursor-pointer">
                    Lapor & Bantu Simpan Bukti
                  </button>
                  <button onClick={() => handleCourtVerdict(2, 'abaikan')} className="px-3 py-1.5 text-[10px] font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg cursor-pointer">
                    Tutup Skrin / Abaikan
                  </button>
                </div>
              </div>
            )}

            {courtStep === 3 && (
              <div className="space-y-3">
                <span className="text-[9px] font-bold text-slate-400 uppercase font-mono">Kes 3: Isu Hakcipta Penulisan Blok Akademik</span>
                <h4 className="text-xs font-bold text-slate-900 dark:text-slate-100">
                  Anda memerlukan fail ilustrasi bagi modul tugasan. Anda menjumpai bahan premium hak cipta bertanda komersial dilarang salin terus. Apakah langkah terbaik?
                </h4>
                <div className="flex flex-wrap gap-2">
                  <button onClick={() => handleCourtVerdict(3, 'abaikan')} className="px-3 py-1.5 text-[10px] font-bold text-white bg-blue-600 hover:bg-blue-700 rounded-lg cursor-pointer">
                    Cari Alternatif CC OER
                  </button>
                  <button onClick={() => handleCourtVerdict(3, 'sokong')} className="px-3 py-1.5 text-[10px] font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg cursor-pointer">
                    Guna secara senyap
                  </button>
                </div>
              </div>
            )}

            {Object.keys(courtLog).length > 0 && (
              <div className="mt-3 border-t border-slate-100 pt-3 space-y-1.5">
                <span className="text-[9px] font-bold text-blue-600 uppercase font-mono block">Log Keputusan Pendidik:</span>
                {Object.entries(courtLog).map(([stepKey, val]) => (
                  <p key={stepKey} className="text-[11px] leading-relaxed text-slate-600 dark:text-slate-350 font-medium">
                    🔍 Kes {stepKey}: {val}
                  </p>
                ))}
              </div>
            )}

            {courtStep === 3 && Object.keys(courtLog).length === 3 && (
              <button
                onClick={() => { setCourtStep(1); setCourtLog({}); }}
                className="mt-2 text-xs font-bold text-rose-600 hover:underline cursor-pointer"
              >
                Mulakan Sesi Siasatan Baru
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

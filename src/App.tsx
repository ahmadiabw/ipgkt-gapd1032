/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BookOpen, 
  Award, 
  Download, 
  Home, 
  Users, 
  CheckCircle, 
  Search, 
  Moon, 
  Sun, 
  ArrowUp, 
  FileText, 
  Layers, 
  Video, 
  MessageSquare, 
  HelpCircle, 
  Check, 
  ExternalLink, 
  Clock, 
  ChevronDown, 
  ChevronUp, 
  Printer, 
  Copy, 
  ListChecks, 
  RefreshCw,
  AlertCircle,
  TrendingUp,
  Flame,
  ChevronRight,
  ChevronLeft,
  BookMarked,
  Sparkles,
  Globe,
  Sliders,
  Lightbulb,
  Gamepad2,
  Lock,
  Shield,
  Play,
  Compass,
  Eye,
  Heart,
  Smile,
  MessageCircle,
  PenTool,
  Cpu,
  Network,
  UserCheck,
  Zap,
  RotateCw,
  Laptop,
  Smartphone,
  Anchor,
  Plus
} from 'lucide-react';
import { courseInfo, topicsData, downloadResources, academicReferences } from './data/courseData';
import { TopicData, StudentProgress, Flashcard } from './types';
import { topicsSlidesData } from './data/slidesData';
import { LectureSlides } from './components/LectureSlides';
import { InteractiveSandbox } from './components/InteractiveSandbox';
import { CustomCursor } from './components/CustomCursor';
import { FluidBackground } from './components/FluidBackground';
import { HeaderPortal } from './components/HeaderPortal';
import { FooterPortal } from './components/FooterPortal';
import { MainMenu } from './components/MainMenu';

import { DashboardTab } from './components/tabs/DashboardTab';
import { CourseInfoTab } from './components/tabs/CourseInfoTab';
import { ModulesTab } from './components/tabs/ModulesTab';
import { NF2FTab } from './components/tabs/NF2FTab';
import { TutorialTab } from './components/tabs/TutorialTab';
import { AssessmentTab } from './components/tabs/AssessmentTab';
import { DownloadsTab } from './components/tabs/DownloadsTab';
import { ReferencesTab } from './components/tabs/ReferencesTab';
import { InteractiveEditor } from './components/editor/InteractiveEditor';

export default function App() {
  // --- DYNAMIC CMS STATES ---
  const [courseInfoState, setCourseInfoState] = useState(() => {
    try {
      const saved = localStorage.getItem('gapd1032_course_info');
      return saved ? JSON.parse(saved) : courseInfo;
    } catch(e) {
      return courseInfo;
    }
  });

  const [topicsDataState, setTopicsDataState] = useState(() => {
    try {
      const saved = localStorage.getItem('gapd1032_topics_data');
      return saved ? JSON.parse(saved) : topicsData;
    } catch(e) {
      return topicsData;
    }
  });

  const [downloadResourcesState, setDownloadResourcesState] = useState(() => {
    try {
      const saved = localStorage.getItem('gapd1032_download_resources');
      return saved ? JSON.parse(saved) : downloadResources;
    } catch(e) {
      return downloadResources;
    }
  });

  const [academicReferencesState, setAcademicReferencesState] = useState(() => {
    try {
      const saved = localStorage.getItem('gapd1032_academic_references');
      return saved ? JSON.parse(saved) : academicReferences;
    } catch(e) {
      return academicReferences;
    }
  });

  const [topicsSlidesDataState, setTopicsSlidesDataState] = useState(() => {
    try {
      const saved = localStorage.getItem('gapd1032_topics_slides_data');
      return saved ? JSON.parse(saved) : topicsSlidesData;
    } catch(e) {
      return topicsSlidesData;
    }
  });

  // Theme state
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    const saved = localStorage.getItem('gapd1032_dark_mode');
    return saved === 'true';
  });

  // Lecturer custom name state
  const [lecturerName, setLecturerName] = useState<string>(() => {
    return localStorage.getItem('gapd1032_lecturer_name') || courseInfoState.lecturer;
  });

  // Current active view
  const [currentTab, setCurrentTab] = useState<string>('home');
  
  // Selected topic for Modules view (Defaults to Topic 1)
  const [selectedTopicId, setSelectedTopicId] = useState<number>(1);
  
  // Selected topic for NF2F view (Defaults to Topic 1)
  const [nf2fTopicId, setNf2fTopicId] = useState<number>(1);

  // Selected topic for Tutorial view (Defaults to Topic 1)
  const [tutorialTopicId, setTutorialTopicId] = useState<number>(1);

  // Collapsible sidebar state (Desktop initially expanded, mobile collapsed)
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(true);

  // Search state
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [searchResults, setSearchResults] = useState<{ topicId: number; title: string; snippet: string; type: string }[]>([]);
  const [isSearching, setIsSearching] = useState<boolean>(false);

  // Student progress state
  const [progress, setProgress] = useState<StudentProgress>(() => {
    const saved = localStorage.getItem('gapd1032_progress');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        // Fallback below
      }
    }
    return {
      completedTopics: [],
      completedQuizzes: {},
      completedNf2f: {},
      completedTutorials: {},
      readingProgress: {}
    };
  });

  // Active quiz state
  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({}); // questionIndex -> selectedOptionIndex
  const [quizSubmitted, setQuizSubmitted] = useState<boolean>(false);
  const [quizScore, setQuizScore] = useState<number | null>(null);
  const [activeQuizQuestionIndex, setActiveQuizQuestionIndex] = useState<number>(0);

  // Active flashcard flip states
  const [flippedCards, setFlippedCards] = useState<Record<number, boolean>>({});

  // Collapsed accordion notes state
  const [expandedNotes, setExpandedNotes] = useState<Record<number, boolean>>({ 0: true });

  // Accordion FAQ states
  const [expandedFaq, setExpandedFaq] = useState<Record<number, boolean>>({});

  // Interactive Answer Guide status for Tutorials
  const [showAnswerGuide, setShowAnswerGuide] = useState<Record<number, boolean>>({});

  // Mock Toast notification
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'info' | 'warning' } | null>(null);

  // Back to Top button visibility
  const [showBackToTop, setShowBackToTop] = useState<boolean>(false);

  // Inner sub-tab within learning modules (slides | notes | quizzes)
  const [moduleSubTab, setModuleSubTab] = useState<'slides' | 'notes' | 'quizzes'>('slides');
  // Current active slide index (0 to 4)
  const [currentSlideIndex, setCurrentSlideIndex] = useState<number>(0);
  // Personal video/learning notepad entries
  const [notebookNotes, setNotebookNotes] = useState<Record<number, string>>(() => {
    const saved = localStorage.getItem('gapd1032_notebook_notes');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        // Fallback
      }
    }
    return {};
  });

  const saveNotebookNotes = (topicId: number, text: string) => {
    const updated = { ...notebookNotes, [topicId]: text };
    setNotebookNotes(updated);
    localStorage.setItem('gapd1032_notebook_notes', JSON.stringify(updated));
  };

  // Interactive Sandbox Topic-Specific States
  const [samrLevel, setSamrLevel] = useState<'S' | 'A' | 'M' | 'R'>('S');
  const [isteScores, setIsteScores] = useState({ creative: 5, ethical: 5, collab: 5 });
  const [auditScores, setAuditScores] = useState({ engage: 5, enhance: 5, extend: 5 });
  const [formativeStep, setFormativeStep] = useState<number>(0);
  const [formativeAnswers, setFormativeAnswers] = useState<Record<number, number>>({});
  const [ccLicence, setCcLicence] = useState({ by: true, nc: false, nd: false, sa: false });
  const [vrTarget, setVrTarget] = useState<string>('space');
  const [vrActive, setVrActive] = useState<boolean>(false);
  const [puzzleBlocks, setPuzzleBlocks] = useState<string[]>(['Algorithm', 'Decomposition', 'Abstraction', 'Pattern']);
  const [puzzleResolved, setPuzzleResolved] = useState<boolean>(false);
  const [puzzleFeedback, setPuzzleFeedback] = useState<string>('');
  const [citizenshipCase, setCitizenshipCase] = useState<number>(1);
  const [citizenshipScores, setCitizenshipScores] = useState<Record<number, string>>({});

  // Smart Q&A input and chat responses
  const [chatInquiry, setChatInquiry] = useState<string>('');
  const [chatAnswer, setChatAnswer] = useState<string | null>(null);

  // Save Progress Helper
  const saveProgress = (newProgress: StudentProgress) => {
    setProgress(newProgress);
    localStorage.setItem('gapd1032_progress', JSON.stringify(newProgress));
  };

  // Trigger Toast Notification Helper
  const showToastNotification = (message: string, type: 'success' | 'info' | 'warning' = 'success') => {
    setToast({ message, type });
    setTimeout(() => {
      setToast(null);
    }, 4000);
  };

  // Toggle Dark Mode
  useEffect(() => {
    localStorage.setItem('gapd1032_dark_mode', String(darkMode));
    const rootClass = document.documentElement.classList;
    if (darkMode) {
      rootClass.add('dark');
    } else {
      rootClass.remove('dark');
    }
  }, [darkMode]);

  // Monitor Scroll for Back to Top
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowBackToTop(true);
      } else {
        setShowBackToTop(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Sync quiz answers reset when changing topics
  useEffect(() => {
    setQuizAnswers({});
    setQuizSubmitted(false);
    setQuizScore(null);
    setFlippedCards({});
    // Autocollapse questions except first
    setExpandedNotes({ 0: true });
    setCurrentSlideIndex(0);
    setActiveQuizQuestionIndex(0);
    setModuleSubTab('slides');

    // Reset Sandbox states
    setSamrLevel('S');
    setIsteScores({ creative: 5, ethical: 5, collab: 5 });
    setAuditScores({ engage: 5, enhance: 5, extend: 5 });
    setFormativeStep(0);
    setFormativeAnswers({});
    setCcLicence({ by: true, nc: false, nd: false, sa: false });
    setVrTarget('space');
    setVrActive(false);
    setPuzzleBlocks(['Algorithm', 'Decomposition', 'Abstraction', 'Pattern']);
    setPuzzleResolved(false);
    setPuzzleFeedback('');
    setCitizenshipCase(1);
    setCitizenshipScores({});
  }, [selectedTopicId]);

  // Handle Search Queries
  useEffect(() => {
    if (!searchQuery.trim()) {
      setSearchResults([]);
      setIsSearching(false);
      return;
    }

    setIsSearching(true);
    const query = searchQuery.toLowerCase();
    const results: { topicId: number; title: string; snippet: string; type: string }[] = [];

    // Search inside Topics
    topicsDataState.forEach((topic) => {
      if (topic.title.toLowerCase().includes(query)) {
        results.push({
          topicId: topic.id,
          title: topic.title,
          snippet: `Topik ${topic.id}: ${topic.synopsis}`,
          type: 'Topik Kurikulum'
        });
      }

      // Inside outcomes
      topic.outcomes.forEach((out) => {
        if (out.toLowerCase().includes(query)) {
          results.push({
            topicId: topic.id,
            title: topic.title,
            snippet: `Hasil Pembelajaran: "...${out}..."`,
            type: 'Silibus CLO'
          });
        }
      });

      // Inside sub-notes
      topic.notes.forEach((note) => {
        if (note.title.toLowerCase().includes(query) || note.content.toLowerCase().includes(query)) {
          const idx = note.content.toLowerCase().indexOf(query);
          const start = Math.max(0, idx - 40);
          const end = Math.min(note.content.length, idx + 60);
          results.push({
            topicId: topic.id,
            title: `${topic.title} -> ${note.title}`,
            snippet: `Kandungan Nota: "...${note.content.substring(start, end).replace(/\n/g, ' ')}..."`,
            type: 'Nota Kuliah'
          });
        }
      });

      // Inside FAQs
      topic.faqs.forEach((faq) => {
        if (faq.question.toLowerCase().includes(query) || faq.answer.toLowerCase().includes(query)) {
          results.push({
            topicId: topic.id,
            title: `Soalan Lazim: ${faq.question}`,
            snippet: faq.answer.length > 80 ? `${faq.answer.substring(0, 80)}...` : faq.answer,
            type: 'Soalan & Jawapan'
          });
        }
      });
    });

    setSearchResults(results.slice(0, 6));
  }, [searchQuery]);

  // Print Active Notes Helper
  const handlePrintNotes = (topic: TopicData) => {
    const printContent = document.getElementById(`print-section-${topic.id}`);
    if (printContent) {
      const originalContent = document.body.innerHTML;
      const htmlToPrint = `
        <html>
          <head>
            <title>Nota Kuliah - ${topic.title}</title>
            <style>
              body { font-family: 'Inter', sans-serif; padding: 40px; color: #1e293b; background: white; }
              h1 { color: #0f172a; border-bottom: 2px solid #e2e8f0; padding-bottom: 10px; font-size: 24px; }
              h2 { font-size: 18px; color: #2563eb; margin-top: 30px; }
              p { line-height: 1.6; white-space: pre-line; }
              .header { text-align: center; margin-bottom: 40px; }
              .metadata { font-size: 12px; color: #64748b; margin-top: 5px; }
            </style>
          </head>
          <body>
            <div class="header">
              <h1>GAMBARAN KULIAH: ${topic.title}</h1>
              <div class="metadata">Kod Kursus: GAPD1032 Asas Pembelajaran Digital | IPG Malaysia</div>
            </div>
            ${printContent.innerHTML}
          </body>
        </html>
      `;
      const win = window.open('', '_blank');
      if (win) {
        win.document.open();
        win.document.write(htmlToPrint);
        win.document.close();
        win.focus();
        setTimeout(() => {
          win.print();
          win.close();
        }, 500);
      } else {
        showToastNotification("Gagal memanggil fungsi cetak. Sila benarkan popup tetingkap.", "warning");
      }
    }
  };

  // Copy Notes Helper
  const handleCopyNotes = (topicTitle: string, noteTitle: string, text: string) => {
    navigator.clipboard.writeText(`--- NOTA KULIAH GAPD1032 ---\nTopik: ${topicTitle}\nSubtopik: ${noteTitle}\n\n${text}\n\nSumber: Portal e-Pembelajaran GAPD1032 IPG.`);
    showToastNotification(`Nota bagi "${noteTitle}" berjaya disalin ke pengapit papan (clipboard)!`, 'success');
  };

  // Reset progress tracker
  const handleResetProgress = () => {
    if (confirm("Adakah anda pasti mahu merestart semula semua progres pembelajaran dan skor kuiz di portal ini?")) {
      const resetState = {
        completedTopics: [],
        completedQuizzes: {},
        completedNf2f: {},
        completedTutorials: {},
        readingProgress: {}
      };
      saveProgress(resetState);
      showToastNotification("Semua skor progres dan rekod pengajian anda telah dikembalikan ke sifar.", "info");
    }
  };

  // Complete a Topic Toggle
  const handleToggleTopicCompletion = (id: number) => {
    const isCompleted = progress.completedTopics.includes(id);
    let updatedCompleted = [...progress.completedTopics];
    if (isCompleted) {
      updatedCompleted = updatedCompleted.filter(val => val !== id);
      showToastNotification(`Topik ${id} ditandakan sebagai belum lengkap.`, 'info');
    } else {
      updatedCompleted.push(id);
      showToastNotification(`Syabas! Anda berjaya melengkapkan pengajian Topik ${id}! 🎉`, 'success');
    }
    saveProgress({
      ...progress,
      completedTopics: updatedCompleted
    });
  };

  // Submit Active Quiz
  const handleSubmitQuiz = (topic: TopicData) => {
    const qCount = topic.quiz.length;
    let correct = 0;
    for (let i = 0; i < qCount; i++) {
      if (quizAnswers[i] === topic.quiz[i].correctAnswerIndex) {
        correct++;
      }
    }
    const scorePct = Math.round((correct / qCount) * 100);
    setQuizScore(scorePct);
    setQuizSubmitted(true);

    // Save score in progress
    const updatedQuizzes = { ...progress.completedQuizzes, [topic.id]: scorePct };
    // Automatically mark topic as completed if perfect or passed (>70%)
    let updatedCompleted = [...progress.completedTopics];
    if (scorePct >= 50 && !updatedCompleted.includes(topic.id)) {
      updatedCompleted.push(topic.id);
    }

    saveProgress({
      ...progress,
      completedQuizzes: updatedQuizzes,
      completedTopics: updatedCompleted
    });

    if (scorePct === 100) {
      showToastNotification(`Hebat! Skor Sempurna 100% dicapai bagi Kuiz Topik ${topic.id}! 🏅`, 'success');
    } else if (scorePct >= 50) {
      showToastNotification(`Tahniah, anda lulus Kuiz Topik ${topic.id} dengan skor ${scorePct}%! Code CLO dicapai.`, 'success');
    } else {
      showToastNotification(`Skor anda: ${scorePct}%. Sila ulang bimbingan nota untuk lulus semula kuiz ini.`, 'warning');
    }
  };

  // Complete Guided Activity Toggle
  const handleToggleNf2fCompletion = (topicId: number) => {
    const isDone = !!progress.completedNf2f[topicId];
    const updatedNf2f = { ...progress.completedNf2f, [topicId]: !isDone };
    saveProgress({
      ...progress,
      completedNf2f: updatedNf2f
    });
    if (!isDone) {
      showToastNotification(`Aktiviti Guided NF2F Topik ${topicId} disahkan lengkap! Jam SLT dicatat.`, 'success');
    }
  };

  // Submit Tutorial Form Simulation
  const handleToggleTutorialCompletion = (topicId: number) => {
    const isSubmitted = !!progress.completedTutorials[topicId];
    const updatedTutorials = { ...progress.completedTutorials, [topicId]: !isSubmitted };
    saveProgress({
      ...progress,
      completedTutorials: updatedTutorials
    });
    if (!isSubmitted) {
      showToastNotification(`Tutorial Lembaran Tugasan ${topicId} berjaya dihantar ke sistem semakan pensyarah! 📨`, 'success');
    }
  };

  // Smart Q&A Search Assistant Response Builder (Interactive Cikgu Digital)
  const handleAskCikgu = () => {
    if (!chatInquiry.trim()) return;
    const cleanInquiry = chatInquiry.toLowerCase();
    let bestMatch: { noteTitle: string; content: string; topicId: number; title: string } | null = null;
    let highestScore = 0;

    // Scan all topics for relevance
    topicsDataState.forEach((topic) => {
      topic.notes.forEach((note) => {
        const words = cleanInquiry.split(' ');
        let matchScore = 0;
        words.forEach(word => {
          if (word.length > 3) {
            if (note.title.toLowerCase().includes(word)) matchScore += 10;
            if (note.content.toLowerCase().includes(word)) matchScore += 2;
            if (topic.title.toLowerCase().includes(word)) matchScore += 5;
          }
        });

        if (matchScore > highestScore) {
          highestScore = matchScore;
          bestMatch = {
            noteTitle: note.title,
            content: note.content,
            topicId: topic.id,
            title: topic.title
          };
        }
      });
    });

    if (highestScore > 3 && bestMatch) {
      const match = bestMatch as any;
      setChatAnswer(`**Penjelasan Akademik (Topik ${match.topicId}: ${match.noteTitle}):**\n\n${match.content.substring(0, 450)}...\n\n_Untuk membaca lebih lanjut, sila layari modul pembekalan pengajian di **Topik ${match.topicId}**._`);
      showToastNotification("Keputusan perbincangan pintar dijumpai!", 'success');
    } else {
      // General fallback based on educational terms
      if (cleanInquiry.includes('slt') || cleanInquiry.includes('jam')) {
        setChatAnswer(`**Panduan Jam Pembelajaran Pelajar (SLT):**\n\nJumlah SLT keseluruhan kursus GAPD1032 ialah **81 Jam**. Ia dibahagikan kepada 19 jam Kuliah Fizikal, 5 jam Online Synchronous, 12 jam e-learning Asynchronous, dan baki jam ditugaskan untuk tutorial serta pengerjaan pentaksiran seperti Penulisan Reflektif dan Projek PdP Bermakna.`);
      } else if (cleanInquiry.includes('mcmc') || cleanInquiry.includes('akta') || cleanInquiry.includes('undang')) {
        setChatAnswer(`**Rujukan Undang-undang Siber:**\n\nDi siber Malaysia, Seksyen 233 Akta Komunikasi dan Multimedia 1998 merupakan peruntukan utama yang mengawal selia penyalahgunaan rangkaian internet termasuk sebarang cubaan pembulian siber, pengedaran visual palsu atau lucah, dan pencemaran nama baik.`);
      } else if (cleanInquiry.includes('clo') || cleanInquiry.includes('hasil pembelajaran')) {
        setChatAnswer(`**Hasil Pembelajaran Kursus (CLO):**\n\nKursus GAPD1032 mempunyai **3 hasil pembelajaran utama**:\n- CLO1: Menerangkan konsep teknologi pendidikan & sumber digital.\n- CLO2: Mengaplikasi teknologi digital untuk PdPc bermakna.\n- CLO3: Merumus pola data menyelesaikan isu kewarganegaraan digital.`);
      } else {
        setChatAnswer(`**Jawapan Cikgu Digital:**\n\nSila gunakan kata kunci akademik khusus seperti "TPACK", "SAMR", "6C", "Pelajar ISTE", "Kewarganegaraan Digital", "IoT", "OER", atau "Computational Thinking" untuk membolehkan sistem pangkalan data kursus menjana respons berinformasi tinggi.`);
      }
      showToastNotification("Panduan am dijawab oleh pembantu.", 'info');
    }
  };

  // Progress Calculations
  const calculatedProgressPct = (() => {
    // 8 topics completion + 8 quizzes + 8 nf2f + 8 tutorials
    const totalItems = 32;
    const completedTCount = progress.completedTopics.length;
    const completedQCount = Object.keys(progress.completedQuizzes).length;
    const completedNCount = Object.keys(progress.completedNf2f).filter(k => progress.completedNf2f[Number(k)]).length;
    const completedTutCount = Object.keys(progress.completedTutorials).filter(k => progress.completedTutorials[Number(k)]).length;
    
    const score = completedTCount + completedQCount + completedNCount + completedTutCount;
    return Math.round((score / totalItems) * 100);
  })();

  return (
    <div className={`min-h-screen font-sans transition-colors duration-300 ${darkMode ? 'bg-[#0B0F19] text-slate-100' : 'bg-[#F8FAFC] text-slate-800'}`}>
      
      {/* Interactive custom helper components */}
      <CustomCursor />
      <FluidBackground darkMode={darkMode} />
      
      {/* Toast Notification */}
      <AnimatePresence>
        {toast && (
          <motion.div 
            initial={{ opacity: 0, y: -40, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.9 }}
            className="fixed top-20 right-4 z-50 max-w-sm"
          >
            <div className={`shadow-xl px-4 py-3 rounded-xl border flex items-center gap-3 transition-colors ${
              toast.type === 'success' 
              ? 'bg-emerald-50 text-emerald-900 border-emerald-200 dark:bg-emerald-950 dark:text-emerald-50 dark:border-emerald-800'
              : toast.type === 'warning'
              ? 'bg-amber-50 text-amber-900 border-amber-200 dark:bg-amber-950 dark:text-amber-50 dark:border-amber-800'
              : 'bg-blue-50 text-blue-900 border-blue-200 dark:bg-blue-950 dark:text-blue-50 dark:border-blue-800'
            }`}>
              <CheckCircle className={`w-5 h-5 flex-shrink-0 ${toast.type === 'success' ? 'text-emerald-500' : 'text-amber-500'}`} />
              <p className="text-xs font-semibold leading-relaxed font-sans">{toast.message}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Header Sticky */}
      <HeaderPortal 
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
        courseCode={courseInfoState.code}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        searchResults={searchResults}
        onSelectResult={(topicId, title) => {
          setSelectedTopicId(topicId);
          setNf2fTopicId(topicId);
          setTutorialTopicId(topicId);
          setCurrentTab('modules');
          setSearchQuery('');
          showToastNotification(`Dilencetkan ke ${title}`);
        }}
        calculatedProgressPct={calculatedProgressPct}
        handleResetProgress={handleResetProgress}
      />

      {/* Main Container Layout */}
      <div className="flex">
        {/* SIDE BAR NAVIGATION */}
        <MainMenu 
          currentTab={currentTab}
          setCurrentTab={setCurrentTab}
          sidebarOpen={sidebarOpen}
          setSidebarOpen={setSidebarOpen}
          darkMode={darkMode}
          calculatedProgressPct={calculatedProgressPct}
          lecturerName={lecturerName}
          setLecturerName={setLecturerName}
          onSelectLecturer={() => {
            showToastNotification(
              `E-mel: ${lecturerName || "Dr. Ahmadi"} (ahmadi.sugi@moe-dl.edu.my) | Bilik Kolej: Aras 2, Bilik 24.`
            );
          }}
        />

        {/* WORKSPACE AREA */}
        <main className={`flex-1 min-h-screen transition-all duration-302 pb-16 ${
          sidebarOpen ? 'pl-0 sm:pl-[240px]' : 'pl-0 sm:pl-16'
        } ${darkMode ? 'bg-[#090D16]' : 'bg-[#F8FAFC]'}`}>
          
          {/* Scroll progress on top of view tabs */}
          <div className="h-1 bg-slate-200 dark:bg-slate-850 w-full sticky top-[61px] z-30">
            <div 
              className="h-1 bg-gradient-to-r from-blue-500 to-emerald-500 transition-all duration-300"
              style={{ width: `${calculatedProgressPct}%` }}
            ></div>
          </div>

          {/* Breadcrumbs Banner */}
          <div className={`px-4 sm:px-6 md:px-8 py-3 border-b text-[11px] font-semibold text-slate-400 dark:text-slate-500 flex items-center gap-2 ${
            darkMode ? 'bg-slate-950 border-slate-900' : 'bg-slate-100/50 border-slate-200'
          }`}>
            <span>PORTAL GAPD1032</span>
            <ChevronRight className="w-3 h-3" />
            <span className="uppercase text-blue-600 dark:text-blue-400 font-mono tracking-wider">{currentTab}</span>
          </div>

          {/* Main workspace cards depending on tab status */}
          <div className={`p-4 sm:p-6 md:p-8 mx-auto w-full transition-all duration-300 ${
            currentTab === 'modules' && moduleSubTab === 'slides' 
              ? 'max-w-[1550px]' 
              : 'max-w-7xl'
          }`}>
            <AnimatePresence mode="wait">
              <motion.div
                key={currentTab}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.25 }}
              >
                
                {/* 1. HOME TAB */}
                {currentTab === 'home' && (
                  <DashboardTab 
                    darkMode={darkMode}
                    progress={progress}
                    calculatedProgressPct={calculatedProgressPct}
                    chatInquiry={chatInquiry}
                    setChatInquiry={setChatInquiry}
                    chatAnswer={chatAnswer}
                    setChatAnswer={setChatAnswer}
                    handleAskCikgu={handleAskCikgu}
                    setCurrentTab={setCurrentTab}
                    showToastNotification={showToastNotification}
                    courseInfo={courseInfoState}
                  />
                )}

                {/* 2. COURSE INFO TAB */}
                {currentTab === 'course' && (
                  <CourseInfoTab 
                    darkMode={darkMode}
                    setSelectedTopicId={setSelectedTopicId}
                    setCurrentTab={setCurrentTab}
                  />
                )}

                {/* 3. LECTURE NOTES & SLIDES MODULES */}
                {currentTab === 'modules' && (
                  <ModulesTab 
                    darkMode={darkMode}
                    selectedTopicId={selectedTopicId}
                    setSelectedTopicId={setSelectedTopicId}
                    moduleSubTab={moduleSubTab}
                    setModuleSubTab={setModuleSubTab}
                    progress={progress}
                    saveProgress={saveProgress}
                    currentSlideIndex={currentSlideIndex}
                    setCurrentSlideIndex={setCurrentSlideIndex}
                    notebookNotes={notebookNotes}
                    saveNotebookNotes={saveNotebookNotes}
                    expandedNotes={expandedNotes}
                    setExpandedNotes={setExpandedNotes}
                    flippedCards={flippedCards}
                    setFlippedCards={setFlippedCards}
                    expandedFaq={expandedFaq}
                    setExpandedFaq={setExpandedFaq}
                    activeQuizQuestionIndex={activeQuizQuestionIndex}
                    setActiveQuizQuestionIndex={setActiveQuizQuestionIndex}
                    quizAnswers={quizAnswers}
                    setQuizAnswers={setQuizAnswers}
                    quizSubmitted={quizSubmitted}
                    setQuizSubmitted={setQuizSubmitted}
                    quizScore={quizScore}
                    setQuizScore={setQuizScore}
                    showToastNotification={showToastNotification}
                  />
                )}

                {/* 4. NF2F GUIDED LEARNING TAB */}
                {currentTab === 'nf2f' && (
                  <NF2FTab 
                    darkMode={darkMode}
                    nf2fTopicId={nf2fTopicId}
                    setNf2fTopicId={setNf2fTopicId}
                    progress={progress}
                    handleToggleNf2fCompletion={handleToggleNf2fCompletion}
                    showToastNotification={showToastNotification}
                  />
                )}

                {/* 5. TUTORIAL TAB */}
                {currentTab === 'tutorial' && (
                  <TutorialTab 
                    darkMode={darkMode}
                    tutorialTopicId={tutorialTopicId}
                    setTutorialTopicId={setTutorialTopicId}
                    progress={progress}
                    handleToggleTutorialCompletion={handleToggleTutorialCompletion}
                    showAnswerGuide={showAnswerGuide}
                    setShowAnswerGuide={setShowAnswerGuide}
                    showToastNotification={showToastNotification}
                  />
                )}

                {/* 6. ASSESSMENT TAB */}
                {currentTab === 'assessment' && (
                  <AssessmentTab darkMode={darkMode} />
                )}

                {/* 7. DOWNLOAD CENTRE TAB */}
                {currentTab === 'downloads' && (
                  <DownloadsTab 
                    darkMode={darkMode}
                    showToastNotification={showToastNotification}
                  />
                )}

                {/* 8. REFERENCES TAB */}
                {currentTab === 'references' && (
                  <ReferencesTab darkMode={darkMode} />
                )}

                {/* 9. STUDIO PENGURUS CMS TAB */}
                {currentTab === 'editor' && (
                  <InteractiveEditor 
                    darkMode={darkMode}
                    courseInfoState={courseInfoState}
                    setCourseInfoState={setCourseInfoState}
                    topicsDataState={topicsDataState}
                    setTopicsDataState={setTopicsDataState}
                    downloadResourcesState={downloadResourcesState}
                    setDownloadResourcesState={setDownloadResourcesState}
                    academicReferencesState={academicReferencesState}
                    setAcademicReferencesState={setAcademicReferencesState}
                    topicsSlidesDataState={topicsSlidesDataState}
                    setTopicsSlidesDataState={setTopicsSlidesDataState}
                    showToastNotification={showToastNotification}
                  />
                )}

              </motion.div>
            </AnimatePresence>
          </div>
          
          {/* Footer Area */}
          <FooterPortal 
            darkMode={darkMode}
            courseCode={courseInfoState.code}
            courseName={courseInfoState.name}
            onNavigate={(tab) => setCurrentTab(tab)}
          />

        </main>
      </div>

      {/* Back to Top Floating Button */}
      {showBackToTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-6 right-6 z-50 p-3 bg-blue-600 hover:bg-blue-700 text-white rounded-full shadow-2xl hover:scale-105 transition-all animate-bounce cursor-pointer"
          title="Back to Top"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}

    </div>
  );
}

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface VideoChapter {
  time: string;
  pM: number; // Minit/Saat untuk simulasi pintasan
  label: string;
}

export interface TopicVideoConfig {
  topicId: number;
  topicTitle: string;
  videoUrl: string;
  videoTitle: string;
  chapters: VideoChapter[];
}

/**
 * ==============================================================================
 * 🎥 HUB KONFIGURASI VIDEO & NOTA (TOPIK 1 HINGGA TOPIK 8)
 * ==============================================================================
 * 
 * Sila tukar atau masukkan pautan (link) video YouTube di dalam parameter `videoUrl` di bawah.
 * 
 * ℹ️ PANDUAN MENGGUNAKAN PAUTAN YOUTUBE:
 * 1. Layari video YouTube pilihan anda di web.
 * 2. Klik butang "Share" -> "Embed".
 * 3. Ambil pautan di dalam atribut `src` (contoh: https://www.youtube.com/embed/c7S8283L0).
 * 4. Gantikan nilai `videoUrl` di bawah dengan pautan embed tersebut.
 * 
 * Anda juga boleh mengubah suai:
 * - `videoTitle`: Tajuk video yang dipaparkan.
 * - `chapters`: Pintasan masa (chapters/timestamps) bagi video tersebut.
 */
export const videoConfigList: TopicVideoConfig[] = [
  {
    topicId: 1,
    topicTitle: "Topik 1: Pengenalan Kepada Konsep Pembelajaran Digital",
    // 👇 UPDATE LINK VIDEO TOPIK 1 DI SINI:
    videoUrl: "https://www.youtube.com/embed/fCgVAs-eoxs",
    videoTitle: "Model Integrasi Teknologi TPACK & SAMR",
    chapters: [
      { time: "0:15", pM: 15, label: "Hala Tuju DPD" },
      { time: "1:45", pM: 105, label: "Kerangka SAMR" },
      { time: "3:10", pM: 190, label: "Teka TPACK" }
    ]
  },
  {
    topicId: 2,
    topicTitle: "Topik 2: Pengenalan Kepada Peranan Pelajar Era Digital",
    // 👇 UPDATE LINK VIDEO TOPIK 2 DI SINI:
    videoUrl: "https://www.youtube.com/embed/S2GfV-A7L_0",
    videoTitle: "Pelajar Era Digital & Standard ISTE",
    chapters: [
      { time: "0:10", pM: 10, label: "Standard ISTE" },
      { time: "2:00", pM: 120, label: "Profil Pelajar" },
      { time: "4:05", pM: 245, label: "Model SLS" }
    ]
  },
  {
    topicId: 3,
    topicTitle: "Topik 3: Pengenalan Kepada Peranan Guru Era Digital",
    // 👇 UPDATE LINK VIDEO TOPIK 3 DI SINI:
    videoUrl: "https://www.youtube.com/embed/5K9I_Rsk-vE",
    videoTitle: "Michael Fullan - Deep Learning & 6Cs",
    chapters: [
      { time: "0:10", pM: 10, label: "Piawaian Guru" },
      { time: "1:35", pM: 95, label: "Kerangka 6C" },
      { time: "3:20", pM: 200, label: "Liz Kolb 3E" }
    ]
  },
  {
    topicId: 4,
    topicTitle: "Topik 4: Teknologi dan Sumber Digital untuk Aktiviti Pembelajaran Bermakna",
    // 👇 UPDATE LINK VIDEO TOPIK 4 DI SINI:
    videoUrl: "https://www.youtube.com/embed/SgT_5C6Qx_c",
    videoTitle: "Teknologi Pendidikan & PdPc Berkesan",
    chapters: [
      { time: "0:20", pM: 20, label: "PdPc Aktif" },
      { time: "2:15", pM: 135, label: "Portfolio Digital" },
      { time: "3:45", pM: 225, label: "Disiplin Alat" }
    ]
  },
  {
    topicId: 5,
    topicTitle: "Topik 5: Pengenalan Pemanfaatan Pengurusan Pembelajaran Dalam Talian",
    // 👇 UPDATE LINK VIDEO TOPIK 5 DI SINI:
    videoUrl: "https://www.youtube.com/embed/jZzSg9Dsn_Y",
    videoTitle: "Evolution of LMS: From E-Learning to MOOCs",
    chapters: [
      { time: "0:15", pM: 15, label: "Platform LMS" },
      { time: "1:40", pM: 100, label: "Memahami OER" },
      { time: "3:15", pM: 195, label: "Kunci CC" }
    ]
  },
  {
    topicId: 6,
    topicTitle: "Topik 6: Pengenalan Pemanfaatan Teknologi Digital Dalam Talian",
    // 👇 UPDATE LINK VIDEO TOPIK 6 DI SINI:
    videoUrl: "https://www.youtube.com/embed/mG67H4P8Iyk",
    videoTitle: "Augmented Reality and Virtual Reality in School Education",
    chapters: [
      { time: "0:10", pM: 10, label: "Gamifikasi" },
      { time: "1:50", pM: 110, label: "Bilik AR & VR" },
      { time: "3:30", pM: 210, label: "STEM & IoT" }
    ]
  },
  {
    topicId: 7,
    topicTitle: "Topik 7: Pengenalan Kepada Asas Pemikiran Komputasional",
    // 👇 UPDATE LINK VIDEO TOPIK 7 DI SINI:
    videoUrl: "https://www.youtube.com/embed/mUXo-S7_S-4",
    videoTitle: "What is Computational Thinking?",
    chapters: [
      { time: "0:15", pM: 15, label: "Asas Kemahiran" },
      { time: "1:55", pM: 115, label: "Leraian & Corak" },
      { time: "3:40", pM: 220, label: "CS Unplugged" }
    ]
  },
  {
    topicId: 8,
    topicTitle: "Topik 8: Pengenalan Kepada Kewarganegaraan Digital",
    // 👇 UPDATE LINK VIDEO TOPIK 8 DI SINI:
    videoUrl: "https://www.youtube.com/embed/fCgVAs-eoxs", // Gantikan jika ada video berlainan
    videoTitle: "Introduction to Digital Citizenship",
    chapters: [
      { time: "0:20", pM: 20, label: "Warganegara" },
      { time: "2:05", pM: 125, label: "Jejak Siber" },
      { time: "3:50", pM: 230, label: "Akta 588" }
    ]
  }
];

/**
 * Membantu mendapatkan konfigurasi video berdasarkan ID topik.
 */
export function getVideoConfigForTopic(topicId: number): TopicVideoConfig {
  const config = videoConfigList.find(c => c.topicId === topicId);
  if (config) return config;
  
  // Default fallback
  return {
    topicId,
    topicTitle: `Topik ${topicId}`,
    videoUrl: "https://www.youtube.com/embed/fCgVAs-eoxs",
    videoTitle: "Video Pengenalan",
    chapters: []
  };
}

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { TopicData } from '../types';

export const courseInfo = {
  code: "GAPD1032",
  name: "Asas Pembelajaran Digital",
  classification: "Elektif (Terbuka/Bebas)",
  synopsis: `Kursus ini berfokus kepada pengenalan pembelajaran digital, peranan pelajar era digital, peranan guru era digital, teknologi dan sumber digital untuk aktiviti pembelajaran bermakna, pemanfaatan pengurusan pembelajaran dalam talian, pemanfaatan teknologi digital dalam talian, konsep pemikiran komputasional dan kewarganegaraan digital. Pelajar juga akan memperolehi pengetahuan mengenai konsep pembelajaran dan pemanfaatan digital secara bermakna berdasarkan alat serta sumber digital terkini menggunakan pendekatan penyelesaian masalah untuk pengajaran dan pembelajaran.`,
  synopsisEnglish: `This course introduces students to the introduction of digital learning, the role of digital era students, the role of digital era teachers, technology and digital resources for meaningful learning activities, the use of online learning management, the use of online digital technology, the concept of computational thinking and digital citizenship. Students will also gain knowledge on the concept of digital learning and utilization in a meaningful way based on the latest digital tools and resources using problem-solving approaches for teaching and learning.`,
  lecturer: "Cik Rohaida Abdul Manap",
  semester: "Semester 2",
  credit: 2,
  slt: 81,
  clos: [
    {
      code: "CLO1",
      statement: "Menerangkan konsep teknologi dan sumber digital serta peranan guru dan pelajar berkaitan pembelajaran bermakna. (C2, HP1)",
      domain: "Cognitive (C2), MQF HP1 (Pengetahuan & Kefahaman)"
    },
    {
      code: "CLO2",
      statement: "Mengaplikasi teknologi dan sumber digital untuk aktiviti pengajaran dan pembelajaran bermakna. (C3, A2, HP2, HP6, KKG1, KMD2)",
      domain: "Cognitive (C3), Affective (A2), MQF HP2 (Kemahiran Praktikal), HP6 (Kemahiran Digital), KKG1, KMD2"
    },
    {
      code: "CLO3",
      statement: "Merumus pola data untuk menyelesaikan isu kewarganegaraan digital dalam konteks pembelajaran bermakna. (C5, A4, HP2, HP11, KKG2, KEP12)",
      domain: "Cognitive (C5), Affective (A4), MQF HP2 (Sains Sosial), HP11 (Etika & Profesion), KKG2, KEP12"
    }
  ],
  plos: [
    { code: "PLO1", name: "Pengetahuan & Kefahaman", desc: "Menerangkan teori dan asas pendidikan digital." },
    { code: "PLO2", name: "Kemahiran Praktikal", desc: "Menggunakan pelbagai alatan digital secara langsung dalam PdP." },
    { code: "PLO6", name: "Kemahiran Digital & Teknologi", desc: "Mengurus sistem pembelajaran berasaskan awan, LMS, dan aplikasi web." },
    { code: "PLO11", name: "Etika, Profesionalisme & Nilai", desc: "Mempraktikkan kewarganegaraan digital berhemah dan mematuhi undang-undang siber." }
  ],
  assessments: [
    { method: "Ujian Kuiz/Bertulis (Continuous)", percentage: 20, sltHours: 3, details: "Ujian bertulis secara objektif atau kuiz interaktif berkenaan teori pembelajaran bermakna dan standard ISTE (3 jam SLT)." },
    { method: "Penyediaan Projek PdP Bermakna", percentage: 50, sltHours: 8, details: "Membangunkan bahan PdP digital bermakna menggunakan tools terkini berserta rancangan integrasi teknologi (8 jam SLT)." },
    { method: "Penulisan Reflektif (1000 perkataan)", percentage: 30, sltHours: 5, details: "Menulis refleksi kritis berkaitan isu kewarganegaraan digital dan amalan etika dalam siber (5 jam SLT)." }
  ],
  weeklySchedule: [
    { week: "Minggu 1", topicId: 1, details: "Konsep asas teknologi & sumber digital, Dasar Pembelajaran Digital." },
    { week: "Minggu 2", topicId: 2, details: "Piawaian Pelajar ISTE & Model Pembelajaran Pelajar." },
    { week: "Minggu 3", topicId: 3, details: "Piawaian Guru ISTE, Deep Learning (6C) & Reka Bentuk 3E & 3R." },
    { week: "Minggu 4", topicId: 4, details: "Teknologi & sumber digital untuk PdPc, inovasi & pentaksiran digital." },
    { week: "Minggu 5", topicId: 5, details: "Pemantapan LMS (e/m/u-learning, MOOC) & OER/DLO." },
    { week: "Minggu 6", topicId: 6, details: "Gamification, Teknologi Disruptive, Immersive (AR/VR), IoT & STEM." },
    { week: "Minggu 7", topicId: 7, details: "Asas Pemikiran Komputasional (Decomposition, Pattern Recognition, dll)." },
    { week: "Minggu 8", topicId: 8, details: "Kewarganegaraan Digital, Netiket, Cyber Security & Undang-undang siber." }
  ]
};

export const topicsData: TopicData[] = [
  {
    id: 1,
    title: "Pengenalan Kepada Konsep Pembelajaran Digital",
    synopsis: "Memahami takrifan asas teknologi pendidikan, ekosistem sumber digital, serta model-model integrasi teknologi yang membentuk landasan pengajaran dan pembelajaran (PdP) abad ke-21.",
    outcomes: [
      "Menjelaskan konsep teknologi pendidikan dan membezakan antara perkakasan, perisian, serta sumber digital.",
      "Menggambarkan model-model integrasi teknologi seperti SAMR dan TPACK dalam konteks bilik darjah.",
      "Menganalisis kepentingan Dasar Pembelajaran Digital (DPD) Malaysia dalam transformasi pendidikan kebangsaan."
    ],
    videoUrl: "https://www.youtube.com/embed/fCgVAs-eoxs",
    videoTitle: "Model Integrasi Teknologi TPACK & SAMR",
    notes: [
      {
        title: "1. Konsep Teknologi dan Sumber Digital",
        content: `Teknologi pembelajaran digital merangkumi gabungan kaedah pedagogi terkini dengan alat digital bagi mewujudkan persekitaran pembelajaran yang dinamik. Ia bukan sahaja melibatkan penggunaan gajet fizikal (seperti komputer riba, tablet, dan papan pintar) tetapi juga ekosistem perisian, platform awan, dan sumber digital (seperti e-buku, simulasi interaktif, dan video pendidikan). \n\nSumber digital boleh diklasifikasikan kepada tiga jenis utama:\n- Sumber Kandungan (Content Resources): e-Book, artikel, jurnal, pangkalan data digital.\n- Alatan Kolaboratif (Collaborative Tools): Google Workspace, Padlet, Jamboard.\n- Alatan Pentaksiran (Assessment Tools): Kahoot, Quizizz, Google Forms.\n\nIntegrasi yang berkesan memastikan pelajar beralih daripada pengguna pasif kepada pencipta kandungan yang aktif.`
      },
      {
        title: "2. Model Integrasi Teknologi Digital (SAMR & TPACK)",
        content: `Dua kerangka kerja utama digunakan bagi menilai tahap integrasi teknologi dalam bilik darjah:\n\na) Kerangka SAMR (Dr. Ruben Puentedura):\n- Substitution: Teknologi bertindak sebagai pengganti terus alat tradisional tanpa perubahan fungsi (contoh: menulis ulasan menggunakan Google Docs berbanding pensel dan kertas).\n- Augmentation: Teknologi bertindak sebagai pengganti dengan peningkatan fungsi (contoh: menggunakan ciri semakan ejaan dan kamus terbina dalam Google Docs).\n- Modification: Membolehkan reka bentuk semula tugasan secara signifikan (contoh: berkongsi dokumen di Google Docs untuk maklum balas rakan sebaya secara langsung).\n- Redefinition: Membolehkan penciptaan tugasan baharu yang mustahil dilakukan tanpa teknologi (contoh: menerbitkan hasil penulisan ke blog global akademik berserta ulasan video interaktif).\n\nb) Model TPACK (Mishra & Koehler):\nTPACK menegaskan bahawa pengajaran digital memerlukan integrasi tiga bentuk pengetahuan teras:\n- Technological Knowledge (TK): Pengetahuan cara mengendalikan alat digital.\n- Pedagogical Knowledge (PK): Pengetahuan tentang kaedah mengajar.\n- Content Knowledge (CK): Sifat subjek atau kurikulum yang diajar.\nTindanan ketiga-tiga bidang ini menghasilkan TPACK, di mana guru mampu memilih teknologi yang memperkukuh pedagogi bagi topik subjek tertentu dengan tepat.`
      },
      {
        title: "3. Dasar Pembelajaran Digital",
        content: `Dasar Pembelajaran Digital (DPD) Kementerian Pendidikan Malaysia dirangka bagi melahirkan generasi fasih digital yang berdaya saing global. Fokus dasar ini adalah mengupayakan infrastruktur sekolah, membina kompetensi digital guru secara berterusan (sejajar DigiCompEdu), dan menyediakan kurikulum berasaskan keupayaan kreatif serta pendedahan awal konsep kecerdasan buatan (AI) dan IoT.`
      }
    ],
    infographics: [
      "SAMR: Substitution -> Augmentation -> Modification -> Redefinition",
      "TPACK: Pertindanan TK (Kemahiran Alat), PK (Pedagogi/Cara Mengajar), dan CK (Silibus Kandungan)"
    ],
    readings: [
      { title: "Dasar Pendidikan Digital (DPD) Malaysia", type: "website", author: "Kementerian Pendidikan Malaysia (KPM)", year: "2023", linkText: "Layari Laman Rasmi KPM" },
      { title: "Learning First, Technology Second: The Educator's Guide", type: "book", author: "Liz Kolb", year: "2017", linkText: "Rujukan Buku ISTE" },
      { title: "TPACK Framework: Explained for Educators", type: "article", author: "Mishra & Koehler", year: "2006", linkText: "Baca Artikel Jurnal" }
    ],
    flashcards: [
      { front: "Model SAMR", back: "Satu model klasifikasi integrasi teknologi yang terdiri daripada empat tahap: Substitution, Augmentation, Modification, dan Redefinition." },
      { front: "TPACK", back: "Kerangka sains pendidikan yang menggabungkan tiga domain utama: Content (Kandungan), Pedagogy (Pedagogi), dan Technology (Teknologi)." },
      { front: "Dasar Pembelajaran Digital (DPD)", back: "Dasar nasional KPM yang dilancarkan pada tahun 2023 untuk melahirkan murid fasih digital dan guru yang kompeten menggunakan teknologi." }
    ],
    faqs: [
      { question: "Apakah perbezaan ketara antara Modification dan Redefinition dalam SAMR?", answer: "Modification mengubah struktur tugasan biasa supaya lebih interaktif (cth. kolaborasi kumpulan), manakala Redefinition mencipta tugasan baharu sepenuhnya yang tidak boleh dibayangkan tanpa bantuan teknologi (cth. panggilan video secara langsung dengan pakar luar negara atau simulasi VR)." },
      { question: "Mengapakah guru perlu fokus kepada TPACK, bukan TK sahaja?", answer: "Sebab kemahiran mengendalikan alat (TK) semata-mata tidak menjamin pembelajaran berlaku. Guru mesti tahu bagaimana mengajar kandungan akademik tersebut (PK & CK) menggunakan alat teknologi tersebut secara bermakna." }
    ],
    quiz: [
      {
        question: "Manakah antara berikut disusun mengikut urutan tahap yang betul bagi Model SAMR?",
        options: [
          "Substitution -> Modification -> Augmentation -> Redefinition",
          "Substitution -> Augmentation -> Modification -> Redefinition",
          "Redefinition -> Modification -> Augmentation -> Substitution",
          "Augmentation -> Substitution -> Modification -> Redefinition"
        ],
        correctAnswerIndex: 1,
        explanation: "Turutan yang betul mengikut Dr. Ruben Puentedura ialah Substitution (Gantian), Augmentation (Peningkatan), Modification (Pengubahsuaian), dan Redefinition (Penakrifan Semula)."
      },
      {
        question: "Di dalam TPACK, gabungan pengetahuan guru tentang kandungan subjek dan kaedah penyusunan pembelajaran dipanggil:",
        options: [
          "Technological Content Knowledge (TCK)",
          "Pedagogical Content Knowledge (PCK)",
          "Technological Pedagogical Knowledge (TPK)",
          "Technological Knowledge (TK)"
        ],
        correctAnswerIndex: 1,
        explanation: "PCK (Pedagogical Content Knowledge) menerangkan pengetahuan pedagogi yang khusus diselaraskan dengan subjek/kandungan akademik tanpa mengira aspek teknologi."
      }
    ],
    nf2f: {
      totalMinutes: 120,
      activityList: [
        { type: "Reading", name: "Kajian Komprehensif Model TPACK", description: "Membaca artikel terpilih mengenai aplikasi TPACK dalam latihan guru prasyarat IPG.", estimatedMinutes: 40 },
        { type: "Video Reflection", name: "Tontonan Video Model SAMR", description: "Menonton video kes analisis pelaksanaan SAMR di sekolah rendah Malaysia dan mencatat refleksi.", estimatedMinutes: 30 },
        { type: "Discussion", name: "Forum Perbincangan DPD", description: "Mengemukakan pandangan dalam forum mikro-pembelajaran mengenai cabaran infrastruktur sekolah luar bandar dalam menjayakan DPD.", estimatedMinutes: 30 },
        { type: "Quiz", name: "Kuiz Diagnosis Topik 1", description: "Menyelesaikan soalan objektif kendiri bagi menguji pemahaman konsep asas.", estimatedMinutes: 20 }
      ]
    },
    tutorial: {
      worksheetTitle: "Tutorial Lembaran Kerja 1: Melakar Pelan Pelajaran TPACK",
      instructions: "Rangka satu rancangan aktiviti PdP 30 minit bagi subjek pilihan anda dengan mengaplikasikan pertindanan TPACK secara eksplisit.",
      caseStudy: "Kajian Kes: Sekolah Kebangsaan Sri Iskandar hanya mempunyai sebuah makmal komputer dengan 15 PC untuk 30 orang pelajar. Cadangkan kaedah integrasi teknologi model SAMR tahap Augmentation bagi aktiviti penulisan karangan bahasa melayu.",
      problemSolving: "Bagaimana guru boleh mengintegrasikan teknologi jika sambungan internet sekolah terputus? Sediakan pelan mitigasi luar talian (offline strategy).",
      collaborativeTask: "Bekerjasama dalam kumpulan 3 orang melalui platform slaid kolaboratif untuk membentangkan analogi TPACK menggunakan visual kreatif.",
      answerGuide: "Panduan Jawapan: Strategi terbaik adalah memaksimumkan penggunaan aplikasi standalone (offline) bernilai pendidikan seperti Scratch Offline Desktop atau penyuntingan dokumen tempatan menggunakan kaedah penggiliran stesen (station rotation model)."
    }
  },
  {
    id: 2,
    title: "Pengenalan Kepada Peranan Pelajar Era Digital",
    synopsis: "Meneroka keupayaan, ciri-ciri unik, dan peranan pelajar abad ke-21 mengikut standard global ISTE serta memahami kerangka model Student Learning Model dalam pembelajaran berpusatkan pelajar.",
    outcomes: [
      "Menggambarkan ciri pelajar cemerlang era digital bersandar Piawaian Pelajar ISTE.",
      "Meneliti komponen Model Pembelajaran Pelajar (Student Learning Model) dan pemahamannya terhadap autonomi kendiri.",
      "Menghuraikan konsep agen pembelajaran kendiri (self-directed learner)."
    ],
    videoUrl: "https://www.youtube.com/embed/S2GfV-A7L_0",
    videoTitle: "Pelajar Era Digital & Standard ISTE",
    notes: [
      {
        title: "1. Piawaian Pelajar ISTE (Standards for Students)",
        content: `International Society for Technology in Education (ISTE) menggariskan tujuh piawaian bagi membimbing pelajar menjadi penggerak inovasi:\n\n1. Empowered Learner (Pemelajar Berdaya Usaha): Pelajar mengurus matlamat pembelajaran mereka sendiri menggunakan teknologi.\n2. Digital Citizen (Warganegara Digital): Pelajar memahami hak, tanggungjawab, dan keselamatan siber.\n3. Knowledge Constructor (Pembina Pengetahuan): Pelajar menilai sumber digital secara kritis bagi mencari maklumat tulen.\n4. Creative Communicator (Komunikator Kreatif): Bernadi dalam seni visual, pengolahan multimedia untuk berekspresi.\n5. Global Collaborator (Kolaborator Global): Pelajar bekerja rapat dengan kumpulan berbilang budaya secara maya.\n6. Computational Thinker (Pemikir Komputasional): Menyusun data dan membina penyelesaian langkah-demi-langkah.\n7. Innovative Designer (Pereka Bentuk Inovatif): Menggunakan proses reka bentuk untuk menyelesaikan masalah sebenar.`
      },
      {
        title: "2. Model Pembelajaran Pelajar (Student Learning Model)",
        content: `Model ini membahagikan ekosistem pengupayaan komuniti pelajar kepada tiga dimensi kritikal:\n\na) Belajar Cara Belajar (Learn How to Learn):\nPelajar menyedari proses kognitif mereka sendiri (metakognitif) serta dinamik memproses maklumat baharu secara berdikari.\n\nb) Perhubungan Baharu (New Partnerships):\nPelajar tidak lagi bergantung pada interaksi sepihak 'guru-murid'. Sebaliknya, wujud kolaborasi seimbang melibatkan ibu bapa, komuniti profesional antarabangsa, rakan sebaya global, dan AI.\n\nc) Aspirasi Kendiri (Self-Aspirations):\nKeazaman pelajar untuk mencapai kecemerlangan kendiri, meningkatkan sahsiah bagi memimpin penyelesaian isu tempatan.`
      }
    ],
    infographics: [
      "7 Standard Pelajar ISTE: Empowered Learner, Digital Citizen, Knowledge Constructor, Innovative Designer, Computational Thinker, Creative Communicator, Global Collaborator",
      "Kunci Autonomi: Metakognitif & Keganasan Membina Pengetahuan Tulen"
    ],
    readings: [
      { title: "ISTE Standards for Students (Official)", type: "website", author: "ISTE", year: "2016", linkText: "ISTE Student Standards Webpage" },
      { title: "Deep Learning: Engage the World Change the World", type: "book", author: "Michael Fullan et al.", year: "2018", linkText: "SAGE Publications" }
    ],
    flashcards: [
      { front: "Empowered Learner", back: "Pelajar yang memanfaatkan teknologi secara aktif untuk menetapkan matlamat, memilih instrumen pembelajaran, dan merefleksi prestasi mereka sendiri." },
      { front: "Knowledge Constructor", back: "Keupayaan menilai kebolehpercayaan maklumat dalam talian secara kritikal sebelum menggunakannya untuk membina kefahaman baharu." },
      { front: "Model SLS (Student Learning)", back: "Model yang menekankan tiga elemen penting pelajar: Belajar cara belajar, membina perhubungan baharu, dan meningkatkan aspirasi kendiri." }
    ],
    faqs: [
      { question: "Bagaimanakah seorang murid boleh dikategorikan sebagai Global Collaborator?", answer: "Murid tersebut tidak sekadar bersembang dalam media sosial, tetapi menggunakan platform digital maya secara sistematik bagi menjalankan projek penyelesaian masalah bersama rakan digital dari pelbagai latar belakang budaya atau geografi." },
      { question: "Apakah yang dimaksudkan dengan metakognitif dalam aspek Belajar Cara Belajar?", answer: "Secara ringkasnya, ia bermaksud 'berfikir tentang cara kita berfikir'. Murid tahu kaedah mana paling berkesan untuk mereka belajar (visual, amali, teks) dan tahu bila masa untuk mengubah strategi belajar." }
    ],
    quiz: [
      {
        question: "Manakah antara berikut BUKAN sebahagian daripada 7 Standard Pelajar ISTE?",
        options: [
          "Computational Thinker",
          "Technical Software Operator",
          "Knowledge Constructor",
          "Creative Communicator"
        ],
        correctAnswerIndex: 1,
        explanation: "ISTE fokus kepada pembinaan jati diri digital dan pemikiran kritikal. Operator perisian teknikal (Technical Software Operator) adalah kemahiran instrumental asas dan bukan standard ISTE."
      },
      {
        question: "Dimensi 'Perhubungan Baharu' (New Partnerships) dalam model pembelajaran pelajar merujuk kepada hubungan yang dibina antara pelajar dan:",
        options: [
          "Buku teks semata-mata",
          "Hanya antara rakan sekelas",
          "Rakan sebaya, pakar komuniti, pensyarah/guru, dan ekosistem digital secara aktif",
          "Pihak pengurusan pentadbiran sahaja"
        ],
        correctAnswerIndex: 2,
        explanation: "Perhubungan baharu melangkaui bilik darjah konvensional, mewujudkan rangkaian pembelajaran inklusif dengan pelbagai pemegang taruh terbantu teknologi."
      }
    ],
    nf2f: {
      totalMinutes: 120,
      activityList: [
        { type: "Reading", name: "Penerokaan Standard ISTE Students", description: "Menganalisis skop deskriptor bagi ketujuh-tujuh standard pelajar ISTE.", estimatedMinutes: 45 },
        { type: "Video Reflection", name: "Kisah Kejayaan Pembelajaran Kendiri", description: "Menonton video temubual pelajar IPG yang mempraktikkan flipped classroom digital.", estimatedMinutes: 30 },
        { type: "Discussion", name: "Refleksi Metakognisi Kendiri", description: "Berkongsi taktik belajar kendiri anda dalam mendalami subjek teknikal.", estimatedMinutes: 25 },
        { type: "Quiz", name: "Ujian Standard ISTE", description: "Kuiz kefahaman standard praktikal ISTE.", estimatedMinutes: 20 }
      ]
    },
    tutorial: {
      worksheetTitle: "Tutorial Lembaran Kerja 2: Merangka Profil Pelajar Fasih Digital",
      instructions: "Bina satu senarai semak penilaian kendiri (self-assessment checklist) bagi mengukur tahap kecekapan murid dalam domain 'Warganegara Digital' berdasarkan standard ISTE.",
      caseStudy: "Kajian Kes: Alif, pelajar tahun 4, sangat cekap bermain game PUBG tetapi gagal menilai keabsahan berita palsu di WhatsApp. Apakah standard ISTE yang longgar dalam profil Alif?",
      problemSolving: "Bagaimana melatih pelajar membina kemahiran 'Knowledge Constructor' apabila mereka terlalu bergantung kepada maklumat pintas daripada ChatGPT?",
      collaborativeTask: "Secara berpasangan, gunakan Canva untuk menghasilkan poster interaktif bertajuk 'Langkah Mengenalpasti Berita Palsu (Fake News) di Internet'.",
      answerGuide: "Panduan Jawapan: Alif lemah dari aspek 'Knowledge Constructor' dan 'Digital Citizen'. Strategi latihan terbaik ialah memperkenalkan kaedah CRAAP (Currency, Relevance, Authority, Accuracy, Purpose) bagi menyaring maklumat siber."
    }
  },
  {
    id: 3,
    title: "Pengenalan Kepada Peranan Guru Era Digital",
    synopsis: "Mendalami tuntutan kepemimpinan pedagogi guru era digital berasaskan Piawaian ISTE Guru, menguasai elemen Pembelajaran Bermakna (Deep Learning 6C) dan kerangka reka bentuk PdP seperti 3E dan 3R.",
    outcomes: [
      "Menghuraikan standard kecekapan profesional guru era digital menurut Piawaian Guru ISTE.",
      "Menganalisis komponen Pembelajaran Bermakna (Deep Learning) merangkumi rakan, persekitaran, amalan pedagogi, dan pemanfaatan digital.",
      "Mengaplikasikan Kerangka 3E (Engage, Enhance, Extend) dan 3R (Rigor, Relevance, Relationship) dalam merangka aktiviti PdP bermakna."
    ],
    videoUrl: "https://www.youtube.com/embed/5K9I_Rsk-vE",
    videoTitle: "Michael Fullan - Deep Learning & 6Cs",
    notes: [
      {
        title: "1. Piawaian Guru ISTE (Standards for Educators)",
        content: `Standard ISTE Guru menetapkan piawaian reka bentuk pengajaran bernilai masa hadapan:\n\n1. Learner (Pemelajar): Terus menerus meningkatkan kemahiran daripada rakan kepakaran digital.\n2. Leader (Pemimpin): Memacu peluang pembelajaran global untuk pelajar.\n3. Citizen (Warganegara): Membimbing adab dan etika menggunakan alam teknologi secara berhemah.\n4. Collaborator (Kolaborator): Berkolaborasi secara efektif dengan rakan sejawat dan komuniti luar.\n5. Designer (Pereka Bentuk): Merangka tugasan berstruktur yang memanfaatkan alat digital.\n6. Facilitator (Fasilitator): Mengawal selia penyertaan aktif pelajar melaksanakan projek inovasi.\n7. Analyst (Penganalisis): Merumus hasil pentaksiran data untuk menyesuaikan arahan bilik darjah.`
      },
      {
        title: "2. Konsep Pembelajaran Bermakna (Deep Learning) & Kompetensi Global 6C",
        content: `Pembelajaran bermakna (Michael Fullan) memandu murid menguasai keupayaan dunia sebenar yang dicorakkan oleh enam kompetensi teras (6C):\n\n- Character (Sahsiah): Pembinaan disiplin diri, kegigihan meneroka halangan, integriti moral.\n- Citizenship (Kewarganegaraan): Kesedaran global terhadap kelestarian alam dan warisan komuniti.\n- Collaboration (Kolaborasi): Bekerjasama dalam pasukan secara maya dan fizikal.\n- Communication (Komunikasi): Menyalurkan intipati mesej dengan pelbagai medium digital secara efektif.\n- Creativity (Kreativiti): Mengusahakan idea baharu serta berkeupayaan menghadapi risiko kegagalan inovasi.\n- Critical Thinking (Pemikiran Kritis): Menilai data siber untuk menyelesaikan kerumitan teka-teki isu.\n\nEkoran itu, empat elemen penting pemacu pembelajaran bermakna ialah:\n1. Rakan Pembelajaran (Partnerships)\n2. Persekitaran Pembelajaran (Learning Environments)\n3. Amalan Pedagogi (Pedagogical Practices)\n4. Pemanfaatan Digital (Digital Leverage)`
      },
      {
        title: "3. Kerangka Reka Bentuk Pemanfaatan Digital: 3E & 3R",
        content: `Bagi mengelakkan teknologi menjadi sekadar bahan hiasan kosong, reka bentuk pengajaran perlu berpandukan:\n\na) Kerangka 3E (Liz Kolb):\n- Engage (Melibatkan): Adakah teknologi membantu tumpuan pelajar secara terus tanpa gangguan gangguan permainan kognitif?\n- Enhance (Mempertingkat): Adakah teknologi memperkukuh atau meluaskan skop pemahaman konsep abstrak yang sukar dijelaskan secara analog?\n- Extend (Meluas): Adakah teknologi meluaskan jangkauan aktiviti di luar zon bilik darjah harian hingga ke kehidupan harian murid?\n\nb) Kerangka 3R:\n- Rigor (Ketegasan Kognitif): Menuntut pemikiran beraras tinggi.\n- Relevance (Kerelevanan): Tugasan berkaitan rapat dengan kes-kes dunia nyata.\n- Relationship (Hubungan Empati): Memupuk interaksi harmoni sesama manusia.`
      }
    ],
    infographics: [
      "6C Pembelajaran Bermakna: Character, Citizenship, Collaboration, Communication, Creativity, Critical Thinking",
      "Reka Bentuk Digital: Kerangka 3E (Engage, Enhance, Extend) & 3R"
    ],
    readings: [
      { title: "A Rich Seam: How New Pedagogies Find Deep Learning", type: "book", author: "Fullan & Langworthy", year: "2014", linkText: "Buku Panduan Percuma Pearson" },
      { title: "ISTE Standards for Educators", type: "website", author: "ISTE", year: "2017", linkText: "ISTE Educator Standards Web" },
      { title: "Facilitating Deep Learning: Practical Guide", type: "article", author: "Hermida", year: "2015", linkText: "Apple Academic Press" }
    ],
    flashcards: [
      { front: "6C - Character", back: "Kompetensi membina sahsiah, jati diri, kebingkasan (resilience), dan empati yang tinggi." },
      { front: "Fasilitator", back: "Standard ISTE di mana guru mengupayakan murid untuk memimpin proses pembelajaran mereka sendiri dalam ruang digital." },
      { front: "Kerangka 3E", back: "Alat penilaian integrasi teknologi oleh Liz Kolb yang membahagikan kesan kepada: Engage, Enhance, dan Extend." }
    ],
    faqs: [
      { question: "Bagaimanakah guru boleh mengamalkan peranan sebagai Analyst?", answer: "Dengan menganalisis data respons pelajar semasa kuiz masa nyata (seperti data analisis Kahoot/Socrative) bagi mengenal pasti sub-topik mana yang gagal dikuasai oleh majoriti pelajar, kemudian mengubah suai pengajaran hari esok." },
      { question: "Adakah penggunaan YouTube dalam kelas sudah dianggap sebagai Extend dalam Model 3E?", answer: "Secara umumnya tidak. Menonton video YouTube pasif sekadar substitution/augmentation semata-mata di dalam kelas. Untuk menjadi 'Extend', video tersebut mesti memandu murid menjalankan aktiviti kajian kes sebenar di luar kawasan komuniti mereka." }
    ],
    quiz: [
      {
        question: "Yang manakah antara komponen berikut BUKAN sebahagian daripada 6C Pembelajaran Bermakna Michael Fullan?",
        options: [
          "Codification (Kodifikasi)",
          "Collaboration (Kolaborasi)",
          "Character (Sahsiah)",
          "Creativity (Kreativiti)"
        ],
        correctAnswerIndex: 0,
        explanation: "6C ialah Character, Citizenship, Collaboration, Communication, Creativity, dan Critical Thinking. Codify atau pengekodan bukan sebahagian daripadanya."
      },
      {
        question: "Bila mana aktiviti PdP membolehkan murid melaksanakan kajian isu bersama saintis alam sekitar merentas benua, aktiviti ini mempamerkan penambahbaikan model 3E di peringkat:",
        options: [
          "Engage sahaja",
          "Enhance semata-mata",
          "Extend",
          "Rigor sahaja"
        ],
        correctAnswerIndex: 2,
        explanation: "Tahap 'Extend' berlaku apabila aktiviti melompat keluar daripada sempadan bilik darjah konvensional dan berhubung menguruskan penyelesaian bersama komuniti global."
      }
    ],
    nf2f: {
      totalMinutes: 120,
      activityList: [
        { type: "Reading", name: "Pembacaan Bab 6Cs Deep Learning", description: "Mengkaji bab terpilih daripada buku Fullan mengenai takrifan 6C.", estimatedMinutes: 45 },
        { type: "Video Reflection", name: "Temubual Guru Cemerlang", description: "Bimbingan maklum balas mengenai model 3E guru cemerlang di sekolah pintar kpm.", estimatedMinutes: 30 },
        { type: "Discussion", name: "Menilai Reka Bentuk Pengajaran", description: "Menilai kelonggaran aktiviti amali berasaskan 3R.", estimatedMinutes: 25 },
        { type: "Quiz", name: "Kuiz Peranan Guru Era Digital", description: "Soalan bertulis penilaian peranan pendidik siber.", estimatedMinutes: 20 }
      ]
    },
    tutorial: {
      worksheetTitle: "Tutorial Lembaran Kerja 3: Rekabentuk Tugasan Menggunakan Model 3E",
      instructions: "Kaji satu contoh pelan rancangan penganjuran kelas harian (RPH), nyatakan di bahagian manakah reka bentuk 3E boleh disepadukan bagi meningkatkan keterlibatan konsep 'Deep Learning'.",
      caseStudy: "Kajian Kes: Cikgu Sarah mengajar geografi tajuk pencemaran air menggunakan slide Powerpoint statik. Murid kelihatan bosan. Cadangkan naik taraf rancangan Cikgu Sarah berasaskan 3E.",
      problemSolving: "Bagaimana mengimbangkan ketegasan akademik (Rigor) dengan keperluan membina hubungan interpersonal yang harmoni (Relationship) dalam forum perbincangan digital hibrid?",
      collaborativeTask: "Pembentangan Berkumpulan: Rancang pengupayaan digital menggunakan Google Jamboard untuk merumuskan amalan pedagogi kontemporari guru IPG.",
      answerGuide: "Panduan Jawapan: Untuk menaik taraf kaedah Cikgu Sarah, laksanakan model 'Enhance & Extend' dengan cara membimbing murid melawat tapak zon air tercemar secara maya menggunakan Google Earth Street View (Enhance) dan menjalankan tinjauan kualiti air di kawasan kejiranan masing-masing (Extend)."
    }
  },
  {
    id: 4,
    title: "Teknologi dan Sumber Digital untuk Aktiviti Pembelajaran Bermakna",
    synopsis: "Menganalisis peranan kritikal inovasi bahan bantuan mengajar dalam ekosistem Pembelajaran dan Pemudahcaraan (PdPc), teknik pentaksiran digital alternatif, serta kecekapan pengurusan emosi bilik darjah digital.",
    outcomes: [
      "Merangka inovasi bahan digital yang sesuai dalam menyokong PdPc berbantuan teknologi.",
      "Membina penyelesaian pentaksiran formatif dan sumatif digital menggunakan alatan siber berasaskan Web 2.0.",
      "Mengurus ekosistem bilik darjah maya dengan pendekatan pengurusan instruksional digital."
    ],
    videoUrl: "https://www.youtube.com/embed/SgT_5C6Qx_c",
    videoTitle: "Teknologi Pendidikan & PdPc Berkesan",
    notes: [
      {
        title: "1. Pembelajaran dan Pemudahcaraan (PdPc) Bermakna",
        content: `Zon pembelajaran moden memerlukan pengintegrasian perkakasan pintar dengan pemandu pedagogi aktif. Guru tidak lagi berperanan sebagai 'pemberi maklumat tunggal' tetapi sebagai pemudah cara (facilitator) yang mengemudi murid belayar di lautan data digital secara selamat.\n\nStrategi PdPc yang disyorkan merangkumi:\n- Flipped Classroom: Murid mempelajari konsep asas di rumah melalui rakaman video pendek, manakala waktu kelas dimanfaatkan sepenuhnya untuk diskusi, perbahasan, dan merumuskan projek penyelesaian masalah.\n- Problem-Based Learning (PBL): Pelajar diletakkan dalam konteks masalah dunia sebenar (simulated/real) dan membina penyelesaian menggunakan kolaborasi digital.\n- Project-Based Learning: Murid bekerjasama membina artifak digital jangka panjang (cth. video multimedia, carta visual baharu).`
      },
      {
        title: "2. Inovasi dalam PdPc dan Pentaksiran Digital",
        content: `Inovasi PdPc bermaksud penambahbaikan berterusan kaedah penyampaian. Ini dicapai menerusi:\n- Augmented Reality (AR): Membolehkan visualisasi 3D konsep sains (cth: sistem kardiovaskular manusia) secara realistik di hadapan bilid darjah.\n- Pentaksiran Pintar: Beralih daripada sekadar helaian kertas bertulis. Mengaplikasikan penilaian berasaskan proses menggunakan:\n  - Portfolio Digital (Cth: Google Sites, Padlet) untuk memperlihatkan proses kerja kreatif secara berkala.\n  - Pentaksiran Formatif Masa Nyata (Cth: Mentimeter, Quizizz) bagi mengenal pasti kelonggaran pemahaman pelajar dalam saat itu juga.`
      },
      {
        title: "3. Pengurusan PdPc Digital",
        content: `Satu daripada cabaran utama guru era digital adalah mengurus ekosistem bilik darjah. Guru harus bijak merancang struktur giliran tugasan peranti, memupuk kod tingkah laku adab perkakas pintar, mengurangkan waktu skrin yang memenatkan (digital fatigue), dan menjaga aspek kesejahteraan fizikal dan emosi sosial murid prasekolah atau sekolah rendah.`
      }
    ],
    infographics: [
      "Inovasi Pentaksiran: Portfolio Digital, Maklumbalas Responsif, Formatif Pintar",
      "Keseimbangan PdPc: Flipped Classroom vs Kuliah Tradisional"
    ],
    readings: [
      { title: "e-Learning Guidelines for Malaysian HEIs", type: "official", author: "Kementerian Pendidikan Malaysia", year: "2014", linkText: "Garis Panduan e-Pembelajaran Malaysia" },
      { title: "Inovasi Digital Dalam Pengajaran dan Pembelajaran", type: "book", author: "Siti Rosni M.Y. & Abd Samad H.", year: "2019", linkText: "Penerbit Oxford Fajar" }
    ],
    flashcards: [
      { front: "Flipped Classroom", back: "Model pengajaran di mana pelajar menonton syarahan di rumah terlebih dahulu, sementara masa bersemuka di bilik darjah digunakan untuk aktiviti amali dan perbincangan kritis." },
      { front: "Pentaksiran Formatif Digital", back: "Penilaian yang dijalankan semasa proses pembelajaran sedang berlangsung (cth: maklum balas langsung menggunakan Mentimeter) untuk melaraskan pengajaran masa nyata." },
      { front: "Portfolio Digital", back: "Koleksi bukti proses/hasil kerja pelajar yang disusun secara maya bagi pembuktian perkembangan kompetensi sepanjang semester." }
    ],
    faqs: [
      { question: "Mengapakah kaedah Flipped Classroom dianggap sangat bermakna?", answer: "Kerana ia mengambil semula masa bilik darjah yang dahulunya terbuang untuk kuliah sehala pasif, dan menggantikannya dengan interaksi aktif kognitif berimpak tinggi seperti pembentangan pelajar dan kolaborasi." },
      { question: "Bagaimana mengendalikan isu ketiadaan peranti yang mencukupi untuk pentaksiran digital?", answer: "Gunakan kaedah 'Plickers' di mana hanya guru yang memerlukan telefon pintar untuk mengimbas kod QR kertas yang dipegang oleh setiap pelajar bagi merakam jawapan mereka secara formatif." }
    ],
    quiz: [
      {
        question: "Apakah takrifan yang paling tepat bagi konsep 'Flipped Classroom'?",
        options: [
          "Pelajar belajar melompat-lompat tanpa giliran bab",
          "Kuliah konvensional dijalankan secara hibrid pada hari sabtu sahaja",
          "Bahan teori/kuliah disampaikan dalam talian (di rumah), manakala aktiviti pengukuhan intelektual dijalankan bersemuka di dalam kelas",
          "Kelas dijalankan tanpa sebarang kehadiran guru fizikal"
        ],
        correctAnswerIndex: 2,
        explanation: "Flipped classroom menterbalikkan kaedah kuliah sehala. Murid melihat pengenalan visual/nota siber di luar waktu darjah, memupuk pengukuhan penyelesaian kompleks bersama guru dalam zon bersemuka."
      },
      {
        question: "Yang manakah antara aplikasi berikut paling sesuai untuk menjalankan Pentaksiran Formatif secara gamifikasi dan santai?",
        options: [
          "Microsoft Excel Offline",
          "Scribd Reader",
          "Quizizz / Kahoot",
          "Notepad"
        ],
        correctAnswerIndex: 2,
        explanation: "Quizizz dan Kahoot ialah platform interaktif paling popular bagi melaksanakan formatif interaktif berasaskan permainan (gamified assessment)."
      }
    ],
    nf2f: {
      totalMinutes: 180, // matched with curriculum guidelines
      activityList: [
        { type: "Reading", name: "Kajian Inovasi Bahan Bantu Mengajar", description: "Mengkaji artikel jurnal KPM mengenai sumbangan alatan multimedia dalam meningkatkan motivasi belajar.", estimatedMinutes: 65 },
        { type: "Video Reflection", name: "Penerokaan Praktis AR/VR di Sekolah", description: "Menonton demonstrasi guru menggunakan MERGE Cube untuk pelajaran Sains.", estimatedMinutes: 35 },
        { type: "Discussion", name: "Mengurus Tingkah Laku Peranti", description: "Bincangkan pendekatan terbaik apabila pelajar menyalahgunakan peranti untuk melayari media sosial peribadi semasa kelas.", estimatedMinutes: 40 },
        { type: "Quiz", name: "Ujian Pentaksiran & Inovasi", description: "Menguji kebolehan menterjemah kaedah penilaian formatif dalam talian.", estimatedMinutes: 40 }
      ]
    },
    tutorial: {
      worksheetTitle: "Tutorial Lembaran Kerja 4: Mereka Bentuk Portfolio Pentaksiran Alternatif",
      instructions: "Hasilkan satu lakaran struktur tapak web (Google Sites) yang akan digunakan oleh murid sekolah menengah untuk membentangkan Projek STEM mereka.",
      caseStudy: "Kajian Kes: Sekolah Menengah Bestari ingin melancarkan pelan pembelajaran mesra alam bebas kertas (Paperless School). Guru terbiasa mencetak 400 keping ujian mingguan seminggu. Rancang peralihan sistem berasaskan digital.",
      problemSolving: "Bagaimana meminimumkan bias subjektif dalam menilai sumbangan individu di dalam aktiviti berkumpulan maya?",
      collaborativeTask: "Gunakan Google Slide secara berkumpulan untuk membandingkan keberkesanan maklum balas Google Classroom berbanding kaedah semakan merah tradisional guru.",
      answerGuide: "Panduan Jawapan: Penyelesaian terbaik adalah membina rubrik penilaian analitik di Google Classroom yang telus dan menggunakan borang penilaian rakan sebaya (peer assessment rubric) secara sulit bagi mengukur dinamika kolaborasi."
    }
  },
  {
    id: 5,
    title: "Pengenalan Pemanfaatan Pengurusan Pembelajaran Dalam Talian",
    synopsis: "Menguasai struktur Sistem Pengurusan Pembelajaran (LMS) merangkumi e-learning, m-learning, u-learning dan MOOC, serta cara memanfaatkan Sumber Pendidikan Terbuka (OER) dan Digital Learning Object (DLO).",
    outcomes: [
      "Membezakan ciri-ciri utama antara struktur reka bentuk e-learning, m-learning, u-learning, dan MOOC.",
      "Mengintegrasikan Sumber Pendidikan Terbuka (OER) ke dalam aktiviti pengajaran berkualiti tanpa menyalahi hak cipta.",
      "Membina Objek Pembelajaran Digital (DLO) yang fleksibel dan boleh diguna semula (reusable)."
    ],
    videoUrl: "https://www.youtube.com/embed/jZzSg9Dsn_Y",
    videoTitle: "Evolution of LMS: From E-Learning to MOOCs",
    notes: [
      {
        title: "1. Evolusi Sistem Pengurusan Pembelajaran: e-LMS",
        content: `Sistem Pengurusan Pembelajaran (LMS) merupakan nadi ketersambungan pendidikan jarak jauh berasaskan portal dalam talian. Ia telah berevolusi seiring kelajuan internet:\n\n- e-Learning (Pembelajaran Elektronik): Pembelajaran berstruktur di hadapan komputer peribadi.\n- m-Learning (Mobile Learning): Pembelajaran berteraskan skrin peranti pintar (mudah alih). Ciri utamanya ialah pembelajaran mikro (microlearning) yang mudah diakses di mana-mana sahaja.\n- u-Learning (Ubiquitous Learning): Pembelajaran yang meresap ke segenap ruang kehidupan, menghubungkan peranti pintar, penderia fizikal, dan ekosistem rumah (pembelajaran harian di mana-mana dan pada bila-bila masa sahaja).\n- MOOCs (Massive Open Online Courses): Platform pembelajaran berskala besar yang terbuka kepada beribu-ribu peserta di seluruh dunia (contoh: Coursera, edX, OpenLearning).`
      },
      {
        title: "2. Sistem Pengurusan Kandungan Digital (OER & DLO)",
        content: `Pendidik abad ke-21 tidak harus mengabaikan perkongsian lestari kandungan akademik global:\n\na) Sumber Pendidikan Terbuka (Open Educational Resources - OER):\nMerupakan bahan PdPc bercas lesen terbuka yang bebas digunakan, disesuaikan, dan diedarkan kembali tanpa perlu membayar yuran hak cipta (contoh lesen: Creative Commons).\n\nb) Objek Pembelajaran Digital (Digital Learning Object - DLO):\nSatu unit kecil kandungan interaktif digital yang mempunyai matlamat pembelajaran khusus, berstruktur modular, dan boleh diguna semula (reusable) merentasi pelbagai subjek yang berbeza (contoh: siri animasi jangka pendek menerangkan kitaran karbon yang boleh diguna dalam subjek Geografi dan juga Sains).`
      }
    ],
    infographics: [
      "Evolusi Platform: E-learning -> Mobile -> Ubiquitous -> MOOCs",
      "Creative Commons: Lesen Terbuka untuk OER (BY, NC, ND, SA)"
    ],
    readings: [
      { title: "Dasar TMK Jawatankuasa IPGM (Buku Panduan)", type: "official", author: "Institut Pendidikan Guru Malaysia (IPGM)", year: "2018", linkText: "Retrieved Buku Dasar TMK IPGM" },
      { title: "Introduction to Open Educational Resources (OER)", type: "website", author: "UNESCO", year: "2019", linkText: "Laman Rasmi Sumber UNESCO" }
    ],
    flashcards: [
      { front: "u-Learning", back: "Ubiquitous learning; konsep pembelajaran merdeka yang boleh berlaku bila-bila masa dan di mana-mana sahaja hasil gabungan teknologi mudah alih dan IoT." },
      { front: "OER", back: "Open Educational Resources; bahan pengajaran percuma berlesen terbuka (cth. Creative Commons) yang boleh diubah suai atau dikongsi secara sah." },
      { front: "DLO", back: "Digital Learning Object; satu segmen digital kecil dan interaktif yang direka secara modular agar boleh digunakan berkali-kali dalam pelbagai konteks." }
    ],
    faqs: [
      { question: "Apakah perbezaan ketara antara LMS biasa dengan MOOC?", answer: "LMS biasa (seperti Moodle sekolah) adalah tertutup dan hanya boleh diakses oleh kumpulan pelajar berdaftar tertentu, manakala MOOC direka bentuk untuk pendaftaran terbuka sejagat berskala besar (boleh mencecah puluhan ribu pelajar serentak) dari seluruh pelosok dunia." },
      { question: "Boleh kah saya mencetak OER dan menjualnya semula?", answer: "Bergantung pada jenis lesen Creative Commons yang disertakan. Jika terdapat simbol 'NC' (Non-Commercial), anda dilarang sama sekali menggunakannya untuk tujuan menjana keuntungan komersial." }
    ],
    quiz: [
      {
        question: "Apakah singkatan untuk OER yang merujuk kepada bahan pengajaran percuma yang boleh digunakan semula secara sah?",
        options: [
          "Online Educational Revolution",
          "Open Educational Resources",
          "Official Educational Register",
          "Optional Electronic Room"
        ],
        correctAnswerIndex: 1,
        explanation: "OER merujuk kepada Open Educational Resources (Sumber Pendidikan Terbuka)."
      },
      {
        question: "Lesen Creative Commons yang mempunyai kod 'BY' mewajibkan pengguna untuk:",
        options: [
          "Membayar royalti hak cipta kepada pengasas asal",
          "Melakukan pengiktirafan (Attribution) kepada pencipta asal",
          "Tidak membenarkan sebarang bentuk pengubahsuaian",
          "Hanya menggunakan bahan tersebut untuk pendidikan sekolah rendah"
        ],
        correctAnswerIndex: 1,
        explanation: "Simbol 'BY' mewakili keperluan 'Attribution' atau pengiktirafan nama pencipta kandungan asal dalam etika penggunaan OER."
      }
    ],
    nf2f: {
      totalMinutes: 180,
      activityList: [
        { type: "Reading", name: "Penerokaan Platform Pembelajaran OER", description: "Mengkaji pelbagai pangkalan data siber OER global seperti OER Commons dan Khan Academy.", estimatedMinutes: 65 },
        { type: "Video Reflection", name: "Tontonan Kuliah Impak MOOC", description: "Meneliti bagaimana MOOC mentransformasikan akses pendidikan peringkat tinggi di Afrika.", estimatedMinutes: 35 },
        { type: "Discussion", name: "Lesen Creative Commons", description: "Bincangkan situasi konflik apabila seorang guru menerbitkan e-buku berlesen komersial tetapi mengandungi imej OER berlesen Non-Commercial.", estimatedMinutes: 40 },
        { type: "Quiz", name: "Aspek Perundangan OER & LMS", description: "Menyelesaikan ujian senario etika kepatuhan digital lencana lesen terbuka.", estimatedMinutes: 40 }
      ]
    },
    tutorial: {
      worksheetTitle: "Tutorial Lembaran Kerja 5: Membina Objek Pembelajaran Digital (DLO)",
      instructions: "Rintis sebuah DLO ringkas bertemakan 'Asas Rantaian Makanan'. Nyatakan elemen interaktiviti apa yang boleh memastikan DLO tersebut mesra pengguna m-learning.",
      caseStudy: "Kajian Kes: Universiti Tempatan ingin memperkenalkan kursus MOOC percuma bertajuk 'Warisan Melayu'. Selepas sebulan berjalan, 90% pendaftar tidak menamatkan pengajian. Analisis punca drop-out.",
      problemSolving: "Bagaimana sebuah LMS institusi boleh dioptimumkan untuk menyokong u-learning luar talian bagi pelajar berpendapatan rendah B40?",
      collaborativeTask: "Pembentangan Maya: Kenal pasti 3 platform OER bagi subjek Matematik Sekolah Rendah dan bandingkan kualiti interaktifnya.",
      answerGuide: "Panduan Jawapan: Punca utama keciciran MOOC (drop-out rate yang tinggi) adalah kurangnya unsur interaktiviti bersemuka, panjang video yang menjemukan (sebaiknya mikro di bawah 6 minit), dan kurangnya sokongan komuniti siber masa nyata."
    }
  },
  {
    id: 6,
    title: "Pengenalan Pemanfaatan Teknologi Digital Dalam Talian",
    synopsis: "Meneroka keajaiban revolusi teknologi digital disruptif bermula daripada Pembelajaran Berasaskan Permainan, realiti terimbuh (AR/VR), hypermedia, teknologi bantuan (Assistive), hinggalah Internet Pelbagai Benda (IoT) dalam STEM.",
    outcomes: [
      "Mengintegrasikan Pembelajaran Berasaskan Permainan (Gamification & Game-based) ke dalam silibus subjek sains.",
      "Menghuraikan perbezaan teknologi mendalam merangkumi Augmented Reality (AR) dan Virtual Reality (VR).",
      "Menganalisis peranan Internet of Things (IoT) dan teknologi bantuan (Assistive) bagi merapatkan jurang keupayaan pelajar khas."
    ],
    videoUrl: "https://www.youtube.com/embed/mG67H4P8Iyk",
    videoTitle: "Augmented Reality and Virtual Reality in School Education",
    notes: [
      {
        title: "1. Pembelajaran Berasaskan Permainan (Gamification)",
        content: `Gamifikasi bermaksud menyuntik elemen-elemen dinamika permainan (seperti papan pendahulu, lencana pencapaian, peningkatan tahap kognitif, dan cabaran mata ganjaran) ke dalam persekitaran pembelajaran bukan permainan bagi menggalakkan interaksi aktif dan mengekalkan motivasi intrinsik pelajar.\n\nSebaliknya, Game-Based Learning (GBL) menggunakan premis atau core permainan sebenar (seperti Minecraft atau Assassin's Creed Odyssey) bagi menyampaikan konsep kurikulum bersejarah atau kejuruteraan struktur secara mencabar.`
      },
      {
        title: "2. Teknologi Imersif (AR & VR) dan Hypermedia",
        content: `Teknologi mengubah suai persepsi ruang fizikal bilik darjah melalui medium:\n\n- Augmented Reality (AR): Menindih lapisan imej komputer digital pada persekitaran fizikal dunia nyata menggunakan kamera peranti bimbit (contoh: Google Lens, Quiver).\n- Virtual Reality (VR): Menghanyutkan minda pelajar sepenuhnya ke dalam persekitaran penglihatan simulasi 360 darjah digital yang terputus dari dunia fizikal, memerlukan pemakaian gajet kepala khas (contoh: Google Cardboard, Meta Quest).\n- Hypermedia: Sistem pautan interaktif kompleks yang menghubungkan teks, audio, isyarat grafik, imej pegun, dan animasi bergerak secara tersusun menerusi klikan pelajar.`
      },
      {
        title: "3. IoT (Internet of Things) dan Teknologi Bantuan (Assistive Technology)",
        content: `Ekosistem pintar masa depan disokong oleh kemajuan:\n\n- IoT dalam STEM: Pemasangan sensor fizikal menyukat suhu tanah masa nyata yang datanya terus dihantar ke pangkalan data slaid Google bagi subjek sains pertanian di sekolah.\n- Teknologi Bantuan (Assistive Technology): Perisian digital pembaca skrin (screen reader) atau papan kekunci mesra sensor taktil yang membantu murid kurang upaya penglihatan atau pendengaran untuk berupaya mendaftar maklumat kurikulum standard bilik darjah setanding rakan normal.`
      }
    ],
    infographics: [
      "Teknologi Imersif: AR (Lapisan Realiti) vs VR (Dunia Simulasi Sepenuhnya)",
      "IoT dalam STEM: Penggunaan Penderia Pintar dan Analisis Data Masa Nyata"
    ],
    readings: [
      { title: "Assistive Technology in Today's Education Ecosystem", type: "book", author: "E. C. Bouck", year: "2017", linkText: "Sage Publication Asia-Pacific" },
      { title: "Internet of Things: Academic Reference Book", type: "book", author: "Vlasios T., Stamatis K. et al.", year: "2019", linkText: "Academic Press 2nd Ed" }
    ],
    flashcards: [
      { front: "Virtual Reality (VR)", back: "Simulasi komputer 3D yang menghanyutkan (immersive) pengguna sepenuhnya ke dalam persekitaran dunia maya rekaan." },
      { front: "Gamifikasi", back: "Penggunaan elemen mekanik permainan (lencana, mata ganjaran, cabaran tajam) dalam domain non-game untuk meningkatkan fokus pelajar." },
      { front: "Teknologi Assistive", back: "Sebarang peralatan, perisian, atau sistem yang direka khusus bagi menyokong keupayaan kognitif atau fizikal murid berkeperluan pendidikan khas (OKU)." }
    ],
    faqs: [
      { question: "Apakah keburukan utama penggunaan VR dalam jangka masa lama di bilik darjah?", answer: "Penggunaan VR yang berterusan boleh menyebabkan pening kepala atau simptom mabuk siber (cyber sickness) akibat percanggahan maklumat visual sistem imbangan telinga dalam." },
      { question: "Bagaimanakah IoT boleh menyokong pendidikan STEM di sekolah?", answer: "Pelajar boleh menggunakan mikropengawal seperti Arduino atau Micro:bit yang dipasang siri sensor fizikal mengukur kualiti kelembapan udara kelas mereka, seterusnya menganalisis data statistik graf interaktif." }
    ],
    quiz: [
      {
        question: "Yang manakah antara berikut membezakan antara Augmented Reality (AR) dan Virtual Reality (VR)?",
        options: [
          "AR menyajikan visual hitam putih sahaja, manakala VR berwarna penuh",
          "AR menindih grafik komputer di atas persekitaran dunia sebenar, manakala VR menyelimuti pengguna dalam dunia simulasi terpisah sepenuhnya",
          "VR adalah lebih murah dan tidak memerlukan sebarang peranti khas",
          "AR hanya sesuai untuk kegunaan pengajian tinggi sahaja"
        ],
        correctAnswerIndex: 1,
        explanation: "AR (Augmented Reality) mengekalkan pandangan dunia nyata dan menambah elemen grafik, manakala VR menutup penuh pandangan sebenar pelajar."
      },
      {
        question: "Perisian pembaca skrin (screen-reader) yang membantu murid buta mengakses teks PDF digital dikategorikan sebagai:",
        options: [
          "Teknologi Disruptif",
          "Teknologi Disruptif STEM",
          "Teknologi Bantuan (Assistive Technology)",
          "Hypermedia"
        ],
        correctAnswerIndex: 2,
        explanation: "Peralatan siber pembantu golongan orang kurang upaya (OKU) bagi mengakses pendidikan sentiasa dikelaskan di bawah Assistive Technology."
      }
    ],
    nf2f: {
      totalMinutes: 180,
      activityList: [
        { type: "Reading", name: "Pembacaan Buku Teknologi Bantuan Khas", description: "Mengulas satu bab rujukan Bouck mengenai peranan gajet taktil dalam latihan vokasional khas.", estimatedMinutes: 65 },
        { type: "Video Reflection", name: "Pameran IoT Sekolah Lestari", description: "Mengkaji kejayaan sekolah rendah di Johor mengaplikasikan sensor kelembapan automatik herba.", estimatedMinutes: 35 },
        { type: "Discussion", name: "Cabaran Kos AR/VR", description: "Membincangkan kekangan bajet sebahagian sekolah yang tidak mampu memiliki set kepala VR premium dan alternatif kadbod mesra saku (Google Cardboard).", estimatedMinutes: 40 },
        { type: "Quiz", name: "Penilaian Sinergi IoT & Gamifikasi", description: "Ujian formatif siri integrasi pengajian teknologi disruptif.", estimatedMinutes: 40 }
      ]
    },
    tutorial: {
      worksheetTitle: "Tutorial Lembaran Kerja 6: Merancang Projek STEM Berasaskan IoT Ringkas",
      instructions: "Sediakan lakaran aliran projek STEM sains pertanian sekolah rendah menggunakan perkakasan sensor Micro:bit murah bagi memantau kelembapan herba kelas.",
      caseStudy: "Kajian Kes: Sebuah kelas integrasi mempunyai seorang murid disleksia yang sangat lambat membaca arahan. Cadangkan perisian hipermedia yang mesra murid tersebut.",
      problemSolving: "Bagaimana cara menyakinkan para ibu bapa yang risau bahawa aktiviti gamifikasi digital dalam subjek sejarah hanya masa terbuang untuk 'bermain game' sahaja?",
      collaborativeTask: "Secara berkumpulan, kaji struktur aplikasi Minecraft Education Edition dan nyatakan satu bab sejarah peradaban empayar melaka yang boleh diajar di dalamnya.",
      answerGuide: "Panduan Jawapan: Tunjukkan kepada ibu bapa data analitik peningkatan gred murid, serta jelaskan bahawa aktiviti gamifikasi menyembunyikan kerja keras akademik di sebalik cabaran peningkatan tahap (sari kognitif)."
    }
  },
  {
    id: 7,
    title: "Konsep Pemikiran Komputasional",
    synopsis: "Membongkar cara berfikir secara saintifik seperti saintis komputer melalui empat tiang agung: Leraian, Pengenalan Pola, Peniskalaan, dan Reka Bentuk Algoritma guna menyelesaikan kerumitan teka-teki kehidupan.",
    outcomes: [
      "Mengenal pasti dan menerangkan 4 formula utama kemudahan Pemikiran Komputasional (Computational Thinking).",
      "Menterjemah masalah besar harian kepada struktur leraian (decomposition) berperingkat.",
      "Merekabentuk pseudo-code serta algoritma aliran kerja bilik darjah yang sistematik."
    ],
    videoUrl: "https://www.youtube.com/embed/mUXo-S7_S-4",
    videoTitle: "What is Computational Thinking?",
    notes: [
      {
        title: "1. Pengenalan Pemikiran Komputasional",
        content: `Pemikiran Komputasional (Computational Thinking - CT) ialah proses menyelesaikan masalah yang melibatkan perumusan masalah dalam bentuk yang membolehkan kita menggunakan komputer atau alat digital lain untuk menyelesaikannya secara berkesan.\n\nCT bukan sains pengekodan (programming) semata-mata, melainkan kemahiran berfikir secara berstruktur (mental habit) yang tersusun rapi yang sangat berguna untuk segenap dimensi kerjaya masa hadapan pelajar.`
      },
      {
        title: "2. Empat Tiang Utama Pemikiran Komputasional",
        content: `Pemikiran komputasional dibina kukuh berdasarkan empat kemahiran kognitif utama:\n\n1. Leraian (Decomposition):\nMemecah masalah yang kompleks kepada bahagian-bahagian yang lebih kecil, ringkas, dan mudah diuruskan (contoh: untuk merancang festival sekolah, kita pecahkan kepada jawatankuasa makanan, tiket, publisiti, dan hiasan dewan).\n\n2. Pengenalan Pola (Pattern Recognition):\nMencari persamaan atau corak yang berulang di dalam atau di antara masalah yang dihadapi (contoh: melihat kekerapan murid membuat kesilapan tatabahasa yang serupa pada setiap karangan harian).\n\n3. Peniskalaan (Abstraction):\nMengenal pasti prinsip am yang menghasilkan corak tersebut dan memisahkan maklumat penting daripada butiran kecil yang tidak relevan (contoh: semasa melukis peta jalan sekolah, kita hanya melakar simpang-simpang jalan utama tanpa perlu melukis setiap pokok atau tiang lampu).\n\n4. Reka Bentuk Algoritma (Algorithm Design):\nMembina penyelesaian langkah-demi-langkah bagi menyelesaikan masalah yang serupa (contoh: menulis resipi masakan yang tepat atau merangka peraturan giliran tugasan kelas yang standard).`
      },
      {
        title: "3. Penaakulan Logik & Penilaian",
        content: `Penaakulan logik digunakan bagi menguji kekuatan algoritma rekaan kita sebelum ia dilaksanakan. Manakala peringkat Penilaian (Evaluation) memastikan penyelesaian yang dipilih bukan sekadar membuahkan hasil, tetapi menggunakan kos dan tenaga paling optimum.`
      }
    ],
    infographics: [
      "4 Tiang CT: Decomposition (Leraian) -> Pattern Recognition (Pola) -> Abstraction (Peniskalaan) -> Algorithm Design (Algoritma)",
      "Penaakulan Logik: Menguji Algoritma Sebelum Pelaksanaan"
    ],
    readings: [
      { title: "Computational Thinking - MIT Press Keynote", type: "book", author: "Denning P.J. & Tedre M.", year: "2019", linkText: "MIT Press Bookstore" },
      { title: "Teaching Computational Thinking and Coding", type: "book", author: "Morris D., Uppal G. & Wells D.", year: "2017", linkText: "Sage Publication Reference" }
    ],
    flashcards: [
      { front: "Leraian (Decomposition)", back: "Proses memecahkan masalah besar atau sistem yang rumit kepada segmen-segmen kecil yang lebih senang diselesaikan." },
      { front: "Peniskalaan (Abstraction)", back: "Menapis atau mengetepikan perincian yang remeh-temeh bagi memberi fokus utama kepada konsep atau corak induk yang penting." },
      { front: "Reka Bentuk Algoritma", back: "Membangunkan satu set arahan mekanikal yang konsisten, teratur, dan berturutan yang boleh diikuti oleh komputer atau manusia bagi menyelesaikan masalah." }
    ],
    faqs: [
      { question: "Mampukah saya mengajarkan CT tanpa menggunakan sebarang makmal komputer?", answer: "Sangat mampu! Pembelajaran CT luar talian ini digelar 'CS Unplugged'. Pelajar boleh diajar algoritma melalui aktiviti fizikal menyusun giliran kad merah secara logik atau meleraikan konsep sistem solar sekolah." },
      { question: "Apakah perbezaan antara algoritma dan sebuah resipi masakan?", answer: "Secara praktikal resipi ialah contoh algoritma dunia nyata yang paling hamper — satu set siri arahan langkah-demi-langkah bagi menghasilkan sasaran masakan tertentu." }
    ],
    quiz: [
      {
        question: "Ciri 'menyaring maklumat penting dan membuang maklumat remeh' dalam pemikiran komputasional dipanggil sebagai:",
        options: [
          "Decomposition",
          "Abstraction (Peniskalaan)",
          "Pattern Recognition",
          "Codification"
        ],
        correctAnswerIndex: 1,
        explanation: "Abstraction atau Peniskalaan bertugas menumpukan fokus pada perincian yang kritikal sahaja dan mematikan butiran gangguan."
      },
      {
        question: "Bagaimanakah kaedah 'Leraian' (Decomposition) membantu membina sistem aplikasi ubat di hospital?",
        options: [
          "Berdasarkan keyakinan bahawa ubat boleh ditukar sesuka hati",
          "Dengan mengasingkan proses pendaftaran pesakit, diagnosis doktor, pengeluaran ubat farmasi, dan invois bayaran secara modular",
          "Dengan membenarkan pesakit memakan pelbagai ubat tanpa preskripsi",
          "Dengan mematikan komputer kaunter pendaftaran"
        ],
        correctAnswerIndex: 1,
        explanation: "Pecahan modular memastikan setiap sub-sistem hospital boleh dibangunkan secara berasingan dengan kemas tanpa gangguan proses lain."
      }
    ],
    nf2f: {
      totalMinutes: 180,
      activityList: [
        { type: "Reading", name: "Penerokaan Buku Computational Thinking", description: "Mengkaji rujukan MIT Press mengenai beza coding dan kecerdasan kognitif computational thinking.", estimatedMinutes: 65 },
        { type: "Video Reflection", name: "Tontonan Kajian CS Unplugged", description: "Menonton pengajaran bertajuk 'CS Unplugged' di dewan sekolah rendah luar bandar New Zealand.", estimatedMinutes: 35 },
        { type: "Discussion", name: "Menguji Keberkesanan Algoritma", description: "Bincangkan bagaimana kegagalan menapis butiran remeh dalam abstraction boleh menyebabkan algoritma tersangkut.", estimatedMinutes: 40 },
        { type: "Quiz", name: "Kuiz Senario Pemikiran Komputasional", description: "Ujian kognitif pemikiran analitikal pencarian corak poligon.", estimatedMinutes: 40 }
      ]
    },
    tutorial: {
      worksheetTitle: "Tutorial Lembaran Kerja 7: Merungkai Masalah Buli Siber Menggunakan CT",
      instructions: "Gunakan pendekatan 'Leraian' bagi merumus struktur punca-punca kejadian gejala buli siber dalam kalangan pelajar sekolah rendah.",
      caseStudy: "Kajian Kes: Sekolah anda mengalami kesesakan teruk di kantin setiap kali waktu rehat. Rangka satu algoritma penyelesaian aliran laluan membeli makanan yang cekap menggunakan pendekatan CT.",
      problemSolving: "Bagaimana melatih murid merumuskan pola (pattern recognition) tingkah laku ponteng sekolah dalam kalangan murid tahun enam?",
      collaborativeTask: "Secara berkumpulan, reka satu carta alir (flowchart) mekanikal proses menghantar tugasan di Google Classroom menggunakan aplikasi Miro/Lucidchart.",
      answerGuide: "Panduan Jawapan: Aliran kantin boleh diselesaikan dengan (1) Leraian: pecahkan mengikut kedai dan gred kelas, (2) Corak: kenalpasti menu paling popular, (3) Abstraction: abadikan laluan tanpa menghiraukan warna dinding kantin, (4) Algoritma: bina laluan sehala berpagar (one-way lane system) berjadual mengikut gred."
    }
  },
  {
    id: 8,
    title: "Kewarganegaraan Digital (Digital Citizenship)",
    synopsis: "Membina tamadun siber yang harmoni berteraskan doktrin Netiket bergaya, protokol keselamatan data peribadi, pencegahan jenayah buli siber, serta undang-undang Akta Khas Multimedia.",
    outcomes: [
      "Mengamalkan tingkah laku komunikasi beretika (netiket) di platform media sosial.",
      "Melindungi privasi privasi peribadi serta data siber daripada ancaman jenayah pancingan data (phishing).",
      "Menganalisis peruntukan Akta Komunikasi dan Multimedia 1998 di Malaysia berhubung keselamatan siber."
    ],
    videoUrl: "https://www.youtube.com/embed/fCgVAs-eoxs", // Placeholder with academic info on cyber safety
    videoTitle: "Introduction to Digital Citizenship",
    notes: [
      {
        title: "1. Konsep Kewarganegaraan Digital & Netiket",
        content: `Kewarganegaraan Digital merujuk kepada norma tingkah laku yang sesuai, bertanggungjawab, dan selamat semasa menggunakan teknologi digital.\n\nNetiket (Etika Internet) ialah kod adab siber yang mementingkan kehormatan sesama manusia:\n- Elakkan penggunaan huruf besar keseluruhan (yang dianggap menjerit dalam bahasa digital).\n- Elakkan penyebaran kebencian siber (hate speech) atau komen body shaming.\n- Hormati harta intelek dengan memberikan pengiktirafan sitasi yang sah.`
      },
      {
        title: "2. Keselamatan Siber dan Undang-undang Siber",
        content: `Setiap pemegang lesen siber mesti cakna terhadap keselamatan data diri:\n\n- Keselamatan Privasi: Penggunaan kata laluan yang kuat, pengesahan dua faktor (2FA), serta berwaspada dengan wifi awam tanpa kata laluan keselamatan.\n- Akta Komunikasi dan Multimedia 1998: Peruntukan undang-undang Malaysia di bawah Seksyen 233 yang mengawal selia penyalahgunaan rangkaian untuk menghantar kandungan menyakitkan hati, lucah, palsu, mengugut atau mengganggu orang lain.\n- Jenayah Siber Terkini: Serangan pancingan data (phishing) menerusi emel palsu bank, penipuan siber (scamming) kad kredit, penyamaran identiti, dan serangan ransomware.`
      },
      {
        title: "3. Etika Kecerdasan Buatan (AI) & Trend Masa Depan",
        content: `Ledakan ChatGPT dan Generative AI mewajibkan guru membimbing murid dari segi etika plagiarisme digital. Murid perlu telus mengisytiharkan penggunaan bantuan model AI dalam draf akademik, serta memahami kepincangan bias algorithmic di sebalik sistem teknologi pintar.`
      }
    ],
    infographics: [
      "9 Elemen Kewarganegaraan Digital (Ribble): Digital Access, Commerce, Communication, Literacy, Etiquette, Law, Rights & Responsibilities, Health, Security",
      "Akta K&M 1998 Seksyen 233: Hukuman Penyalahgunaan Rangkaian Siber"
    ],
    readings: [
      { title: "Dasar Pembelajaran Digital IPG KPM", type: "official", author: "Institut Pendidikan Guru Malaysia (IPGM)", year: "2019", linkText: "Retrieved Buku Dasar IPG" },
      { title: "ISTE Standards for Students: Digital Citizenship Guide", type: "book", author: "Sarah B. Young", year: "2017", linkText: "ISTE Publishing Companion" }
    ],
    flashcards: [
      { front: "Netiket", back: "Adab dan etika kesopanan berkomunikasi di ruang siber internet bagi mengelakkan pergaduhan kognitif." },
      { front: "Seksyen 233 Akta K&M", back: "Peruntukan undang-undang Malaysia yang mendakwa pesalah buli siber atau penghantar berita palsu yang berniat jahat." },
      { front: "Phishing (Pancingan Data)", back: "Taktik menyamar sebagai institusi sah menerusi emel bagi mencuri kata laluan sulit pengguna." }
    ],
    faqs: [
      { question: "Apakah tindakan pertama guru sekiranya murid mengalami buli siber melampau di Telegram?", answer: "Kumpul bukti tangkapan skrin (screenshot), laporkan kepada ibu bapa, lakukan semakan aduan di portal aduan MCMC (Suruhanjaya Komunikasi dan Multimedia), serta beri sokongan kaunseling emosi kepada murid tersebut." },
      { question: "Mengapakah Digital Footprint (Jejak Digital) dianggap berbahaya?", answer: "Kerana sebarang hantaran yang telah dimuat naik ke internet boleh disimpan oleh orang lain selamanya dan berisiko menjejaskan kredibiliti reputasi murid semasa memohon pekerjaan kelak." }
    ],
    quiz: [
      {
        question: "Yang manakah Seksyen dalam Akta Komunikasi dan Multimedia 1998 yang sering dikaitkan dengan cubaan menghantar kandungan jelik atau mengganggu pengguna internet di Malaysia?",
        options: [
          "Seksyen 111",
          "Seksyen 233",
          "Seksyen 356",
          "Seksyen 302"
        ],
        correctAnswerIndex: 1,
        explanation: "Seksyen 233 Akta Komunikasi dan Multimedia Khas mengawal selia penyalahgunaan kemudahan rangkaian perkhidmatan siber."
      },
      {
        question: "Apakah yang dimaksudkan dengan Jejak Digital (Digital Footprint)?",
        options: [
          "Ukuran saiz tapak kaki semasa menguji gajet pintar di kedai",
          "Rekod atau jejak data yang ditinggalkan apabila seseorang melayari internet dan menulis ulasan di platform sosial",
          "Sistem navigasi GPS di dalam kereta pintar",
          "Satu perisian antivirus khas"
        ],
        correctAnswerIndex: 1,
        explanation: "Jejak Digital ialah rekod maya kekal aktiviti siber kita merangkumi tontonan video, hantaran status, muat naik gambar, dan transaksi perbankan."
      }
    ],
    nf2f: {
      totalMinutes: 120, // matched with curriculum guidelines
      activityList: [
        { type: "Reading", name: "Kajian Jejak Digital Remaja KPM", description: "Menganalisis artikel kesan digital footprint terhadap kesihatan mental remaja masa kini.", estimatedMinutes: 45 },
        { type: "Video Reflection", name: "Kempen Katakan Tidak Kepada Buli Siber", description: "Menonton kompilasi pesanan kesedaran MCMC mengenai kesan emosi mangsa buli siber.", estimatedMinutes: 30 },
        { type: "Discussion", name: "Etika Penggunaan ChatGPT dalam Ujian", description: "Adakah wajar murid sekolah dibenarkan membuat esei karangan menggunakan ChatGPT? Letakkan sempadan etika yang rasional.", estimatedMinutes: 25 },
        { type: "Quiz", name: "Ujian Kesedaran Kewarganegaraan Digital", description: "Kuiz diagnosis adab siber dan soalan simulasi undang-undang siber.", estimatedMinutes: 20 }
      ]
    },
    tutorial: {
      worksheetTitle: "Tutorial Lembaran Kerja 8: Menganalisis Isu Pencurian Identiti",
      instructions: "Hasilkan satu risalah (brochure) amaran pencegahan jenayah pancingan data (phishing) khusus untuk pelajar asrama IPG.",
      caseStudy: "Kajian Kes: Seorang pelajar diugut menggunakan gambar suntingan AI miliknya selepas berkongsi swafoto di laman sosial terbuka. Apakah nasihat perundangan yang boleh diberikan?",
      problemSolving: "Bagaimana sekolah boleh membina sistem 'Digital Health & Wellness' bagi mengekang ketagihan telefon bimbit melampau?",
      collaborativeTask: "Secara berkumpulan, kaji 9 Elemen Mike Ribble dan bentangkan 1 elemen menguruskan Digital Law menggunakan aplikasi interaktif slaid.",
      answerGuide: "Panduan Jawapan: Maklumkan mangsa agar segera membuat laporan polis, hubungi Cyber999 (Sistem Tindak Balas Kecemasan CyberSecurity Malaysia), dan laporkan akaun pembuli tersebut kepada pengendali media sosial."
    }
  }
];

export const downloadResources = [
  { id: "DL001", title: "Kuliah Nota Lengkap GAPD1032 - PDF Gabungan", category: "Lecture Notes", size: "4.8 MB", format: "PDF", link: "#" },
  { id: "DL002", title: "Slaid Sesi 1: Pengenalan Pembelajaran Digital", category: "Slides", size: "1.2 MB", format: "PPTX", link: "#" },
  { id: "DL003", title: "Template Penulisan Reflektif 1000 Patah Perkataan", category: "Assignment Templates", size: "230 KB", format: "DOCX", link: "#" },
  { id: "DL004", title: "Himpunan Aktiviti Guided NF2F - All Topics", category: "NF2F Worksheets", size: "1.5 MB", format: "PDF", link: "#" },
  { id: "DL005", title: "Panduan Rubrik Pentaksiran Projek 50%", category: "Assignment Templates", size: "340 KB", format: "PDF", link: "#" },
  { id: "DL006", title: "Kompilasi Lembaran Kerja Tutorial Mingguan", category: "Tutorials", size: "2.1 MB", format: "PDF", link: "#" },
  { id: "DL007", title: "Artikel Khas Dasar Pembelajaran Digital Malaysia", category: "Reading Materials", size: "980 KB", format: "PDF", link: "#" }
];

export const academicReferences = {
  books: [
    "Bouck, E. C. (2017). Assistive Technology. Singapura: Sage Publication Asia-Pacific Pte. Ltd.",
    "Fullan, M., Quinn, J., & McEachen, J. (2018). Deep Learning: Engage The World, Change The World. Sage Publication Asia-Pacific Pte. Ltd.",
    "Kolb, L. (2017). Learning First, Technology Second. Portland, Oregon: International Society for Technology in Education.",
    "Morris, D., Uppal, G., & Wells, D. (2017). Teaching Computational Thinking and Coding in Primary School. Sage Publication Asia-Pacific Pte. Ltd.",
    "Vlasios T., Stamatis K., Jan H., David B., & Catherine M. (2019). Internet of Things (2nd ed.). Academic Press.",
    "Denning, P. J., & Tedre, M. (2019). Computational Thinking. The MIT Press."
  ],
  journals: [
    "Mishra, P., & Koehler, M. J. (2006). Technological pedagogical content knowledge: A framework for teacher knowledge. Teachers College Record, 108(6), 1017-1054.",
    "Fullan, M., & Langworthy, M. (2014). A Rich Seam: How New Pedagogies Find Deep Learning. Pearson.",
    "Hermida, J. (2015). Facilitating Deep Learning: Clinical perspectives. Apple Academic Press."
  ],
  officialDocuments: [
    "Kementerian Pendidikan Malaysia (2023). Dasar Pendidikan Digital (DPD) Malaysia. Putrajaya: KPM.",
    "Institut Pendidikan Guru Malaysia (2018). Buku Panduan: Dasar TMK Institut Pendidikan Guru. Cyberjaya: IPGM.",
    "Institut Pendidikan Guru Malaysia (2019). Dasar Pembelajaran Digital IPG. Kuala Lumpur: IPGM.",
    "Kementerian Pelajaran Malaysia (2014). e-Learning Guidelines for Malaysian HEIs. Putrajaya: KPM."
  ],
  webResources: [
    "International Society for Technology in Education (ISTE). (2016). Standards for Students. https://www.iste.org/standards/iste-standards-for-students",
    "International Society for Technology in Education (ISTE). (2017). Standards for Teachers/Educators. https://www.iste.org/standards/iste-standards-for-teachers",
    "MDEC. (2019). Master Trainer Training on Computational Thinking Module - The 21st Century Skills. Malaysia Digital Economy Corporation."
  ]
};

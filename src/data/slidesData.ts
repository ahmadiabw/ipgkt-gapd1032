/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface SlideContent {
  id: number;
  title: string;
  badge: string;
  subtitle: string;
  visualType: 'grid' | 'diagram' | 'compare' | 'list' | 'takeaway';
  visualData: {
    title?: string;
    items?: { title: string; desc: string; icon: string; highlight?: boolean }[];
    headers?: string[];
    rows?: string[][]; // for comparisons
    imageUrl?: string;
    points?: string[];
  };
  explanation: string;
  takeaway: string;
}

export interface TopicSlides {
  topicId: number;
  slides: SlideContent[];
}

export const topicsSlidesData: Record<number, SlideContent[]> = {
  1: [
    {
      id: 1,
      title: "Landasan Pembelajaran Era Baharu",
      badge: "Slide 1 / 5",
      subtitle: "Evolusi Pendidikan Menembusi Sempadan",
      visualType: "grid",
      visualData: {
        items: [
          { title: "Sinergi Pedagogi", desc: "Kaedah pengajaran disatukan dengan perkakas pintar.", icon: "Sparkles", highlight: true },
          { title: "Sumber Fleksibel", desc: "Akses bahan kuliah bila-bila masa menerusi awan.", icon: "Cloud" },
          { title: "Kolaborasi Global", desc: "Pelajar belajar bersama komuniti digital merentas sempadan.", icon: "Globe" }
        ]
      },
      explanation: "Pembelajaran digital bermakna bukan sekadar menggantikan buku teks dengan tablet. Ia mewujudkan satu ekosistem dinamik di mana pelajar memegang autonomi bagi membina kefahaman tersendiri menerusi alatan kolaboratif dan kandungan interaktif.",
      takeaway: "Integrasi teknologi yang berjaya bertitik tolak daripada reka bentuk pedagogi yang mantap, bukan sekadar kecanggihan alat pendigitalan."
    },
    {
      id: 2,
      title: "Kerangka SAMR: Menilai Integrasi",
      badge: "Slide 2 / 5",
      subtitle: "Memetakan Tahap Keberkesanan Penggunaan Alat",
      visualType: "diagram",
      visualData: {
        title: "Tahap SAMR (Dr. Ruben Puentedura)",
        items: [
          { title: "Substitution (S)", desc: "Gantian terus tanpa perubahan fungsi (cth: menulis di Word berbanding kertas).", icon: "RotateCw" },
          { title: "Augmentation (A)", desc: "Gantian dengan peningkatan fungsi (cth: guna rumus auto-kira di Excel).", icon: "TrendingUp" },
          { title: "Modification (M)", desc: "Reka bentuk semula tugasan secara meluas (cth: ulasan berkumpulan di Google Docs).", icon: "Sliders" },
          { title: "Redefinition (R)", desc: "Tugasan baharu yang mustahil dibayangkan tanpa teknologi (cth: pautan video global).", icon: "Lightbulb", highlight: true }
        ]
      },
      explanation: "Kerangka SAMR membimbing pendidik daripada sekadar meningkatkan (Enhancement - S & A) aktiviti sedia ada merebak kepada mentransformasikan secara radikal (Transformation - M & R) reka bentuk arahan demi pencapaian kognitif optimum.",
      takeaway: "Berusahalah untuk mencapai sekurang-kurangnya aras 'Modification' bagi memacu penglibatan aktif membina ilmu."
    },
    {
      id: 3,
      title: "Model TPACK: Sinergi Tiga Ilmu",
      badge: "Slide 3 / 5",
      subtitle: "Formula Kecekapan Profesional Pendidik",
      visualType: "compare",
      visualData: {
        headers: ["Domain Pengetahuan", "Huraian", "Peranan Dalam Kelas"],
        rows: [
          ["Content Knowledge (CK)", "Isi kandungan topik subjek akademik.", "Memastikan fakta subjek betul dan tepat."],
          ["Pedagogical Knowledge (PK)", "Kaedah & proses pengajaran-pembelajaran.", "Memilih strategi pengajaran (cth: koperatif)."],
          ["Technological Knowledge (TK)", "Kecekapan mengendali alat digital.", "Memilih dan mengoperasi perisian/aplikasi."]
        ]
      },
      explanation: "Tindanan ketiga-tiga paksi utama ini melahirkan TPACK (Technological Pedagogical Content Knowledge). Seorang guru cemerlang tahu menggunakan alatan digital (TK) bagi menyampaikan idea kandungan (CK) dengan pendekatan pedagogi (PK) yang paling sesuai.",
      takeaway: "Kelemahan salah satu domain akan mengganggu keberkesanan proses PdP."
    },
    {
      id: 4,
      title: "Pemetaan Alatan Integrasi SAMR",
      badge: "Slide 4 / 5",
      subtitle: "Memadankan Aplikasi dengan Matlamat SAMR",
      visualType: "grid",
      visualData: {
        items: [
          { title: "Substitution", desc: "PDF Reader, Notepad, MS Word Offline.", icon: "FileText" },
          { title: "Augmentation", desc: "Google Docs (Carian Terbina), Geogebra (Grafik interaktif).", icon: "FileSpreadsheet" },
          { title: "Modification", desc: "Padlet Online, Canva Collaborative, Google Classroom.", icon: "Users" },
          { title: "Redefinition", desc: "Skype Classroom, Minecraft Education, Google Earth Projects.", icon: "Compass", highlight: true }
        ]
      },
      explanation: "Dengan memetakan alat digital yang sesuai, guru dapat mengelakkan pembaziran masa. Mulakan pengajaran mingguan dengan Substitution secara bersahaja, kemudian tingkatkan kualiti interaksi melalui Modification dan Redefinition apabila murid sudah mahir.",
      takeaway: "Setiap alat mempunyai peranan khusus; pilihlah mengikut matlamat kesesuaian standard pembelajaran."
    },
    {
      id: 5,
      title: "Dasar Pembelajaran Digital Malaysia",
      badge: "Slide 5 / 5",
      subtitle: "Hala Tuju DPD KPM Menjelang Masa Hadapan",
      visualType: "takeaway",
      visualData: {
        points: [
          "Membina ekosistem fasih siber dan generasi kreatif digital.",
          "Meningkatkan kompetensi guru bersandarkan modul prasarana digital European Framework (DigiCompEdu).",
          "Merapatkan jurang capaian intrastruktur antara kawasan bandar dan pedalaman.",
          "Menyediakan kurikulum berteraskan konsep AI, Robotik, dan Internet of Things (IoT)."
        ]
      },
      explanation: "Dasar Pembelajaran Digital (DPD) Malaysia yang dilancarkan pada tahun 2023 memartabatkan teknologi sebagai pemangkin transformasi pendidikan nasional, memberi tumpuan kepada murid fasih digital, pendidik kompeten, dan infrastruktur mapan.",
      takeaway: "Sebagai bakal guru IPG, pemahaman mengenai DPD adalah wajib bagi menyokong aspirasi negara."
    }
  ],
  2: [
    {
      id: 1,
      title: "Piawaian Pelajar ISTE",
      badge: "Slide 1 / 5",
      subtitle: "Kompetensi Global Pelajar Abad Ke-21",
      visualType: "grid",
      visualData: {
        items: [
          { title: "Autonomi Kendiri", desc: "Mengawal arah pembelajaran terbimbing.", icon: "UserCheck", highlight: true },
          { title: "Pemikiran Kompleks", desc: "Menjana reka bentuk solusi alternatif.", icon: "Cpu" },
          { title: "Saling Berhubung", desc: "Berinteraksi secara global merentas sempadan.", icon: "Network" }
        ]
      },
      explanation: "International Society for Technology in Education (ISTE) merumuskan piawaian pelajar bagi membantu murid membesar sebagai pencipta masa hadapan, bukan sekadar pengguna siber yang pasif.",
      takeaway: "Standard ISTE beralih daripada kemahiran instrumen (mengetik perisian) kepada pemikiran kognitif global."
    },
    {
      id: 2,
      title: "Empowered Learner & Digital Citizen",
      badge: "Slide 2 / 5",
      subtitle: "Dua Tiang Utama Jati Diri Pelajar",
      visualType: "diagram",
      visualData: {
        title: "Tindakan Pelajar Berdaya & Berhemah",
        items: [
          { title: "Empowered Learner", desc: "Menetapkan matlamat belajar, merancang jadual kendiri, dan menggunakan alat bagi menilai kemajuan.", icon: "UserPlus" },
          { title: "Warganegara Beretika", desc: "Menghormati hak intelek, menjaga kerahsiaan data peribadi, dan mempamerkan netiket harmoni.", icon: "Shield", highlight: true }
        ]
      },
      explanation: "Siswa bermula dengan menjadi 'Empowered Learner' yang berdikari mengurus ilmu. Namun kecekapan ini wajib diimbangi dengan watak 'Digital Citizen' bagi menjamin amalan siber yang selamat, sihat, dan tidak memudaratkan orang lain.",
      takeaway: "Kebebasan siber memerlukan kebertanggungjawaban moral yang tinggi."
    },
    {
      id: 3,
      title: "Pembina Pengetahuan Semesta",
      badge: "Slide 3 / 5",
      subtitle: "Kepantasan Menapis Fakta di Lautan Maklumat",
      visualType: "compare",
      visualData: {
        headers: ["Aspek", "Pengguna Biasa", "Knowledge Constructor (ISTE)"],
        rows: [
          ["Pencarian Maklumat", "Menerima bulat-bulat pautan teratas Google / TikTok.", "Menilai kredibiliti pengarang dan tarikh keluaran muat naik."],
          ["Penggunaan Maklumat", "Menyalin sepenuhnya (Copy-Paste) tanpa penulisan semula.", "Menganalisis, mensintesis, dan menyusun rujukan sah."],
          ["Pembinaan Mindset", "Mahu jawapan sedia ada dengan pintas.", "Menyoal kualiti data dan membina rumusan baharu secara kritis."]
        ]
      },
      explanation: "Pelajar era digital yang menguasai standard 'Knowledge Constructor' mampu mengasingkan berita palsu (fake news) daripada penulisan akademik tulen menggunakan strategi kritis seperti kaedah pemeriksaan CRAAP.",
      takeaway: "Maklumat yang melimpah-limpah hanya bernilai jika disaring dengan pemikiran tajam."
    },
    {
      id: 4,
      title: "Profil Pelajar Sebagai Pereka Inovatif",
      badge: "Slide 4 / 5",
      subtitle: "Menterjemah Idea Menjadi Artifak Praktikal",
      visualType: "grid",
      visualData: {
        items: [
          { title: "Innovative Designer", desc: "Mengambil langkah kajian reka bentuk bagi menyelesaikan isu lokal dan global.", icon: "PenTool" },
          { title: "Computational Thinker", desc: "Mencari data, mengekstrak corak, dan menstruktur aliran logic langkah demi langkah.", icon: "Terminal" },
          { title: "Creative Communicator", desc: "Menyampaikan idea kompleks menggunakan media visual, model 3D, atau simulasi.", icon: "Video" },
          { title: "Global Collaborator", desc: "Berinteraksi dengan kepelbagaian perspektif bagi membina pemahaman mendalam.", icon: "Users", highlight: true }
        ]
      },
      explanation: "Piawaian ISTE yang lain memandu murid berfikir seperti seorang jurutera dan pencipta. Melalui kolaborasi global dan penggunaan kaedah komputasional, hasil keluaran projek murid menjadi lebih berimpak dan dekat dengan realiti industri.",
      takeaway: "Teknologi adalah kanvas; minda pelajar ialah berus lukisan kreatifnya."
    },
    {
      id: 5,
      title: "Model SLS: Pelajar Mengemudi Belajar",
      badge: "Slide 5 / 5",
      subtitle: "Tiga Tonggak Model Pembelajaran Pelajar",
      visualType: "takeaway",
      visualData: {
        points: [
          "Belajar Cara Belajar (Learn how to learn): Memantapkan metakognitif dan kesedaran kendiri.",
          "Perhubungan Baharu (New Partnerships): Kolaborasi sejajar antara murid, guru, keluarga, dan pakar industri.",
          "Aspirasi Kendiri (Self-Aspirations): Memupuk semangat mengubah komuniti berasaskan kebolehan siber."
        ]
      },
      explanation: "Model Pembelajaran Pelajar (Student Learning Model) meletakkan murid di kerusi pemandu. Hubungan murid-guru berubah menjadi rakan pembelajaran, di mana guru tidak lagi mengawal segala perkara tetapi mendorong pengembaraan intelek pelajar.",
      takeaway: "Murid yang tahu cara belajar akan terus belajar sepanjang hayatnya."
    }
  ],
  3: [
    {
      id: 1,
      title: "Standard ISTE Guru (Educators)",
      badge: "Slide 1 / 5",
      subtitle: "Melangkah daripada Pengajar ke Pemacu Inovasi",
      visualType: "grid",
      visualData: {
        items: [
          { title: "Pemelajar Sepanjang Hayat", desc: "Meneroka teknik pedagogi digital baharu secara berterusan.", icon: "Bookmark" },
          { title: "Pemimpin Perubahan", desc: "Mengupayakan rakan guru lain bagi mengadopsi amalan digital.", icon: "Award", highlight: true },
          { title: "Pereka Bentuk Pembelajaran", desc: "Merangka instruksional digital yang inklusif dan progresif.", icon: "Palette" }
        ]
      },
      explanation: "Piawaian ISTE untuk Pendidik menuntut anjakan peranan. Guru bukan lagi penyampai kandungan, tetapi pereka bentuk pengupayaan digital, penganalisis data respons murid, dan pembimbing sahsiah siber.",
      takeaway: "Guru era digital yang berkesan harus menjadi pelajar digital yang paling aktif terlebih dahulu."
    },
    {
      id: 2,
      title: "6C Pembelajaran Bermakna (Deep Learning)",
      badge: "Slide 2 / 5",
      subtitle: "Kompetensi Utama Kerangka Michael Fullan",
      visualType: "diagram",
      visualData: {
        title: "Tunas Sahsiah & Intelektual 6C",
        items: [
          { title: "Character, Citizenship", desc: "Sahsiah (kecekalan, disiplin) & Kewarganegaraan (kesedaran tamadun & alam).", icon: "Smile" },
          { title: "Collaboration, Communication", desc: "Kolaborasi (bekerja berpasukan) & Komunikasi (menyalur mesej berkesan).", icon: "MessageCircle" },
          { title: "Creativity, Critical Thinking", desc: "Kreativiti (reka cipta luar kotak) & Pemikiran Kritis (penilaian isu kompleks).", icon: "Compass", highlight: true }
        ]
      },
      explanation: "Siri standard 6C adalah tonggak rujukan dalam membina kemanusiaan bermakna di tengah kepesatan automasi AI. Murid yang menguasai 6C mampu menghadapi apa jua kerumitan isu dunia nyata dengan sifat empati dan kepimpinan jitu.",
      takeaway: "Pembelajaran bermakna memandu murid melahirkan impak kebaikan jasmani dan rohani."
    },
    {
      id: 3,
      title: "Empat Elemen Pemacu Deep Learning",
      badge: "Slide 3 / 5",
      subtitle: "Ekosistem Menjayakan Pembelajaran Bermakna",
      visualType: "compare",
      visualData: {
        headers: ["Elemen Pemacu", "Definisi Praktikal", "Aplikasi Sebenar"],
        rows: [
          ["Rakan Pembelajaran", "Interaksi baharu yang membuang hierarki kaku.", "Murid membina bahan projek bersama pensyarah/pakar luar."],
          ["Persekitaran Belajar", "Zon belajar yang fleksibel dan merangsang minda.", "Mengatur bilik darjah hibrid dengan sudut reka-cipta fizikal."],
          ["Amalan Pedagogi", "Pendekatan berasaskan penyelesaian masalah sebenar.", "Pelaksanaan Flipped Classroom dan Problem-Based Learning."],
          ["Pemanfaatan Digital", "Guna teknologi bagi mempermudah capaian kognitif.", "Menggunakan visualisasi 3D AR atau sistem pangkalan data awan."]
        ]
      },
      explanation: "Apabila empat domain ini disepadukan dalam perancangan kuliah, murid tidak akan merasa bosan atau tertekan. Interaksi yang dibina menjadi bermakna kerana disokong alatan pintar dalam ruang yang merangsang kebebasan kognitif.",
      takeaway: "Teknologi (Digital Leverage) hanyalah bernilai jika digerakkan oleh tiga komponen pemacu yang lain."
    },
    {
      id: 4,
      title: "Model 3E Liz Kolb",
      badge: "Slide 4 / 5",
      subtitle: "Menilai Impak Teknologi terhadap Kognitif Murid",
      visualType: "grid",
      visualData: {
        items: [
          { title: "Engage (Melibatkan)", desc: "Menarik perhatian murid secara terus kepada objektif belajar tanpa gangguan gangguan animasi siber kosong.", icon: "Target" },
          { title: "Enhance (Mempertingkat)", desc: "Membantu murid memahami konsep yang abstrak dan sukar dengan visualisasi interaktif.", icon: "ChevronsUp", highlight: true },
          { title: "Extend (Meluaskan)", desc: "Meluaskan skop pembelajaran di luar batasan masa kelas harian hingga menyentuh kehidupan harian murid.", icon: "Maximize" }
        ]
      },
      explanation: "Kerangka 3E membela hak murid daripada diperdaya oleh gajet hiasan. Guru menggunakan 3E untuk menimbang sama ada sesuatu aplikasi siber yang dipilih benar-benar mempertingkatkan kefahaman murid atau sekadar pembaziran masa.",
      takeaway: "Hancurkan ilusi kecanggihan; pastikan setiap klik membina langkah ilmu murid."
    },
    {
      id: 5,
      title: "Model 3R Daggett: Aras Ketegasan",
      badge: "Slide 5 / 5",
      subtitle: "Sinergi Kognitif, Konteks, dan Emosi",
      visualType: "takeaway",
      visualData: {
        points: [
          "Rigor (Ketegasan Kognitif): Mencabar kecerdasan minda menerusi tugasan analitikal beraras tinggi.",
          "Relevance (Kerelevanan): Menghubungkaitkan isi kandungan pelajaran dengan kerjaya dan isu semasa.",
          "Relationship (Hubungan Empati): Membina jambatan kasih sayang dan hormat antara guru, murid, dan masyarakat."
        ]
      },
      explanation: "Model 3R menekankan bahawa kehebatan akademik (Rigor) tidak akan membawa kesan jika murid tidak melihat kepentingan tajuk tersebut dalam dunia luar (Relevance). Keduan-duanya pula memerlukan tapak emosi sosial yang stabil (Relationship).",
      takeaway: "Reka bentuk pelajaran yang hebat menyentuh minda (Rigor) dan jiwa (Relationship) murid."
    }
  ],
  4: [
    {
      id: 1,
      title: "Model PdPc Aktif Kontemporari",
      badge: "Slide 1 / 5",
      subtitle: "Menumbangkan Budaya Kuliah Pasif Satu Hala",
      visualType: "grid",
      visualData: {
        items: [
          { title: "Flipped Classroom", desc: "Teori dipelajari di rumah; waktu kelas digunakan sepenuhnya untuk diskusi dan amali.", icon: "RefreshCw", highlight: true },
          { title: "Problem-Based (PBL)", desc: "Menyelesaikan cabaran isu sebenar bermula dengan soalan pencetus kritis.", icon: "HelpCircle" },
          { title: "Project-Based Learning", desc: "Membina sebuah artifak digital konkrit bagi mempamerkan siri kecekapan.", icon: "Briefcase" }
        ]
      },
      explanation: "PdPc (Pembelajaran dan Pemudahcaraan) Abad ke-21 mengalihkan peranan murid daripada penerima maklumat pasif kepada rakan pembina ilmu. Kelas yang dikuasai model flipped meningkatkan keupayaan penguasaan konsep berbanding pembelajaran tradisi.",
      takeaway: "Masa berharga dalam bilik darjah adalah bertujuan untuk penyelesaian isu kreatif, bukan mendengar ceramah panjang."
    },
    {
      id: 2,
      title: "Sistem Pentaksiran Formatif Digital",
      badge: "Slide 2 / 5",
      subtitle: "Respons Pantas bagi Pembelajaran Masa Nyata",
      visualType: "diagram",
      visualData: {
        title: "Penilaian Formatif Berasaskan Gamifikasi",
        items: [
          { title: "Maklumbalas Instan", desc: "Pendidik mengukur kefahaman murid dalam saat itu juga menerusi data instan (Mentimeter, Quizizz).", icon: "Zap" },
          { title: "Diagnosis Terarah", desc: "Mengenal pasti kelemahan konsep tanpa menunggu ujian pertengahan tahun yang memenatkan.", icon: "Activity", highlight: true }
        ]
      },
      explanation: "Ujian formatif siber mengubah persepsi murid terhadap peperiksaan. Dengan menyuntik unsur gamifikasi, maklum balas pembetulan disalurkan serta-merta tanpa mendatangkan kebimbangan psikologi yang tinggi kepada murid.",
      takeaway: "Pentaksiran formatif adalah lampu suluh untuk mengemudikan arah PdP harian."
    },
    {
      id: 3,
      title: "Portfolio Digital Sebagai Alternatif",
      badge: "Slide 3 / 5",
      subtitle: "Merekodkan Jejak Proses Intelektual Murid secara Naratif",
      visualType: "compare",
      visualData: {
        headers: ["Kriteria", "Pentaksiran Bertulis Tradisional", "Portfolio Digital (E-Portfolio)"],
        rows: [
          ["Bentuk Rekod", "Ujian dwi-mingguan bertulis di kertas tunggal.", "Google Sites/Padlet menghimpunkan video, teks, audio, dan gambar."],
          ["Fokus Pengukuran", "Mengukur ingatan fakta jangka masa pendek.", "Mengukur pertumbuhan kompetensi, refleksi kendiri, dan kreativiti."],
          ["Kebebasan Murid", "Format jawapan tegar mengikut skema tunggal.", "Murid bebas menyusun estetika persembahan penemuan projek."]
        ]
      },
      explanation: "E-portfolio melatih murid untuk menjadi pencerita yang kritikal terhadap perjalanan pengajian mereka sendiri. Mereka menilai kerja terbaik mereka, membuat pembetulan berdasarkan refleksi kendiri, dan berkongsi bakat dengan audiens luar.",
      takeaway: "Portfolio mengukur perkembangan murid secara holistik dan berperikemanusiaan."
    },
    {
      id: 4,
      title: "Elemen Pengurusan Bilik Darjah Digital",
      badge: "Slide 4 / 5",
      subtitle: "Mengawal Aliran Interaksi Fizikal & Maya",
      visualType: "grid",
      visualData: {
        items: [
          { title: "Giliran Peranti (Device Rotation)", desc: "Menyusun sistem penggiliran stesen jika bekalan gajet sekolah terhad.", icon: "Layers" },
          { title: "SOP Penggunaan", desc: "Menetapkan arahan bila masa peranti perlu dibuka, ditutup, atau diterbalikkan.", icon: "Clipboard" },
          { title: "Kesejahteraan Fizikal", desc: "Menerapkan senaman regangan mata dan postur badan bagi mengurangkan keletihan skrin.", icon: "Activity" },
          { title: "Empati Digital", desc: "Melahirkan iklim sokongan emosi sosial sesama murid dalam ruang perbincangan maya.", icon: "Heart", highlight: true }
        ]
      },
      explanation: "Bilik darjah yang dilengkapi teknologi boleh menjadi huru-hara tanpa pengurusan harian yang cekap. Guru mesti menetapkan peraturan fizikal yang jelas, termasuk adab meletakkan gajet di atas meja (SOP) dan menjaga ergonomi murid.",
      takeaway: "Disiplin dan adab penggunaan peranti adalah benteng daripada gangguan fokus belajar."
    },
    {
      id: 5,
      title: "Senarai Alatan Formatif Alternatif",
      badge: "Slide 5 / 5",
      subtitle: "Rekomendasi Aplikasi Mengikut Domain Pentaksiran",
      visualType: "takeaway",
      visualData: {
        points: [
          "Borang Tinjauan Pendapat & Suhu Emosi: Mentimeter, Padlet, Google Forms.",
          "Kuiz Santai & Gamifikasi: Quizizz, Kahoot, Wordwall, Blooket.",
          "Diskusi Kelas & Refleksi Suara: Flip (asalnya Flipgrid) untuk rakaman ulasan video pendek.",
          "Pencerahan Konsep Kreatif: Canva, Miro Interactive Board."
        ]
      },
      explanation: "Penyediaan bahan pentaksiran siber alternatif membolehkan guru memaksimumkan kepelbagaian profil kecerdasan murid. Pelajar yang pemalu membentang bercakap di hadapan kelas kini boleh bersuara lantang menerusi portfolio Padlet atau video Flip.",
      takeaway: "Bahan bantu mengajar digital memperluaskan keadilan akses kognitif untuk semua murid."
    }
  ],
  5: [
    {
      id: 1,
      title: "Evolusi Landskap LMS",
      badge: "Slide 1 / 5",
      subtitle: "Dari Meja Komputer ke Segenap Ruang Kehidupan",
      visualType: "grid",
      visualData: {
        items: [
          { title: "e-Learning", desc: "Belajar secara elektronik berpandukan komputer peribadi di pejabat/bilik.", icon: "Laptop" },
          { title: "m-Learning", desc: "Pembelajaran mudah alih menggunakan peranti pintar (mudah alih). Fokus microlearning.", icon: "Smartphone", highlight: true },
          { title: "u-Learning", desc: "Ubiquitous learning; belajar tanpa sempadan geografi memanfaatkan penderia IoT.", icon: "Anchor" }
        ]
      },
      explanation: "Sistem Pengurusan Pembelajaran (LMS) telah berevolusi daripada portal statik kepada persekitaran yang serba ada (Ubiquitous Learning). Pembelajaran tidak lagi terhad di dalam bilik komputer siber, tetapi boleh berlaku di tepi jalan sambil mengimbas penderia lokasi IoT.",
      takeaway: "LMS moden harus menyederhanakan kandungan dalam bentuk bit maklumat kecil yang mesra peranti pintar."
    },
    {
      id: 2,
      title: "Massive Open Online Courses (MOOC)",
      badge: "Slide 2 / 5",
      subtitle: "Pintu Ilmu Sejagat Tanpa Had Pendaftaran",
      visualType: "diagram",
      visualData: {
        title: "Perbandingan Skala MOOC",
        items: [
          { title: "Massive & Open", desc: "Boleh disertai oleh puluhan ribu murid secara serentak di mana jua, tanpa yuran pendaftaran wajib.", icon: "Globe" },
          { title: "Online Course", desc: "Disertakan jadual kuliah kendiri, forum komuniti, pengiktirafan lencana siber, dan penilaian automatik.", icon: "BookOpen", highlight: true }
        ]
      },
      explanation: "MOOC menawarkan revolusi akses pendidikan global. Pelajar sekolah di Malaysia boleh mengambil unit kursus astrofizik percuma daripada Universiti Harvard menerusi edX, melepasi kekangan kewangan dan kedudukan keluarga asal.",
      takeaway: "MOOC memupuk budaya 'Capaian Adil Ilmu' untuk seluruh umat manusia."
    },
    {
      id: 3,
      title: "Sumber Pendidikan Terbuka (OER)",
      badge: "Slide 3 / 5",
      subtitle: "Berkongsi Kekayaan Intelek Kepada Masyarakat",
      visualType: "compare",
      visualData: {
        headers: ["Ciri", "Bahan Hakcipta Tradisional", "Open Educational Resources (OER)"],
        rows: [
          ["Kos Akses", "Mahal, memerlukan pembelian lesen rasmi institusi.", "Percuma untuk digunakan oleh sesiapa sahaja siber."],
          ["Hak Pengubahsuaian", "Dilarang keras menyalin atau mengedit tanpa izin bertulis.", "Dibenarkan di bawah lesen seperti Creative Commons."],
          ["Contoh Platform", "Buku teks berlesen komersial syarikat swasta.", "OER Commons, Khan Academy, Wikipedia."]
        ]
      },
      explanation: "Sumber Pendidikan Terbuka (OER) memberi hak kepada pendidik dunia untuk menggunakan semula (Reuse), menyemak semula (Revise), mencampur kembali (Remix), menyimpan semula (Redistribute), dan mengedar semula bahan tanpa fobia melanggar undang-undang hak cipta global.",
      takeaway: "Menggunakan OER bermakna kita turut menyokong amalan kelestarian pendidikan."
    },
    {
      id: 4,
      title: "Meneroka Lesen Creative Commons",
      badge: "Slide 4 / 5",
      subtitle: "Merungkai Lencana Undang-undang OER",
      visualType: "grid",
      visualData: {
        items: [
          { title: "BY (Attribution)", desc: "Wajib memberikan kredit pengakuan kepada pengarang asal.", icon: "User" },
          { title: "NC (Non-Commercial)", desc: "Boleh diguna secara bebas tetapi dilarang mengaut keuntungan wang.", icon: "DollarSign", highlight: true },
          { title: "ND (No Derivatives)", desc: "Bahan boleh dikongsi tetapi dilarang diubah suai sama sekali.", icon: "Slash" },
          { title: "SA (Share Alike)", desc: "Hasil gubahan wajib diterbitkan semula dengan bentuk lesen yang serupa.", icon: "RefreshCw" }
        ]
      },
      explanation: "Lencana lesen Creative Commons (CC) membolehkan pembuat kandungan menetapkan sempadan hak cipta mereka secara mesra pengguna. Memahami gabungan simbol ini adalah penting agar bakal guru tidak melakukan kesalahan plagiarisme semasa menyediakan modul pengajaran.",
      takeaway: "Semak sentiasa petunjuk lesen bahan sebelum memulakan projek gubahan modul."
    },
    {
      id: 5,
      title: "Digital Learning Object (DLO)",
      badge: "Slide 5 / 5",
      subtitle: "Komponen Pengajaran Modular Pintar",
      visualType: "takeaway",
      visualData: {
        points: [
          "Mempunyai satu matlamat pelajaran yang spesifik dan jelas.",
          "Direka bentuk dalam segmen kecil (modular) yang fleksibel.",
          "Boleh digunakan semula (reusable) merentasi topik atau subjek pengajian lain.",
          "Mementingkan unsur interaktiviti, simulasi, dan mesra pengguna."
        ]
      },
      explanation: "DLO bertindak seperti 'lego' pembelajaran. Satu animasi interaktif yang dicipta untuk menunjukkan cara zarah air berkondensasi (DLO) boleh dimanfaatkan oleh pensyarah geografi (tajuk hujan) dan juga pendidik sains (tajuk keadaan jirim).",
      takeaway: "Bina bahan bantu mengajar dalam entiti modular kecil demi penjimatan usaha."
    }
  ],
  6: [
    {
      id: 1,
      title: "Teknologi Disruptif Era Pendidik",
      badge: "Slide 1 / 5",
      subtitle: "Kuasa Gamifikasi & GBL Merangsang Minda",
      visualType: "grid",
      visualData: {
        items: [
          { title: "Gamifikasi (Gamification)", desc: "Menyuntik mekanik permainan (mata, lencana, carta) ke kelas biasa.", icon: "Award" },
          { title: "Game-Based Learning", desc: "Menggunakan permainan komputer sebenar (cth: Minecraft) sebagai teras belajar.", icon: "Gamepad2", highlight: true },
          { title: "Motivasi Intrinsik", desc: "Mewujudkan rasa ingin tahu dan kepuasan menyelesaikan misteri teka-teki.", icon: "Heart" }
        ]
      },
      explanation: "Gamifikasi siber merangsang dopamine murid dengan cara yang bermanfaat. Mereka bersaing secara sihat mencapai puncak papan kedudukan kuiz tanpa menyedari mereka sedang menghafal siri fakta sains yang rumit.",
      takeaway: "Main dan belajar adalah rakan karib kognitif; gabungkannya dengan bijak."
    },
    {
      id: 2,
      title: "Dunia Pintar Imersif: AR vs VR",
      badge: "Slide 2 / 5",
      subtitle: "Menembusi Sempadan Persepsi Realiti",
      visualType: "diagram",
      visualData: {
        title: "Perbezaan Realiti Terimbuh & Maya",
        items: [
          { title: "Augmented Reality (AR)", desc: "Menindih lapisan visual 3D maya ke atas ruang fizikal kehidupan sebenar (cth: melihat hologram jantung di atas meja menggunakan telefon).", icon: "View" },
          { title: "Virtual Reality (VR)", desc: "Membawa pelajar masuk sepenuhnya secara emosional ke dalam persekitaran rekaan 360 darjah (cth: memakai gogel VR untuk meneroka dasar laut).", icon: "Eye", highlight: true }
        ]
      },
      explanation: "Dunia imersif mendemokrasikan pengalaman belajar murid. Murid dari sekolah luar bandar kini boleh 'melawat' muzium Louvre di Paris atau meneroka kawah gunung berapi aktif tanpa perlu meninggalkan kerusi darjah fizikal.",
      takeaway: "Teknologi imersif menukarkan pembacaan pasif kepada pengembaraan amali yang kukuh."
    },
    {
      id: 3,
      title: "Hypermedia & Teknologi Bantuan",
      badge: "Slide 3 / 5",
      subtitle: "Sokongan Keadilan Pembelajaran Pelajar Berkeperluan Khas",
      visualType: "compare",
      visualData: {
        headers: ["Keperluan Pelajar", "Teknologi Bantuan (Assistive Tech)", "Fungsi Kejayaan"],
        rows: [
          ["Pelajar Cacat Penglihatan (Blind)", "Pembaca Skrin (Screen Reader) & Braille paparan.", "Menterjemah teks web siber kepada suara audio atau sentuhan."],
          ["Pelajar Kurang Pendengaran (Deaf)", "Sari Kata Automatik (Auto-Caption) & isyarat visual.", "Merakam audio ucapan guru kepada teks masa nyata."],
          ["Pelajar Disleksia (Dyslexia)", "Fon khusus (Dyslexic Font) & Text-to-Speech.", "Membantu meluruskan kefahaman urutan abjad huruf."]
        ]
      },
      explanation: "Hypermedia menyambungkan teks, audio, video, dan animasi interaktif merentasi rangkaian maklumat tersuai harian. Manakala Teknologi Bantuan (Assistive Technology) memberikan jaminan bahawa sistem persekolahan kita tidak meminggirkan murid kurang upaya.",
      takeaway: "Keberkesanan teknologi diukur daripada bagaimana ia merapatkan jurang kemanusiaan."
    },
    {
      id: 4,
      title: "Internet of Things (IoT) & STEM",
      badge: "Slide 4 / 5",
      subtitle: "Pendidikan Berasaskan Data Penderia Dunia Sebenar",
      visualType: "grid",
      visualData: {
        items: [
          { title: "Sensor Pintar", desc: "Mengumpul data sebenar kelembapan tanah, suhu kelas, atau paras bunyi secara terus.", icon: "Cpu" },
          { title: "Automasi Arahan", desc: "Mengatur cara mikropemproses (Arduino/Microbit) melaksanakan tugas fizikal.", icon: "Terminal" },
          { title: "Integrasi STEM", desc: "Menghubungkan Sains, Teknologi, Kejuruteraan, dan Matematik bagi membina inovasi hijau.", icon: "Compass", highlight: true },
          { title: "Analitis Data", desc: "Melihat pola data siber terkumpul bagi membina ramulan ramalan saintifik.", icon: "LineChart" }
        ]
      },
      explanation: "Pendedahan konsep IoT (Internet Pelbagai Benda) melahirkan pemikiran pencipta dalam diri murid. Melalui mikro-komputer bajet rendah seperti Micro:bit, murid sekolah rendah sudah mampu membina projek menyiram pokok automatik berasaskan penderia kelembapan tanah.",
      takeaway: "STEM berasaskan IoT menghubungkan konsep rumus akademik dengan realiti fizikal harian."
    },
    {
      id: 5,
      title: "Impak Disruptif Masa Depan PdP",
      badge: "Slide 5 / 5",
      subtitle: "Perubahan Lanskap Pendidikan Bermula Hari Ini",
      visualType: "takeaway",
      visualData: {
        points: [
          "Kepintaran Buatan (AI) yang menawarkan laluan belajar tersuai (personalized learning paths).",
          "Muzium maya holografik di bilik darjah menggunakan peranti mampu milik.",
          "Analitis Tingkah Laku Kognitif (Learning Analytics) bagi mengesan awal risiko keciciran pelajar.",
          "Pendidikan Lestari berasaskan penderiaan ekosistem hijau sekolah."
        ]
      },
      explanation: "Asas Pembelajaran Digital bukan sekadar subjek akademik statik, ia adalah sistem pergerakan hidup. Guru yang bersedia mendepani inovasi disruptif akan kekal relevan membimbing minda pelajar merentas perubahan zaman.",
      takeaway: "Pilihlah untuk menjadi pengawal perubahan zaman siber, bukan mangsa ketinggalan."
    }
  ],
  7: [
    {
      id: 1,
      title: "Asas Pemikiran Komputasional",
      badge: "Slide 1 / 5",
      subtitle: "Seni Menyelesaikan Masalah Berskala Kompleks",
      visualType: "grid",
      visualData: {
        items: [
          { title: "Logik Sistematik", desc: "Menyusun hujah masalah mengikut kaedah sains komputer.", icon: "Trello" },
          { title: "Bukan Pengaturcaraan", desc: "Satu kemahiran pemikiran siber kognitif, bukan sekadar menulis kod sintaks.", icon: "Activity", highlight: true },
          { title: "Kebolehan Sejagat", desc: "Boleh digunakan merentasi subjek bahasa, geografi, mahupun muzik.", icon: "Shuffle" }
        ]
      },
      explanation: "Pemikiran Komputasional (Computational Thinking - CT) ialah proses berfikir meleraikan, memahami, dan merumuskan langkah penyelesaian yang boleh dilaksanakan secara cekap oleh manusia atau mesin komputer.",
      takeaway: "Menguasai CT melahirkan murid yang berupaya menyelesaikan masalah besar tanpa fobia kekeliruan."
    },
    {
      id: 2,
      title: "Leraian & Pengecaman Corak",
      badge: "Slide 2 / 5",
      subtitle: "Dua Tiang Terawal Menyiasat Masalah",
      visualType: "diagram",
      visualData: {
        title: "Langkah Siasatan Komputasional",
        items: [
          { title: "Decomposition (Leraian)", desc: "Memecahkan masalah besar mencabar kepada segmen-segmen kecil yang mudah diurus (cth: memecahkan tugasan membina aplikasi kepada reka bentuk, pangkalan data, dan pengujian).", icon: "Scissors" },
          { title: "Pattern Recognition", desc: "Mengenal pasti persamaan, trend, atau corak sejarah kognitif antara sub-masalah sedia ada bagi mempercepatkan kerja.", icon: "Eye", highlight: true }
        ]
      },
      explanation: "Apabila berhadapan cabaran, langkah pertama adalah 'Decomposition'. Jangan panik dengan saiz masalah tersebut. Selepas dileraikan, mulakan mengesan 'Pattern' bagi melihat sama ada penyelesaian masa lalu boleh diadaptasikan semula.",
      takeaway: "Masalah yang besar hanyalah himpunan masalah-masalah kecil yang belum dileraikan."
    },
    {
      id: 3,
      title: "Peniskalaan & Reka Bentuk Algoritma",
      badge: "Slide 3 / 5",
      subtitle: "Menyaring Intipati & Membina Resipi Solusi",
      visualType: "compare",
      visualData: {
        headers: ["Langkah Pemikiran", "Tindakan Kognitif", "Contoh Harian"],
        rows: [
          ["Abstraction (Peniskalaan)", "Mengabaikan butiran teknikal yang tidak penting; hanya fokus konsep teras.", "Membaca peta LRT tren tanpa memikirkan struktur saiz tanah asal."],
          ["Algorithm Design", "Membina satu senarai peraturan langkah-demi-langkah bagi menyelesaikan isu.", "Menyediakan resipi kek bertulis yang wajib dipatuhi mengikut urutan."]
        ]
      },
      explanation: "Dalam 'Abstraction', kita membuang segala 'bising' (noise) maklumat yang mengganggu tumpuan. Melalui 'Algorithm Design', kita menyusun resipi kerja bertulis yang jelas, yang membolehkan sebarang individu lain mengulangi hasil kerja kita dengan kejayaan yang serupa.",
      takeaway: "Algoritma yang baik mestilah ringkas, berkesan, dan mempunyai penghujung penamat yang jelas."
    },
    {
      id: 4,
      title: "Aktiviti Unplugged Computer Science",
      badge: "Slide 4 / 5",
      subtitle: "Mengajar Sains Komputer Tanpa Peranti Elektronik",
      visualType: "grid",
      visualData: {
        items: [
          { title: "Kod Isyarat Kad", desc: "Belajar asas nombor binari menggunakan kad hitungan bintik.", icon: "File" },
          { title: "Mata Grid Robot", desc: "Murid memberi arahan anak panah (algoritma) kepada murid lain bagi melintasi halangan grid lantai.", icon: "User" },
          { title: "Permainan Isih Guli", desc: "Menyusun guli mengikut saiz dengan logik Bubble Sort secara fizikal.", icon: "Sparkles", highlight: true },
          { title: "Teka Mesej Rahsia", desc: "Meneroka logik keselamatan siber menerusi kaedah kod kriptografi mudah.", icon: "Key" }
        ]
      },
      explanation: "Siswa pendidik tidak perlu berputus asa jika sekolah kekurangan makmal komputer. Pendekatan 'CS Unplugged' membuktikan bahawa konsep kognitif pemikiran komputasional boleh diajar dengan sangat seronok menggunakan kad kertas, tali guli, dan pergerakan fizikal.",
      takeaway: "Kehebatan pengajaran bukan bergantung pada bekalan elektrik, tetapi kreativiti pedagogi guru."
    },
    {
      id: 5,
      title: "Aplikasi CT Merentasi Kurikulum",
      badge: "Slide 5 / 5",
      subtitle: "Mengupayakan Pemikiran Sistematik Seluruh Subjek",
      visualType: "takeaway",
      visualData: {
        points: [
          "Bahasa Melayu: Meleraikan struktur ayat berdasarkan subjek dan predikat (Decomposition).",
          "Sejarah: Mengesan pola kebangkitan dan kejatuhan kerajaan silam (Pattern Recognition).",
          "Geografi: Membuat rumusan siri iklim benua dengan mengabaikan warna peta (Abstraction).",
          "Matematik: Menulis formula matematik bertulis untuk mengira luas poligon (Algorithm)."
        ]
      },
      explanation: "Mengaplikasikan pemikiran komputasional merentasi sains sosial membela kecekapan murid dalam menyelesaikan masalah kehidupan seharian mereka. Ini membantu melahirkan intelek murid yang tersusun, logik, dan berdaya hujah tinggi.",
      takeaway: "Fikiran komputasional ialah bahasa asas penyelesaian masalah abad ke-21."
    }
  ],
  8: [
    {
      id: 1,
      title: "Kewarganegaraan Digital Lestari",
      badge: "Slide 1 / 5",
      subtitle: "Membina Sahsiah dan Empati Sejagat di Ruang Siber",
      visualType: "grid",
      visualData: {
        items: [
          { title: "Etika Siber (Netiket)", desc: "Adab berkomunikasi, melarang ucapan benci dan amalan toksik.", icon: "Heart", highlight: true },
          { title: "Cyber Security", desc: "Melindungi kata laluan siber, menghindari penggodaman data peribadi.", icon: "Lock" },
          { title: "Kesihatan Siber", desc: "Mengawal masa penggunaan gajet demi kesihatan fizikal dan mental.", icon: "LifeBuoy" }
        ]
      },
      explanation: "Kewarganegaraan digital (Digital Citizenship) mengajar kita cara menggunakan internet secara berkesan, selamat, dan bertamadun. Ia meletakkan sempadan adab moral dalam interaksi maya.",
      takeaway: "Kelakuan kita di media siber mencerminkan ketinggian intelek dan sahsiah peribadi kita sedia ada."
    },
    {
      id: 2,
      title: "9 Elemen Dr. Mike Ribble",
      badge: "Slide 2 / 5",
      subtitle: "Tiga Tonggak Utama Rujukan Warganegara Digital",
      visualType: "diagram",
      visualData: {
        title: "Tiga Tiang Utama Ribble",
        items: [
          { title: "Respect (Hormat)", desc: "Akses digital yang adil, netiket siber, dan undang-undang hak cipta siber.", icon: "Smile" },
          { title: "Educate (Didik)", desc: "Celik komunikasi digital, celik maklumat kritis, dan celik perdagangan siber.", icon: "BookOpen", highlight: true },
          { title: "Protect (Lindungi)", desc: "Hak dan tanggungjawab siber, keselamatan siber, serta kesihatan fizikal mental murid.", icon: "Shield" }
        ]
      },
      explanation: "Kerangka 9 elemen oleh Dr. Mike Ribble membahagikan peranan kita kepada tiga paksi tindakan: REP (Respect, Educate, Protect). Ini memastikan sistem siber kekal selamat sebagai persekitaran pertumbuhan minda masyarakat.",
      takeaway: "Jadilah warganegara digital yang sentiasa menghormati, mendidik, dan melindungi komuniti siber."
    },
    {
      id: 3,
      title: "Kepentingan Jejak Digital (Digital Footprint)",
      badge: "Slide 3 / 5",
      subtitle: "Memahami Bagaimana Internet Mengingat Segala Klik Anda",
      visualType: "compare",
      visualData: {
        headers: ["Jenis Jejak", "Huraian Kelakuan", "Implikasi Masa Hadapan"],
        rows: [
          ["Jejak Aktif (Active Footprint)", "Status gambar, hantaran pendapat yang kita taip sendiri.", "Dilihat oleh majikan kerja atau panel penilai temubual biasiswa IPG."],
          ["Jejak Pasif (Passive Footprint)", "Kuki pelayar web, rekod lokasi GPS, laman web yang dilawati.", "Digunakan oleh syarikat pengiklan siber bagi menjual barangan."],
          ["Jejak Positif", "Perkongsian bahan akademik, artikel ulasan isu, dan sumbangan komuniti.", "Meningkatkan reputasi profesional pendidik digital cemerlang."]
        ]
      },
      explanation: "Setiap carian peranti, ulasan media sosial, dan pautan kegemaran akan disalin dan disimpan secara kekal dalam pangkalan data global. Jejak siber kita sukar dipadam. Oleh itu, pamerkan profesionalisme yang tulen di alam maya.",
      takeaway: "Fikir sebelum menolak butang 'Share' - jejak siber anda mewakili masa depan anda."
    },
    {
      id: 4,
      title: "Undang-Undang Siber & Buli Siber",
      badge: "Slide 4 / 5",
      subtitle: "Memahami Landasan Amalan Akta Undang-Undang",
      visualType: "grid",
      visualData: {
        items: [
          { title: "Akta 588 Malaysia", desc: "Akta Komunikasi dan Multimedia 1998; menghalang penyebaran berita palsu siber.", icon: "Shield" },
          { title: "Buli Siber (Cyberbullying)", desc: "Ugutan siber, gangguan berterusan siber, atau penyebaran keaiban mangsa.", icon: "AlertOctagon", highlight: true },
          { title: "Hak Cipta Siber", desc: "Mematuhi keizinan penulisan, melarang keras tindakan cetak rompak e-buku akademik.", icon: "Lock" },
          { title: "Mitigasi Ancaman", desc: "Melaporkan kes ugutan siber ke saluran aduan rasmi MCMC (SKMM) secara telus.", icon: "Shield" }
        ]
      },
      explanation: "Kebebasan bersuara bukanlah lesen bebas untuk mencaci rupa atau membuli mangsa. Malaysia menguatkuasakan Akta Komunikasi dan Multimedia 1998 bagi menghukum pesalah siber. Sebagai guru, pastikan murid dididik menjauhi jenayah buli siber.",
      takeaway: "Buli siber membunuh jiwa mangsa; peranginya dengan maklumat empati digital."
    },
    {
      id: 5,
      title: "Langkah Amalan Keselamatan Siber Kendiri",
      badge: "Slide 5 / 5",
      subtitle: "Amalan Terbaik Menjaga Aset Maya",
      visualType: "takeaway",
      visualData: {
        points: [
          "Membina kata laluan yang kuat (paduan huruf besar, nombor, dan simbol khusus).",
          "Mengaktifkan Pengesahan Dua Faktor (2FA) di kesemua akaun portal e-mel rasmi.",
          "Dilarang mengetik pautan SMS / e-mel Phishing yang menjanjikan hadiah wang palsu.",
          "Sentiasa mengemas kini (update) sistem keselamatan telefon pintar ke versi terkini."
        ]
      },
      explanation: "Keselamatan siber bukanlah sesuatu yang leceh, melainkan pelindung maruah data peribadi kita. Penjenayah siber mengeksploitasi kelonggaran perhatian kita untuk mencuri data biometrik, rekod kad bank, atau fail peribadi.",
      takeaway: "Sikap berhati-hati adalah pelindung siber yang paling jitu."
    }
  ]
};

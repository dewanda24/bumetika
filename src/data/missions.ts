import { Mission } from '../types/mission';

export const BUMETIKA_MISSIONS: Mission[] = [
  // ==========================================
  // BAB 1 — 🌳 SENSUS HIJAU
  // ==========================================
  {
    id: 1,
    chapter: 1,
    title: 'Sensus Hijau',
    subtitle: 'Menghitung Aset Bumi Sekolah',
    icon: '🌳',
    color: '#10b981',
    gradient: 'linear-gradient(135deg, #10b981, #047857)',
    mathTopic: 'Bilangan Cacah s.d. 100.000 & Nilai Tempat',
    mathBadge: 'Bilangan Cacah',
    environmentalTheme: 'Konservasi Keanekaragaman Hayati Sekolah',
    storyIntro: 'Sekolah ingin mengetahui seberapa banyak aset hijau dan perlengkapan ramah lingkungan yang dimiliki. Guru memberikan mandat khusus: "Bantu Penjaga Bumi melakukan sensus sekolah secara akurat!"',
    problemStatement: 'Data aset hijau sekolah terkumpul dalam angka-angka besar yang belum teratur. Susun dan analisis nilai tempatnya agar kepala sekolah tahu mana aset yang perlu dilindungi.',
    learningGoals: [
      'Membaca dan menulis bilangan cacah hingga 100.000',
      'Menentukan nilai tempat (Puluh Ribuan, Ribuan, Ratusan, Puluhan, Satuan)',
      'Membandingkan dan mengurutkan jumlah aset hijau sekolah'
    ],
    environmentGoal: 'Memetakan total pohon, bibit tanaman, pot resapan, tumbler, dan tempat sampah terpilah di sekolah.',
    steps: [
      {
        id: 'b1-s1',
        stepNumber: 1,
        type: 'story',
        title: 'Misi Penjaga Bumi',
        instruction: 'Dengarkan arahan dari Kepala Sekolah dan Koordinator Lingkungan.',
        narrative: 'Hari ini lonceng sekolah berbunyi bukan untuk memulai ulangan, tetapi untuk meluncurkan Sensus Hijau! Halaman sekolah kita seluas 5.000 m² menyimpan ribuan pohon, tanaman obat, pot gantung, hingga tumbler siswa. Namun, tidak ada data pasti berapa jumlah totalnya. Jika kita tidak tahu apa yang kita miliki, bagaimana kita bisa menjaganya?',
        reward: { pilar: 'eksplorasi', points: 15, label: 'Langkah Pertama Penjaga Bumi' }
      },
      {
        id: 'b1-s2',
        stepNumber: 2,
        type: 'observe',
        title: 'Amati Lingkungan Sekolah',
        instruction: 'Perhatikan 5 kategori aset hijau yang tersebar di area sekolah.',
        observationItems: [
          { label: 'Pohon Pelindung', count: 24, icon: '🌲', detail: 'Pohon trembesi dan mahoni penyejuk udara' },
          { label: 'Tanaman Obat & Bunga', count: 685, icon: '🌿', detail: 'Tumbuh subur di taman depan tiap kelas' },
          { label: 'Pot Resapan & Gantung', count: 120, icon: '🪴', detail: 'Membantu penyerapan air dan estetika' },
          { label: 'Tumbler Mandiri Siswa', count: 1240, icon: '🍶', detail: 'Pengurangan botol plastik sekali pakai' },
          { label: 'Tempat Sampah Terpilah', count: 48, icon: '🗑️', detail: '3 warna: Organik, Anorganik, dan B3' }
        ],
        reward: { pilar: 'eksplorasi', points: 20, label: 'Ketelitian Pengamatan' }
      },
      {
        id: 'b1-s3',
        stepNumber: 3,
        type: 'unplug',
        title: 'Aktivitas Fisik: Sensus Tim',
        instruction: 'Lakukan penghitungan fisik bersama regu kelasmu di halaman sekolah.',
        unplugActivity: {
          task: 'Bagi kelas menjadi 5 kelompok kecil. Masing-masing membawa papan jalan dan mencatat aset nyata di zona yang ditentukan.',
          materials: ['Kapur/stiker penanda pohon', 'Kertas sensus tim', 'Alat tulis'],
          checklist: [
            'Kelompok A: Menghitung pohon pelindung utama',
            'Kelompok B: Menghitung pot di koridor sekolah',
            'Kelompok C: Menghitung tumbler aktif di ruang kelas',
            'Kelompok D: Menghitung titik komposter & tong sampah'
          ]
        },
        reward: { pilar: 'kolaborasi', points: 25, label: 'Sinergi Regu Sensus' }
      },
      {
        id: 'b1-s4',
        stepNumber: 4,
        type: 'concept',
        title: 'Temukan Konsep: Nilai Tempat',
        instruction: 'Pahami bagaimana sebuah angka besar dibaca berdasarkan rumah nilai tempatnya.',
        conceptHighlight: {
          mathTopic: 'Nilai Tempat Bilangan Cacah s.d. 100.000',
          summary: 'Setiap posisi digit memiliki kelipatan sepuluh dari posisi di sebelah kanannya.',
          formulaOrRule: '26.932 = (2 × 10.000) + (6 × 1.000) + (9 × 100) + (3 × 10) + (2 × 1)',
          keyPoints: [
            'Puluh Ribuan bernilai 10.000-an',
            'Ribuan bernilai 1.000-an',
            'Ratusan bernilai 100-an',
            'Puluhan bernilai 10-an',
            'Satuan bernilai 1-an'
          ]
        },
        reward: { pilar: 'pemahaman', points: 30, label: 'Master Nilai Tempat' }
      },
      {
        id: 'b1-s5',
        stepNumber: 5,
        type: 'plug_interactive',
        title: 'Sensus Builder Digital',
        instruction: 'Seret dan susun digit-digit data aset hijau ke kotak nilai tempat yang tepat!',
        simulatorType: 'sensus_builder',
        simulatorConfig: {
          targetNumber: 26932,
          contextLabel: 'Total Daun Bibit & Aset Hijau Sekolah: 26.932'
        },
        reward: { pilar: 'pemahaman', points: 35, label: 'Arsitek Bilangan Hijau' }
      },
      {
        id: 'b1-s6',
        stepNumber: 6,
        type: 'challenge',
        title: 'Tantangan: Bandingkan & Urutkan',
        instruction: 'Bandingkan data sensus dari dua sekolah mitra hijau.',
        challengeQuestion: {
          question: 'Sekolah Alam memiliki 34.520 aset tanaman, sedangkan SDN Hijau Lestari memiliki 34.250 aset. Sekolah manakah yang memiliki aset lebih banyak dan mengapa?',
          options: [
            { text: 'SDN Hijau Lestari, karena angka 5 ada di tempat puluhan.', isCorrect: false, feedback: 'Kurang tepat. Cek nilai tempat ratusan terlebih dahulu.' },
            { text: 'Sekolah Alam, karena pada nilai tempat Ratusan, 500 lebih besar dari 200.', isCorrect: true, feedback: 'Luar biasa! Setelah puluh ribuan dan ribuan sama (34.000), kita bandingkan ratusan (500 > 200).' },
            { text: 'Keduanya sama persis karena digit pembentuknya sama.', isCorrect: false, feedback: 'Ingat, posisi digit menentukan nilai nilainya!' }
          ],
          explanation: 'Dalam membandingkan bilangan cacah, bandingkan digit paling kiri (terbesar). Jika sama, geser ke nilai tempat sebelah kanannya.'
        },
        reward: { pilar: 'strategi', points: 25, label: 'Analisis Komparatif' }
      },
      {
        id: 'b1-s7',
        stepNumber: 7,
        type: 'decision',
        title: 'Keputusan: Prioritas Konservasi',
        instruction: 'Sebagai Ketua Satgas Sensus, tentukan langkah prioritas sekolah.',
        decisionPrompt: {
          scenario: 'Data sensus menunjukkan: Tumbler siswa = 1.240, Pohon rindang = 24, Pot resapan = 120. Namun area timur sekolah mengalami suhu panas 34°C karena gersang.',
          options: [
            { id: 'opt1', title: 'Prioritaskan Bibit Pohon Rindang (+50 bibit)', impact: 'Menurunkan suhu mikro sekolah dan menaikan aset pohon', ecoScore: 95 },
            { id: 'opt2', title: 'Hanya menambah tempat sampah', impact: 'Sampah tertampung tapi area tetap panas', ecoScore: 60 }
          ]
        },
        reward: { pilar: 'strategi', points: 20, label: 'Pengambil Kebijakan Ekologis' }
      },
      {
        id: 'b1-s8',
        stepNumber: 8,
        type: 'action',
        title: 'Aksi Nyata: Kartu Sensus Kelas',
        instruction: 'Tuliskan komitmen kelasmu berdasarkan data sensus yang telah diverifikasi.',
        actionTask: {
          title: 'Pembuatan Kartu Sensus Hijau Kelas',
          description: 'Isi papan pengumuman kelas dengan data sensus dan tempelkan stiker adopsi tanaman untuk setiap meja kelompok.',
          fieldOutputs: ['Jumlah tanaman yang diadopsi kelas', 'Jadwal siram mingguan', 'Nama duta sensus']
        },
        reward: { pilar: 'aksi', points: 30, label: 'Duta Sensus Aktif' }
      },
      {
        id: 'b1-s9',
        stepNumber: 9,
        type: 'reflection',
        title: 'Refleksi Numerasi Lingkungan',
        instruction: 'Tuliskan refleksimu di jurnal Penjaga Bumi.',
        reflectionQuestion: {
          prompt: 'Mengapa pemahaman nilai tempat sangat penting ketika kita mendata ribuan pohon atau aset bumi?',
          promptHelper: 'Bayangkan jika angka 2 pada 26.932 tertukar posisinya ke satuan, apa dampaknya terhadap perencanaan sekolah?'
        },
        reward: { pilar: 'pemahaman', points: 20, label: 'Renungan Penjaga Bumi' }
      },
      {
        id: 'b1-s10',
        stepNumber: 10,
        type: 'complete',
        title: 'Misi Sensus Hijau Tuntas!',
        instruction: 'Kamu telah berhasil menyelesaikan Misi Bab 1 dengan gemilang.',
        narrative: 'Selamat! Data sensus hijau sekolah kini tersusun rapi dengan nilai tempat yang tepat. Kepala Sekolah menyetujui program penanaman 50 pohon baru berkat datamu yang akurat!',
        reward: { pilar: 'aksi', points: 50, label: 'Lencana Penjaga Bumi Bab 1' }
      }
    ]
  },

  // ==========================================
  // BAB 2 — 🔄 JADWAL PENJAGA KEBUN
  // ==========================================
  {
    id: 2,
    chapter: 2,
    title: 'Jadwal Penjaga Kebun',
    subtitle: 'Harmoni Penyiraman dengan KPK & FPB',
    icon: '🔄',
    color: '#0284c7',
    gradient: 'linear-gradient(135deg, #0284c7, #0369a1)',
    mathTopic: 'Kelipatan, Faktor, KPK & FPB',
    mathBadge: 'KPK & FPB',
    environmentalTheme: 'Manajemen Air Kebun Permakultur',
    storyIntro: 'Kebun sekolah dirawat oleh 3 kelompok siswa dengan jadwal penyiraman berbeda: Kelompok A setiap 3 hari, Kelompok B setiap 5 hari, dan Kelompok C setiap 6 hari. Kapan mereka akan bertemu bersamaan di kebun?',
    problemStatement: 'Tanpa sinkronisasi jadwal, kebun bisa disiram berlebihan di hari yang sama atau kering berhari-hari. Tentukan KPK untuk jadwal siram bersama dan gunakan FPB untuk membagikan 24 bibit secara adil!',
    learningGoals: [
      'Menentukan kelipatan persekutuan terkecil (KPK) dari 3 bilangan',
      'Menentukan faktor persekutuan terbesar (FPB) untuk pembagian rata',
      'Menyusun jadwal piket kebun yang adil dan efisien'
    ],
    environmentGoal: 'Menghemat penggunaan air siraman dan memastikan kebun terawat setiap hari tanpa over-watering.',
    steps: [
      {
        id: 'b2-s1',
        stepNumber: 1,
        type: 'story',
        title: 'Tiga Kelompok, Tiga Ritme',
        instruction: 'Pahami dilema penjadwalan di kebun permakultur sekolah.',
        narrative: 'Kelompok Mawar menyiram kebun setiap 3 hari sekali. Kelompok Melati menyiram setiap 5 hari sekali, dan Kelompok Kenanga setiap 6 hari sekali. Mereka ingin mengadakan rapat koordinasi akbar di kebun saat ketiga kelompok bertugas di hari yang sama. Di hari ke berapa mereka akan bertemu?',
        reward: { pilar: 'eksplorasi', points: 15, label: 'Penjelajah Ritme Kebun' }
      },
      {
        id: 'b2-s2',
        stepNumber: 2,
        type: 'observe',
        title: 'Amati Ritme Siram',
        instruction: 'Perhatikan kalender tugas masing-masing kelompok.',
        observationItems: [
          { label: 'Kelompok A (Mawar)', icon: '💧', detail: 'Menyiram setiap 3 hari: Hari 3, 6, 9, 12, 15, 18, 21, 24, 27, 30...' },
          { label: 'Kelompok B (Melati)', icon: '🌱', detail: 'Menyiram setiap 5 hari: Hari 5, 10, 15, 20, 25, 30, 35...' },
          { label: 'Kelompok C (Kenanga)', icon: '🌿', detail: 'Menyiram setiap 6 hari: Hari 6, 12, 18, 24, 30, 36...' }
        ],
        reward: { pilar: 'eksplorasi', points: 20, label: 'Pencatat Pola Hari' }
      },
      {
        id: 'b2-s3',
        stepNumber: 3,
        type: 'unplug',
        title: 'Simulasi Kartu Kalender Kelas',
        instruction: 'Tempelkan kartu warna di papan kalender kelas.',
        unplugActivity: {
          task: 'Gunakan kalender dinding 1 bulan (30 hari). Tempelkan stiker biru untuk kelipatan 3, stiker hijau untuk kelipatan 5, dan stiker kuning untuk kelipatan 6.',
          materials: ['Kalender 30 hari', '3 warna stiker penanda', 'Tabel kelipatan'],
          checklist: [
            'Tandai semua kelipatan 3 sampai 30',
            'Tandai semua kelipatan 5 sampai 30',
            'Tandai semua kelipatan 6 sampai 30',
            'Cari tanggal di mana ketiga warna stiker bertumpuk!'
          ]
        },
        reward: { pilar: 'kolaborasi', points: 25, label: 'Sinkronisasi Fisik' }
      },
      {
        id: 'b2-s4',
        stepNumber: 4,
        type: 'concept',
        title: 'Temukan Konsep KPK & FPB',
        instruction: 'Pelajari perbedaan fundamental antara KPK (pertemuan) dan FPB (pembagian adil).',
        conceptHighlight: {
          mathTopic: 'KPK & FPB',
          summary: 'KPK mencari waktu pertemuan berikutnya terkecil. FPB mencari jumlah paket pembagian terbanyak tanpa sisa.',
          formulaOrRule: 'KPK(3, 5, 6) = 30 | FPB(24 bibit tomat, 36 bibit cabai) = 12 paket adil',
          keyPoints: [
            'Kelipatan 3: 3, 6, 9, 12, 15, 18, 21, 24, 27, 30...',
            'Kelipatan 5: 5, 10, 15, 20, 25, 30...',
            'Kelipatan 6: 6, 12, 18, 24, 30...',
            'Kelipatan persekutuan terkecil yang sama adalah 30'
          ]
        },
        reward: { pilar: 'pemahaman', points: 30, label: 'Pakar KPK & FPB' }
      },
      {
        id: 'b2-s5',
        stepNumber: 5,
        type: 'plug_interactive',
        title: 'Calendar Simulator Interaktif',
        instruction: 'Ketuk tombol kelipatan dan temukan hari pertemuan ketiga kelompok secara otomatis!',
        simulatorType: 'calendar_simulator',
        simulatorConfig: {
          intervals: [3, 5, 6],
          labels: ['Kelompok A (3 Hari)', 'Kelompok B (5 Hari)', 'Kelompok C (6 Hari)'],
          maxDays: 30
        },
        reward: { pilar: 'pemahaman', points: 35, label: 'Ahli Simulasi Jadwal' }
      },
      {
        id: 'b2-s6',
        stepNumber: 6,
        type: 'challenge',
        title: 'Tantangan: Pembagian Bibit FPB',
        instruction: 'Bantu sekolah membagikan 24 bibit cabai dan 36 bibit tomat ke beberapa bedeng.',
        challengeQuestion: {
          question: 'Berapa jumlah bedeng terbanyak yang bisa dibuat agar setiap bedeng mendapat bibit cabai dan tomat dalam jumlah yang sama persis tanpa sisa?',
          options: [
            { text: '6 bedeng (masing-masing 4 cabai dan 6 tomat)', isCorrect: false, feedback: 'Bisa dibagi 6, tapi apakah 6 faktor persekutuan TERBESAR?' },
            { text: '12 bedeng (masing-masing 2 cabai dan 3 tomat)', isCorrect: true, feedback: 'Tepat sekali! FPB dari 24 dan 36 adalah 12 bedeng.' },
            { text: '24 bedeng', isCorrect: false, feedback: '36 tidak habis dibagi 24.' }
          ],
          explanation: 'Faktor 24: 1,2,3,4,6,8,12,24. Faktor 36: 1,2,3,4,6,9,12,18,36. Faktor terbesar yang sama adalah 12.'
        },
        reward: { pilar: 'strategi', points: 25, label: 'Distributor Bibit Adil' }
      },
      {
        id: 'b2-s7',
        stepNumber: 7,
        type: 'decision',
        title: 'Keputusan: Sinkronisasi Tugas',
        instruction: 'Tentukan keputusan jadwal kerja kelompok di hari ke-30.',
        decisionPrompt: {
          scenario: 'Pada hari ke-30, ketiga kelompok bertemu bersamaan. Ada 18 anggota yang hadir di kebun sekaligus.',
          options: [
            { id: 'opt1', title: 'Bagi 3 divisi: Penyiangan, Pemupukan Kompos, & Panen Sayur', impact: 'Pekerjaan selesai 3x lebih cepat tanpa berebut selang air', ecoScore: 95 },
            { id: 'opt2', title: 'Semua kelompok tetap fokus menyiram saja', impact: 'Tanah becek kebanjiran dan boros air', ecoScore: 40 }
          ]
        },
        reward: { pilar: 'strategi', points: 20, label: 'Koordinator Lapangan Bijak' }
      },
      {
        id: 'b2-s8',
        stepNumber: 8,
        type: 'action',
        title: 'Aksi: Rilis Jadwal Piket Nyata',
        instruction: 'Cetak dan pajang jadwal penyiraman kebun di mading sekolah.',
        actionTask: {
          title: 'Penerbitan Kalender Siram Kebun',
          description: 'Tuliskan tanggal piket nyata bulan ini berdasarkan ritme KPK dan bagikan bibit kelas.',
          fieldOutputs: ['Tanggal temu akbar bulan ini', 'Daftar penanggung jawab bedeng', 'Sistem penghematan air']
        },
        reward: { pilar: 'aksi', points: 30, label: 'Pelaksana Piket Hijau' }
      },
      {
        id: 'b2-s9',
        stepNumber: 9,
        type: 'reflection',
        title: 'Refleksi Keteraturan Alam',
        instruction: 'Refleksikan bagaimana konsep matematika menjaga keharmonisan alam.',
        reflectionQuestion: {
          prompt: 'Bagaimana keteraturan siklus kelipatan membantu manusia hidup harmonis dengan kebutuhan tanaman?',
          promptHelper: 'Apakah tanaman membutuhkan air terus menerus setiap jam, atau membutuhkan jeda bernapas?'
        },
        reward: { pilar: 'pemahaman', points: 20, label: 'Filosofi Siklus Alam' }
      },
      {
        id: 'b2-s10',
        stepNumber: 10,
        type: 'complete',
        title: 'Misi Jadwal Penjaga Kebun Berhasil!',
        instruction: 'Ketiga kelompok kini memiliki jadwal terpadu tanpa pemborosan air.',
        narrative: 'Hari ke-30 kini menjadi hari perayaan panen bersama. Kebun sekolah tumbuh subur dan hemat air berkat perhitungan KPK & FPB-mu!',
        reward: { pilar: 'aksi', points: 50, label: 'Lencana Manajer Kebun' }
      }
    ]
  },

  // ==========================================
  // BAB 3 — 🍊 LABORATORIUM TAKARAN (Pecahan Inti)
  // ==========================================
  {
    id: 3,
    chapter: 3,
    title: 'Laboratorium Takaran',
    subtitle: 'Formula Ajaib Eco-Enzyme',
    icon: '🍊',
    color: '#f59e0b',
    gradient: 'linear-gradient(135deg, #f59e0b, #b45309)',
    mathTopic: 'Pecahan Biasa, Perbandingan, & Pecahan Senilai',
    mathBadge: 'Pecahan',
    environmentalTheme: 'Pengolahan Sampah Organik Menjadi Cairan Pembersih',
    storyIntro: 'Daripada kulit jeruk dan sisa buah menumpuk di kantin dan membusuk menghasilkan gas metana, tim BUMETIKA akan meracik eco-enzyme ramah lingkungan.',
    problemStatement: 'Formula standar membutuhkan perbandingan tepat: 1 bagian molase, 3 bagian sisa buah, dan 10 bagian air (total 14 bagian). Hitung pecahan setiap bahan dan temukan takaran senilainya!',
    learningGoals: [
      'Menuliskan pecahan dari bagian keseluruhan (1/14, 3/14, 10/14)',
      'Membandingkan dan mengurutkan pecahan berpenyebut sama dan berbeda',
      'Menentukan pecahan senilai saat takaran wadah digandakan'
    ],
    environmentGoal: 'Mengolah 100% sisa kulit buah sekolah menjadi pembersih lantai organik pengganti bahan kimia.',
    steps: [
      {
        id: 'b3-s1',
        stepNumber: 1,
        type: 'story',
        title: 'Formula Penyelamat Bumi',
        instruction: 'Masuki Laboratorium Takaran BUMETIKA.',
        narrative: 'Di kantin sekolah, setiap siang terkumpul berkilo-kilo kulit jeruk, nanas, dan pepaya. Jika dibuang ke TPA, sampah organik ini akan membusuk dan melepaskan gas metana berbahaya. Namun di tangan Detektif BUMETIKA, kulit buah adalah emas cair! Kita akan meracik Eco-Enzyme dengan rasio perbandingan 1 : 3 : 10. Ayo siapkan wadah takaranmu!',
        reward: { pilar: 'eksplorasi', points: 15, label: 'Ilmuwan Cilik Mulai Beraksi' }
      },
      {
        id: 'b3-s2',
        stepNumber: 2,
        type: 'observe',
        title: 'Tiga Bahan Rahasia',
        instruction: 'Amati 3 bahan utama penyusun formula.',
        observationItems: [
          { label: 'Molase / Gula Merah', count: 1, icon: '🍯', detail: '1 bagian sebagai makanan mikroba fermentasi' },
          { label: 'Kulit / Sisa Buah Segar', count: 3, icon: '🍊', detail: '3 bagian sumber enzim pembersih alami' },
          { label: 'Air Bersih', count: 10, icon: '💧', detail: '10 bagian pelarut utama fermentasi' }
        ],
        reward: { pilar: 'eksplorasi', points: 20, label: 'Pengenal Takaran Bahan' }
      },
      {
        id: 'b3-s3',
        stepNumber: 3,
        type: 'unplug',
        title: 'Eksperimen Wadah Fisik 14 Bagian',
        instruction: 'Gunakan 14 gelas plastik kecil atau kartu pecahan.',
        unplugActivity: {
          task: 'Siapkan deretan 14 gelas kecil atau 14 petak karton. Isilah 1 gelas dengan cairan cokelat (molase), 3 gelas dengan potongan kulit buah, dan 10 gelas dengan air.',
          materials: ['14 wadah/gelas setara', 'Kertas label pecahan', 'Bahan simulasi'],
          checklist: [
            'Beri label 1/14 pada wadah molase',
            'Beri label 3/14 pada wadah kulit buah',
            'Beri label 10/14 pada wadah air',
            'Buktikan bahwa 1/14 + 3/14 + 10/14 = 14/14 (1 botol penuh)!'
          ]
        },
        reward: { pilar: 'kolaborasi', points: 25, label: 'Peracik Fisik 14 Bagian' }
      },
      {
        id: 'b3-s4',
        stepNumber: 4,
        type: 'concept',
        title: 'Pecahan Sebagai Bagian dari Keutuhan',
        instruction: 'Pelajari konsep pembilang (bagian) dan penyebut (total keutuhan).',
        conceptHighlight: {
          mathTopic: 'Konsep Pecahan & Pecahan Senilai',
          summary: 'Pembilang menunjukkan berapa bagian yang diambil. Penyebut menunjukkan berapa total bagian keseluruhan.',
          formulaOrRule: '1/14 + 3/14 + 10/14 = 14/14 = 1 Wadah Utuh | Pecahan Senilai: 1/14 = 2/28',
          keyPoints: [
            '1/14 adalah bagian molase',
            '3/14 adalah bagian sisa buah (3 kali lebih banyak dari molase)',
            '10/14 adalah bagian air (porsi terbesar)',
            'Jika wadah diperbesar 2x lipat: 1/14 menjadi 2/28, 3/14 menjadi 6/28, 10/14 menjadi 20/28'
          ]
        },
        reward: { pilar: 'pemahaman', points: 30, label: 'Pakar Teori Pecahan' }
      },
      {
        id: 'b3-s5',
        stepNumber: 5,
        type: 'plug_interactive',
        title: 'Fraction Lab Interaktif',
        instruction: 'Isi tabung kimia 14 petak, uji pecahan senilai, dan lihat perbandingannya di garis bilangan!',
        simulatorType: 'fraction_lab',
        simulatorConfig: {
          totalSlots: 14,
          recipe: [
            { name: 'Molase', share: 1, color: '#b45309' },
            { name: 'Kulit Buah', share: 3, color: '#f59e0b' },
            { name: 'Air Bersih', share: 10, color: '#38bdf8' }
          ]
        },
        reward: { pilar: 'pemahaman', points: 35, label: 'Laboran Pecahan Handal' }
      },
      {
        id: 'b3-s6',
        stepNumber: 6,
        type: 'challenge',
        title: 'Tantangan: Membandingkan & Mengurutkan',
        instruction: 'Uji pemahamanmu tentang perbandingan pecahan bahan.',
        challengeQuestion: {
          question: 'Urutkan ketiga bahan dari pecahan terkecil hingga terbesar, dan manakah pecahan senilai dari bagian kulit buah (3/14)?',
          options: [
            { text: 'Air (10/14) < Buah (3/14) < Molase (1/14), senilai dengan 6/14', isCorrect: false, feedback: 'Terbalik, itu urutan dari yang terbesar ke terkecil.' },
            { text: 'Molase (1/14) < Buah (3/14) < Air (10/14), dan 3/14 senilai dengan 6/28', isCorrect: true, feedback: 'Sempurna! 1/14 < 3/14 < 10/14, dan jika pembilang serta penyebut dikali 2, hasilnya 6/28.' },
            { text: 'Buah (3/14) < Molase (1/14) < Air (10/14), senilai dengan 3/28', isCorrect: false, feedback: 'Ingat, 1/14 lebih kecil dari 3/14.' }
          ],
          explanation: 'Pada penyebut yang sama (14), pecahan dengan pembilang terkecil adalah yang paling kecil. Pecahan senilai didapat dengan mengalikan pembilang dan penyebut dengan angka yang sama.'
        },
        reward: { pilar: 'strategi', points: 25, label: 'Ketajaman Analisis Pecahan' }
      },
      {
        id: 'b3-s7',
        stepNumber: 7,
        type: 'decision',
        title: 'Keputusan: Kapasitas Wadah Galon',
        instruction: 'Tentukan formula jika sekolah menggunakan galon 28 liter.',
        decisionPrompt: {
          scenario: 'Sekolah memiliki galon besar berkapasitas 28 liter. Formula awal dibuat untuk wadah 14 liter (1 L molase, 3 L buah, 10 L air).',
          options: [
            { id: 'opt1', title: 'Gunakan Pecahan Senilai 2x: 2L Molase, 6L Buah, 20L Air', impact: 'Fermentasi sempurna dan menghasilkan 28L cairan pembersih', ecoScore: 100 },
            { id: 'opt2', title: 'Hanya menambah air jadi 24L tanpa menambah buah', impact: 'Enzim terlalu encer dan fermentasi gagal', ecoScore: 30 }
          ]
        },
        reward: { pilar: 'strategi', points: 20, label: 'Ahli Formulasi Kimia Hijau' }
      },
      {
        id: 'b3-s8',
        stepNumber: 8,
        type: 'action',
        title: 'Aksi Nyata: Pembuatan Formula Kelas',
        instruction: 'Tuliskan label botol fermentasi kelasmu dan tentukan tanggal panennya (90 hari ke depan).',
        actionTask: {
          title: 'Labelisasi Botol Eco-Enzyme Kelas',
          description: 'Buat label botol dengan komposisi pecahan yang jelas dan simpan di tempat teduh selama 3 bulan.',
          fieldOutputs: ['Tanggal peracikan', 'Rasio pecahan bahan', 'Tanggal panen (90 hari)']
        },
        reward: { pilar: 'aksi', points: 30, label: 'Pembuat Eco-Enzyme Nyata' }
      },
      {
        id: 'b3-s9',
        stepNumber: 9,
        type: 'reflection',
        title: 'Refleksi Keberkahan Sampah Buah',
        instruction: 'Tuliskan makna perbandingan dan pecahan dalam merawat bumi.',
        reflectionQuestion: {
          prompt: 'Mengapa ketepatan pecahan (takaran) menentukan apakah sisa buah menjadi pembersih bermanfaat atau sekadar sampah busuk?',
          promptHelper: 'Renungkan bagaimana keseimbangan proporsi di alam semesta bekerja.'
        },
        reward: { pilar: 'pemahaman', points: 20, label: 'Renungan Takaran Alam' }
      },
      {
        id: 'b3-s10',
        stepNumber: 10,
        type: 'complete',
        title: 'Laboratorium Takaran Berhasil Dikuasai!',
        instruction: 'Formula eco-enzyme kelasmu kini siap berfermentasi.',
        narrative: 'Selamat! Kamu telah menguasai pecahan dan menyelamatkan puluhan kilogram sampah buah dari TPA. Dalam 3 bulan, sekolah akan memanen pembersih organik gratis!',
        reward: { pilar: 'aksi', points: 50, label: 'Lencana Ahli Takaran Bumi' }
      }
    ]
  },

  // ==========================================
  // BAB 4 — 📏 KEBUN SEKOLAH
  // ==========================================
  {
    id: 4,
    chapter: 4,
    title: 'Kebun Sekolah',
    subtitle: 'Menghitung Keliling Pagar Bambu Alami',
    icon: '📏',
    color: '#10b981',
    gradient: 'linear-gradient(135deg, #10b981, #15803d)',
    mathTopic: 'Keliling Bangun Datar (Persegi, Persegi Panjang, Segitiga)',
    mathBadge: 'Keliling',
    environmentalTheme: 'Konservasi Tanaman dari Gangguan Hewan Liar',
    storyIntro: 'Kebun sayur sekolah sering terinjak ayam dan hewan liar. Murid-murid sepakat membuat pagar bambu pelindung di sekeliling kebun.',
    problemStatement: 'Kebun berukuran panjang 8 meter dan lebar 5 meter. Berapa meter total keliling pagar bambu yang harus dibuat dan berapa batang bambu yang dibutuhkan?',
    learningGoals: [
      'Menghitung keliling persegi panjang dan bentuk kebun lainnya',
      'Memahami keliling sebagai jumlah seluruh sisi tepi',
      'Mengestimasi kebutuhan bilah bambu ramah lingkungan'
    ],
    environmentGoal: 'Melindungi tanaman sayur organik tanpa merusak struktur tanah menggunakan pagar bambu alami.',
    steps: [
      {
        id: 'b4-s1',
        stepNumber: 1,
        type: 'story',
        title: 'Pagar untuk Sahabat Sayur',
        instruction: 'Dengarkan laporan kerusakan tanaman dari penjaga kebun.',
        narrative: 'Tanaman kangkung, bayam, dan tomat yang baru ditanam kemarin sore rusak karena terinjak-injak ayam liar. Kita membutuhkan pagar bambu di sekeliling kebun. Tapi ingat: jangan membeli bambu berlebihan agar tidak boros bahan alami!',
        reward: { pilar: 'eksplorasi', points: 15, label: 'Sahabat Kebun Sayur' }
      },
      {
        id: 'b4-s2',
        stepNumber: 2,
        type: 'observe',
        title: 'Amati Denah Kebun',
        instruction: 'Pelajari ukuran 4 sisi kebun sayur sekolah.',
        observationItems: [
          { label: 'Sisi Utara (Panjang)', count: 8, icon: '⬆️', detail: '8 meter berbatasan dengan lapangan' },
          { label: 'Sisi Timur (Lebar)', count: 5, icon: '➡️', detail: '5 meter berbatasan dengan kolam ikan' },
          { label: 'Sisi Selatan (Panjang)', count: 8, icon: '⬇️', detail: '8 meter berbatasan dengan gazebo' },
          { label: 'Sisi Barat (Lebar)', count: 5, icon: '⬅️', detail: '5 meter berbatasan dengan koridor kelas' }
        ],
        reward: { pilar: 'eksplorasi', points: 20, label: 'Pengamat Denah Lahan' }
      },
      {
        id: 'b4-s3',
        stepNumber: 3,
        type: 'unplug',
        title: 'Ukur Lapangan dengan Meteran Roll',
        instruction: 'Bawa meteran roll ke halaman sekolah dan hitung langkah keliling.',
        unplugActivity: {
          task: 'Tarik meteran mengelilingi batas kebun nyata. Catat setiap panjang sisi dan jumlahkan secara berurutan.',
          materials: ['Meteran gulung (roll)', 'Kapur penanda sudut', 'Buku catatan ukuran'],
          checklist: [
            'Ukur sisi panjang 1',
            'Ukur sisi lebar 1',
            'Ukur sisi panjang 2',
            'Ukur sisi lebar 2',
            'Bandingkan apakah jalan memutar sama dengan rumus!'
          ]
        },
        reward: { pilar: 'kolaborasi', points: 25, label: 'Pengukur Lapangan Nyata' }
      },
      {
        id: 'b4-s4',
        stepNumber: 4,
        type: 'concept',
        title: 'Temukan Konsep: Keliling = Jumlah Semua Sisi',
        instruction: 'Pahami logika keliling sebagai batas lintasan tepi.',
        conceptHighlight: {
          mathTopic: 'Keliling Persegi & Persegi Panjang',
          summary: 'Keliling adalah panjang lintasan penuh yang mengitari suatu bangun tertutup.',
          formulaOrRule: 'K = 2 × (p + l) atau K = sisi 1 + sisi 2 + sisi 3 + sisi 4',
          keyPoints: [
            'Panjang (p) = 8 m, Lebar (l) = 5 m',
            'Keliling = 8 + 5 + 8 + 5 = 26 meter',
            'Jika 1 meter pagar memerlukan 4 bilah bambu, maka butuh: 26 × 4 = 104 bilah bambu'
          ]
        },
        reward: { pilar: 'pemahaman', points: 30, label: 'Kalkulator Keliling' }
      },
      {
        id: 'b4-s5',
        stepNumber: 5,
        type: 'plug_interactive',
        title: 'Garden Builder Interaktif',
        instruction: 'Atur slider panjang dan lebar kebun, lalu amati perubahan keliling dan jumlah bilah bambu secara langsung!',
        simulatorType: 'garden_builder',
        simulatorConfig: {
          defaultLength: 8,
          defaultWidth: 5,
          bambooPerMeter: 4
        },
        reward: { pilar: 'pemahaman', points: 35, label: 'Arsitek Pagar Kebun' }
      },
      {
        id: 'b4-s6',
        stepNumber: 6,
        type: 'challenge',
        title: 'Tantangan: Bentuk Kebun Segitiga Obat',
        instruction: 'Bantu regu herbal menghitung pagar untuk kebun tanaman obat berbentuk segitiga.',
        challengeQuestion: {
          question: 'Kebun Tanaman Obat berbentuk segitiga dengan sisi: 6 m, 8 m, dan 10 m. Berapakah total keliling pagar bambu yang dibutuhkan?',
          options: [
            { text: '48 meter (karena dikali semua sisi)', isCorrect: false, feedback: 'Ingat, keliling adalah PENJUMLAHAN seluruh sisi, bukan perkalian.' },
            { text: '24 meter (6 + 8 + 10)', isCorrect: true, feedback: 'Tepat sekali! 6 m + 8 m + 10 m = 24 meter.' },
            { text: '20 meter', isCorrect: false, feedback: 'Hitung kembali dengan teliti: 6 + 8 + 10.' }
          ],
          explanation: 'Keliling segitiga adalah sisi A + sisi B + sisi C = 6 + 8 + 10 = 24 meter.'
        },
        reward: { pilar: 'strategi', points: 25, label: 'Penjaga Kebun Herbal' }
      },
      {
        id: 'b4-s7',
        stepNumber: 7,
        type: 'decision',
        title: 'Keputusan: Desain Pintu Akses',
        instruction: 'Tentukan pintu gerbang agar kebun bisa dimasuki gerobak sorong.',
        decisionPrompt: {
          scenario: 'Keliling total adalah 26 meter. Jika kita menyisakan 1 meter untuk pintu gerbang tanpa bambu rapat, berapa pagar efektif yang dibuat?',
          options: [
            { id: 'opt1', title: 'Pagar 25 meter + 1 meter pintu ayun engsel bambu', impact: 'Akses masuk pupuk kompos mudah dan sayur tetap aman', ecoScore: 100 },
            { id: 'opt2', title: 'Tutup rapat 26 meter tanpa pintu', impact: 'Hewan tidak masuk, tetapi siswa juga tidak bisa merawat tanaman', ecoScore: 20 }
          ]
        },
        reward: { pilar: 'strategi', points: 20, label: 'Desainer Pintu Ergonomis' }
      },
      {
        id: 'b4-s8',
        stepNumber: 8,
        type: 'action',
        title: 'Aksi Nyata: Rancangan Pagar Kelas',
        instruction: 'Buat gambar denah pagar bambu kebun di buku sketsa proyek.',
        actionTask: {
          title: 'Gambar Teknik Pagar Kebun',
          description: 'Tuliskan dimensi sisi-sisi kebun, total keliling, dan estimasi bambu yang dipotong.',
          fieldOutputs: ['Ukuran panjang dan lebar', 'Keliling terhitung', 'Jumlah tiang pancang']
        },
        reward: { pilar: 'aksi', points: 30, label: 'Pembangun Pagar Nyata' }
      },
      {
        id: 'b4-s9',
        stepNumber: 9,
        type: 'reflection',
        title: 'Refleksi Batas Perlindungan',
        instruction: 'Renungkan filosofi keliling sebagai batas pelindung kehidupan.',
        reflectionQuestion: {
          prompt: 'Mengapa dalam merawat alam kita perlu mendefinisikan batas (keliling) dengan jelas?',
          promptHelper: 'Bagaimana batas pagar melindungi keanekaragaman hayati kecil dari gangguan luar?'
        },
        reward: { pilar: 'pemahaman', points: 20, label: 'Filosofi Batas Hijau' }
      },
      {
        id: 'b4-s10',
        stepNumber: 10,
        type: 'complete',
        title: 'Kebun Sekolah Terlindungi!',
        instruction: 'Pagar bambu berhasil dirancang dengan ukuran keliling yang presisi.',
        narrative: 'Hebat! Berkat perhitungan kelilingmu, tanaman sayur sekolah tumbuh subur tanpa gangguan hewan liar. Nol bambu terbuang percuma!',
        reward: { pilar: 'aksi', points: 50, label: 'Lencana Pelindung Kebun' }
      }
    ]
  },

  // ==========================================
  // BAB 5 — 🌱 SELAMATKAN LAHAN HIJAU
  // ==========================================
  {
    id: 5,
    chapter: 5,
    title: 'Selamatkan Lahan Hijau',
    subtitle: 'Pertahankan Minimal 60% Zona Resapan',
    icon: '🌱',
    color: '#059669',
    gradient: 'linear-gradient(135deg, #059669, #065f46)',
    mathTopic: 'Luas Bangun Datar & Representasi Kisi (Grid 100 Petak)',
    mathBadge: 'Luas & Kisi',
    environmentalTheme: 'Tata Ruang Sekolah Ramah Air & Bebas Banjir',
    storyIntro: 'Halaman sekolah memiliki 100 petak tanah. Pembangunan gedung baru dikhawatirkan memakan terlalu banyak lahan dan menyebabkan genangan banjir.',
    problemStatement: 'Aturan tata ruang mewajibkan minimal 60 dari 100 petak (≥ 60%) harus dipertahankan sebagai zona hijau resapan air. Rancang penempatan bangunan dan taman!',
    learningGoals: [
      'Menghitung luas daerah menggunakan satuan petak kisi',
      'Menghitung persentase luas lahan hijau (target ≥ 60%)',
      'Menganalisis dampak berkurangnya daerah resapan air hujan'
    ],
    environmentGoal: 'Mencegah banjir sekolah dengan memastikan area resapan air hujan memenuhi standar ekologis.',
    steps: [
      {
        id: 'b5-s1',
        stepNumber: 1,
        type: 'story',
        title: 'Ancaman Banjir di Musim Hujan',
        instruction: 'Pelajari peta masterplan sekolah yang sedang direncanakan.',
        narrative: 'Bulan lalu saat hujan deras turun selama 2 jam, lapangan sekolah tergenang air setinggi mata kaki karena air tidak bisa meresap ke tanah yang tertutup semen. Komite sekolah ingin membangun laboratorium baru. Jika lahan hijau berkurang di bawah 60 petak, banjir akan semakin parah. Misimu adalah menyelamatkan lahan resapan!',
        reward: { pilar: 'eksplorasi', points: 15, label: 'Pemerhati Tata Ruang' }
      },
      {
        id: 'b5-s2',
        stepNumber: 2,
        type: 'observe',
        title: 'Amati 3 Jenis Petak Lahan',
        instruction: 'Kenali perbedaan fungsi setiap petak tanah di sekolah.',
        observationItems: [
          { label: 'Zona Hijau (Rumput/Pohon)', count: 65, icon: '🌿', detail: 'Menyerap 100% air hujan langsung ke air tanah' },
          { label: 'Zona Resapan Khusus (Biopori/Gravel)', count: 10, icon: '🕳️', detail: 'Lubang biopori percepat resapan air' },
          { label: 'Zona Bangunan/Semen', count: 25, icon: '🏢', detail: 'Permukaan kedap air yang mengalirkan limpasan' }
        ],
        reward: { pilar: 'eksplorasi', points: 20, label: 'Penilai Daya Serap' }
      },
      {
        id: 'b5-s3',
        stepNumber: 3,
        type: 'unplug',
        title: 'Kisi Kertas 10 × 10',
        instruction: 'Gunakan kertas berpetak kotak 100 untuk mewarnai simulasi lahan.',
        unplugActivity: {
          task: 'Ambil kertas strimin / berpetak 10 baris × 10 kolom (total 100 kotak). Warnai kotak sesuai peruntukan lahan.',
          materials: ['Kertas strimin 10x10', 'Pensil warna hijau, cokelat, abu-abu', 'Penggaris'],
          checklist: [
            'Warnai minimal 60 kotak dengan warna hijau (resapan)',
            'Warnai maksimal 40 kotak dengan abu-abu (bangunan/jalan)',
            'Hitung persentase: Kotak hijau / 100 = ... %'
          ]
        },
        reward: { pilar: 'kolaborasi', points: 25, label: 'Perancang Tata Kisi' }
      },
      {
        id: 'b5-s4',
        stepNumber: 4,
        type: 'concept',
        title: 'Temukan Konsep Luas Satuan Kotak',
        instruction: 'Pahami cara menghitung luas permukaan dengan menjumlahkan petak satuan.',
        conceptHighlight: {
          mathTopic: 'Konsep Luas Persegi & Kisi Satuan',
          summary: 'Luas adalah besarnya daerah yang dibatasi oleh batas tertutup. Pada kisi 10x10, luas total adalah 100 satuan petak.',
          formulaOrRule: 'Luas = Jumlah Petak Hijau | Persentase = (Petak Hijau / 100) × 100%',
          keyPoints: [
            'Jika petak hijau = 65, maka Luas Hijau = 65 petak (65%)',
            'Jika petak hijau < 60 petak: ⚠️ Status Bahaya Banjir!',
            'Jika petak hijau ≥ 60 petak: 🌱 Status Zona Aman Resapan Terjaga!'
          ]
        },
        reward: { pilar: 'pemahaman', points: 30, label: 'Master Luas Lahan' }
      },
      {
        id: 'b5-s5',
        stepNumber: 5,
        type: 'plug_interactive',
        title: 'Grid Conservation Builder',
        instruction: 'Klik petak-petak di papan 100 kotak untuk mengubah fungsinya dan jaga meteran hijau tetap di atas 60%!',
        simulatorType: 'grid_builder',
        simulatorConfig: {
          gridSize: 10,
          minGreenThreshold: 60
        },
        reward: { pilar: 'pemahaman', points: 35, label: 'Konservator Lahan Tangguh' }
      },
      {
        id: 'b5-s6',
        stepNumber: 6,
        type: 'challenge',
        title: 'Tantangan: Solusi Ruang Kelas Tambahan',
        instruction: 'Pilih konfigurasi perluasan kelas tanpa merusak rasio 60% hijau.',
        challengeQuestion: {
          question: 'Sekolah saat ini memiliki 62 petak hijau dan 38 petak bangunan. Sekolah butuh 5 petak tambahan untuk lab baru. Solusi arsitektur apa yang mempertahankan minimal 60 petak hijau?',
          options: [
            { text: 'Membangun lab di lantai 2 gedung yang sudah ada (vertikal)', isCorrect: true, feedback: 'Brilian! Pembangunan vertikal menambah ruang belajar tanpa memakan 1 petak pun lahan hijau resapan.' },
            { text: 'Mengaspal 5 petak taman sekolah yang ada', isCorrect: false, feedback: 'Jika 5 petak taman ditebang, petak hijau menjadi 57 (<60%), sekolah akan banjir!' },
            { text: 'Membongkar seluruh tanaman resapan', isCorrect: false, feedback: 'Ini akan merusak lingkungan sekolah secara fatal.' }
          ],
          explanation: 'Pembangunan bertingkat (vertikal) menghemat ruang tapak tanah sehingga zona hijau 62 petak (62%) tetap terjaga aman.'
        },
        reward: { pilar: 'strategi', points: 25, label: 'Inovator Arsitektur Vertikal' }
      },
      {
        id: 'b5-s7',
        stepNumber: 7,
        type: 'decision',
        title: 'Keputusan: Penataan Koridor Belajar',
        instruction: 'Tentukan jenis material penutup koridor antara kelas dan lapangan.',
        decisionPrompt: {
          scenario: 'Koridor seluas 8 petak akan diperbaiki. Kontraktor menawarkan dua opsi bahan material.',
          options: [
            { id: 'opt1', title: 'Paving Grass-block Berpori Rumput', impact: 'Air tetap meresap 70% dan koridor tetap rapi', ecoScore: 95 },
            { id: 'opt2', title: 'Cor Semen Aspal Kedap Air', impact: 'Cepat selesai tapi air hujan tergenang menjadi banjir', ecoScore: 35 }
          ]
        },
        reward: { pilar: 'strategi', points: 20, label: 'Penata Ruang Berkelanjutan' }
      },
      {
        id: 'b5-s8',
        stepNumber: 8,
        type: 'action',
        title: 'Aksi Nyata: Pembuatan Lubang Biopori',
        instruction: 'Tandai titik pemasangan lubang biopori pada petak taman nyata di sekolah.',
        actionTask: {
          title: 'Pemetaan Titik Resapan Biopori',
          description: 'Rencanakan 5 titik lubang resapan biopori di petak hijau sekolah untuk menyerap air hujan dan diisi sampah daun.',
          fieldOutputs: ['Titik koordinat biopori', 'Jumlah pipa terpasang', 'Volume tampungan air']
        },
        reward: { pilar: 'aksi', points: 30, label: 'Pembuat Titik Biopori' }
      },
      {
        id: 'b5-s9',
        stepNumber: 9,
        type: 'reflection',
        title: 'Refleksi Ruang Terbuka Hijau',
        instruction: 'Tuliskan refleksimu tentang hak air untuk meresap ke dalam bumi.',
        reflectionQuestion: {
          prompt: 'Apa yang terjadi pada siklus kehidupan jika manusia menutupi seluruh permukaan bumi dengan beton?',
          promptHelper: 'Renungkan nasib mata air tanah, cacing penyubur, dan pohon di masa depan.'
        },
        reward: { pilar: 'pemahaman', points: 20, label: 'Pencinta Tanah Resapan' }
      },
      {
        id: 'b5-s10',
        stepNumber: 10,
        type: 'complete',
        title: 'Lahan Hijau Sekolah Terselamatkan!',
        instruction: 'Rasio lahan hijau sekolah kini terjaga di atas 60% dengan tata ruang optimal.',
        narrative: 'Luar biasa! Berkat analisismu, sekolah kini bebas banjir dan memiliki zona resapan air yang asri.',
        reward: { pilar: 'aksi', points: 50, label: 'Lencana Penyelamat Bumi' }
      }
    ]
  },

  // ==========================================
  // BAB 6 — 💧 AIR HARUS MENGALIR
  // ==========================================
  {
    id: 6,
    chapter: 6,
    title: 'Air Harus Mengalir',
    subtitle: 'Presisi Sudut Talang Air Hujan Menuju Tandon',
    icon: '💧',
    color: '#0284c7',
    gradient: 'linear-gradient(135deg, #0284c7, #0369a1)',
    mathTopic: 'Pengukuran Sudut & Klasifikasi (Lancip, Siku-Siku, Tumpul)',
    mathBadge: 'Sudut & Derajat',
    environmentalTheme: 'Pemanenan Air Hujan (Rainwater Harvesting)',
    storyIntro: 'Saat hujan deras turun, air dari atap sekolah meluap dan tumpah sia-sia karena kemiringan talang air tidak tepat.',
    problemStatement: 'Talang air membutuhkan sudut kemiringan ideal (15° - 35° / sudut lancip) agar air mengalir deras ke tandon penampung tanpa meluap. Ukur dan rancang sudut kemiringannya!',
    learningGoals: [
      'Mengenal jenis sudut: lancip (< 90°), siku-siku (90°), dan tumpul (> 90°)',
      'Mengukur besar derajat sudut menggunakan busur derajat digital',
      'Mengaitkan sudut kemiringan dengan kecepatan aliran fluida alami'
    ],
    environmentGoal: 'Memanen 100% air hujan dari atap gedung untuk menyiram tanaman dan mengisi kolam sekolah.',
    steps: [
      {
        id: 'b6-s1',
        stepNumber: 1,
        type: 'story',
        title: 'Hujan Mengguyur Atap Sekolah',
        instruction: 'Lihat apa yang terjadi pada talang air sekolah saat hujan deras.',
        narrative: 'Langit gelap dan hujan lebat turun mengguyur atap sekolah. Seharusnya ribuan liter air hujan bersih ini bisa ditampung di tandon air utama untuk menyiram kebun saat musim kemarau. Sayangnya, pipa talang dipasang terlalu mendatar (hanya 3°), sehingga air menggenang, talang jebol, dan air meluber terbuang sia-sia!',
        reward: { pilar: 'eksplorasi', points: 15, label: 'Pengamat Aliran Hujan' }
      },
      {
        id: 'b6-s2',
        stepNumber: 2,
        type: 'observe',
        title: 'Amati 3 Kasus Kemiringan',
        instruction: 'Perhatikan hubungan antara besar sudut derajat dan laju aliran air.',
        observationItems: [
          { label: 'Sudut 3° (Terlalu Datar)', icon: '⚠️', detail: 'Air menggenang lambat, lumut tumbuh, dan talang meluber' },
          { label: 'Sudut 25° (Lancip Ideal)', icon: '💧', detail: 'Air meluncur deras dengan gaya gravitasi masuk tandon tanpa cipratan' },
          { label: 'Sudut 90° (Tegak Lurus Siku)', icon: '⬇️', detail: 'Air jatuh bebas menghantam pipa dan merusak sambungan' }
        ],
        reward: { pilar: 'eksplorasi', points: 20, label: 'Penganalisis Gaya Gravitasi' }
      },
      {
        id: 'b6-s3',
        stepNumber: 3,
        type: 'unplug',
        title: 'Simulasi Kemiringan Pipa Fisik',
        instruction: 'Gunakan penggaris atau potongan pipa bambu untuk uji coba kelereng/air.',
        unplugActivity: {
          task: 'Gunakan potongan pipa talang atau belahan bambu. Letakkan kelereng atau tuangkan 1 sendok air pada sudut datar, sudut miring 25°, dan sudut 80°.',
          materials: ['Belahan bambu / pipa 50cm', 'Busur derajat kertas', 'Air & gelas ukur'],
          checklist: [
            'Ukur sudut kemiringan terhadap lantai horizontal',
            'Catat kecepatan air mengalir sampai ke ujung',
            'Temukan sudut di mana air mengalir cepat tapi tidak memercik keluar'
          ]
        },
        reward: { pilar: 'kolaborasi', points: 25, label: 'Penguji Sudut Fluida' }
      },
      {
        id: 'b6-s4',
        stepNumber: 4,
        type: 'concept',
        title: 'Temukan Konsep Sudut & Derajat',
        instruction: 'Pelajari busur derajat dan klasifikasi 3 jenis sudut utama.',
        conceptHighlight: {
          mathTopic: 'Klasifikasi Sudut & Busur Derajat',
          summary: 'Sudut dibentuk oleh dua garis yang berpotongan di satu titik sudut. Satuan ukuran sudut adalah derajat (°).',
          formulaOrRule: 'Lancip: 0° < x < 90° | Siku-Siku: x = 90° | Tumpul: 90° < x < 180°',
          keyPoints: [
            'Garis horizontal tanah bernilai 0°',
            'Sudut siku-siku 90° tegak lurus sempurna',
            'Kemiringan talang ideal adalah SUDUT LANCIP antara 20° sampai 35°'
          ]
        },
        reward: { pilar: 'pemahaman', points: 30, label: 'Pakar Derajat Sudut' }
      },
      {
        id: 'b6-s5',
        stepNumber: 5,
        type: 'plug_interactive',
        title: 'Digital Protractor Talang Air',
        instruction: 'Putar busur derajat untuk mengatur sudut talang, lalu klik "Simulasi Hujan" dan perhatikan apakah air masuk tandon!',
        simulatorType: 'digital_protractor',
        simulatorConfig: {
          idealMin: 18,
          idealMax: 35
        },
        reward: { pilar: 'pemahaman', points: 35, label: 'Insinyur Talang Air' }
      },
      {
        id: 'b6-s6',
        stepNumber: 6,
        type: 'challenge',
        title: 'Tantangan: Mengukur Sudut Atap Gedung',
        instruction: 'Bantu tim menentukan klasifikasi sudut kemiringan atap genteng.',
        challengeQuestion: {
          question: 'Sebuah atap memiliki sudut kemiringan 45° terhadap garis datar. Termasuk jenis sudut apakah itu, dan bagaimana pengaruhnya terhadap aliran air hujan?',
          options: [
            { text: 'Sudut Tumpul, air mengalir lambat', isCorrect: false, feedback: 'Sudut 45° lebih kecil dari 90°, jadi bukan sudut tumpul.' },
            { text: 'Sudut Siku-Siku, air berhenti', isCorrect: false, feedback: 'Sudut siku-siku tepat 90°.' },
            { text: 'Sudut Lancip, air mengalir cepat menuruni atap', isCorrect: true, feedback: 'Tepat sekali! 45° adalah sudut lancip (antara 0° dan 90°), sangat baik meluncurkan air ke talang.' }
          ],
          explanation: 'Sudut di bawah 90° disebut sudut lancip. Kemiringan 45° memberikan percepatan gravitasi yang baik untuk mengalirkan air hujan.'
        },
        reward: { pilar: 'strategi', points: 25, label: 'Penilai Kemiringan Atap' }
      },
      {
        id: 'b6-s7',
        stepNumber: 7,
        type: 'decision',
        title: 'Keputusan: Penempatan Filter Air',
        instruction: 'Tentukan posisi penyaring kotoran daun pada sudut pipa.',
        decisionPrompt: {
          scenario: 'Sebelum air masuk ke tandon, ada daun kering yang terbawa dari atap.',
          options: [
            { id: 'opt1', title: 'Pasang saringan kawat ramah lingkungan di belokan pipa 45°', impact: 'Daun terlempar keluar otomatis dan air bersih masuk tandon', ecoScore: 95 },
            { id: 'opt2', title: 'Biarkan tanpa saringan apapun', impact: 'Pipa tersumbat bangkai daun dan air berbau busuk', ecoScore: 25 }
          ]
        },
        reward: { pilar: 'strategi', points: 20, label: 'Perancang Sistem Filtrasi' }
      },
      {
        id: 'b6-s8',
        stepNumber: 8,
        type: 'action',
        title: 'Aksi Nyata: Pemasangan Busur Lapangan',
        instruction: 'Cek kemiringan pipa talang air kelasmu menggunakan busur derajat fisik.',
        actionTask: {
          title: 'Audit Kemiringan Talang Kelas',
          description: 'Tempelkan busur derajat dan bandul benang pada pipa talang kelas. Pastikan sudut berada di zona hijau lancip.',
          fieldOutputs: ['Sudut kemiringan terukur (°)', 'Kondisi kebersihan talang', 'Volume air tampungan tandon']
        },
        reward: { pilar: 'aksi', points: 30, label: 'Auditor Saluran Hujan' }
      },
      {
        id: 'b6-s9',
        stepNumber: 9,
        type: 'reflection',
        title: 'Refleksi Aliran Kehidupan',
        instruction: 'Tuliskan refleksimu tentang keanggunan hukum fisika dan matematika dalam mengalirkan air.',
        reflectionQuestion: {
          prompt: 'Bagaimana sudut kemiringan mengajarkan kita bahwa sedikit penyesuaian arah bisa mengubah masalah (banjir luapan) menjadi berkah (cadangan air tandon)?',
          promptHelper: 'Renungkan pentingnya presisi dalam rekayasa teknologi lingkungan.'
        },
        reward: { pilar: 'pemahaman', points: 20, label: 'Filosofi Aliran Air' }
      },
      {
        id: 'b6-s10',
        stepNumber: 10,
        type: 'complete',
        title: 'Air Mengalir Sempurna!',
        instruction: 'Pipa talang telah diatur pada sudut lancip ideal.',
        narrative: 'Luar biasa! Ribuan liter air hujan kini tertampung bersih di tandon sekolah berkat sudut kemiringan presisimu.',
        reward: { pilar: 'aksi', points: 50, label: 'Lencana Penakluk Sudut Air' }
      }
    ]
  },

  // ==========================================
  // BAB 7 — 🔺 DESAINER SEKOLAH HIJAU
  // ==========================================
  {
    id: 7,
    chapter: 7,
    title: 'Desainer Sekolah Hijau',
    subtitle: 'Rancang Fasilitas Ramah Lingkungan dengan Bangun Datar',
    icon: '🔺',
    color: '#8b5cf6',
    gradient: 'linear-gradient(135deg, #8b5cf6, #6d28d9)',
    mathTopic: 'Ciri-Ciri Bangun Datar, Sisi, Sudut, & Simetri',
    mathBadge: 'Geometri Datar',
    environmentalTheme: 'Eco-Architecture & Pemanfaatan Material Kayu Bekas',
    storyIntro: 'Sekolah membutuhkan 4 fasilitas baru: Rumah Kompos, Gazebo Taman Baca, Papan Edukasi Energi, dan Rak Tanaman Bertingkat.',
    problemStatement: 'Gabungkan bentuk-bentuk bangun datar (segitiga, persegi panjang, trapesium) menjadi fasilitas fungsional dan berikan alasan matematis mengapa bentuk tersebut dipilih!',
    learningGoals: [
      'Mengidentifikasi ciri bangun datar (jumlah sisi, besar sudut, simetri lipat)',
      'Mengomposisi bentuk-bentuk geometri menjadi bangunan arsitektur hijau',
      'Mengemukakan alasan logis pemilihan bentuk struktural'
    ],
    environmentGoal: 'Merancang fasilitas hijau yang kokoh, hemat bahan, dan ramah lingkungan dari kayu daur ulang.',
    steps: [
      {
        id: 'b7-s1',
        stepNumber: 1,
        type: 'story',
        title: 'Sayembara Desain Arsitek Cilik',
        instruction: 'Dengarkan tantangan sayembara dari panitia Sekolah Hijau.',
        narrative: 'Kepala sekolah mengumumkan sayembara: "Kita memiliki tumpukan kayu bekas palet dan bambu sisa. Siapa yang bisa merancang Rumah Kompos dan Taman Baca yang kokoh dan estetik?" Bukan hanya menggambar indah, seorang arsitek BUMETIKA harus mampu menjelaskan alasan matematis di balik setiap bentuk yang dipilih!',
        reward: { pilar: 'eksplorasi', points: 15, label: 'Kandidat Arsitek Cilik' }
      },
      {
        id: 'b7-s2',
        stepNumber: 2,
        type: 'observe',
        title: 'Amati Geometri di Sekitarmu',
        instruction: 'Perhatikan bagaimana bentuk geometri digunakan pada bangunan kuat.',
        observationItems: [
          { label: 'Segitiga Kuda-Kuda Atap', icon: '🔺', detail: 'Bentuk paling kaku dan stabil, tidak mudah bergeser saat diterpa angin' },
          { label: 'Persegi Panjang Dinding & Pintu', icon: '▭', detail: 'Efisiensi ruang tertinggi untuk memasukkan wadah kompos' },
          { label: 'Trapesium Kanopi Lindung', icon: '⏢', detail: 'Melindungi dari panas terik sekaligus mengalirkan tempias hujan' }
        ],
        reward: { pilar: 'eksplorasi', points: 20, label: 'Pengamat Struktur Alam' }
      },
      {
        id: 'b7-s3',
        stepNumber: 3,
        type: 'unplug',
        title: 'Teka-Teki Kartu Bangun Datar',
        instruction: 'Susun kartu bentuk fisik menjadi maket miniatur.',
        unplugActivity: {
          task: 'Gunakan potongan karton bangun datar (3 segitiga, 4 persegi panjang, 2 trapesium). Gabungkan menjadi maket miniatur rumah kompos di atas meja kelompok.',
          materials: ['Karton aneka bentuk bangun datar', 'Lem kertas / perekat', 'Spidol penjelas'],
          checklist: [
            'Kelompokkan bentuk berdasarkan jumlah sisi (3 sisi, 4 sisi)',
            'Uji kekokohan segitiga vs segi empat jika ditekan sudutnya',
            'Tempelkan label alasan pemilihan bentuk pada maket'
          ]
        },
        reward: { pilar: 'kolaborasi', points: 25, label: 'Pembangun Maket Geometri' }
      },
      {
        id: 'b7-s4',
        stepNumber: 4,
        type: 'concept',
        title: 'Temukan Konsep Ciri Bangun Datar',
        instruction: 'Kuasai sifat-sifat matematis dari segitiga, persegi, persegi panjang, dan trapesium.',
        conceptHighlight: {
          mathTopic: 'Sifat Geometris Bangun Datar',
          summary: 'Bangun datar memiliki karakteristik unik sisi, sudut siku/lancip/tumpul, dan simetri.',
          formulaOrRule: 'Segitiga: 3 sisi, 3 sudut | Persegi Panjang: 4 sisi (2 pasang sejajar sama panjang), 4 sudut siku-siku 90°',
          keyPoints: [
            'Kekuatan Segitiga: Segitiga adalah satu-satunya poligon kaku yang bentuknya terkunci',
            'Persegi Panjang: Memaksimalkan luas volume tampungan',
            'Trapesium: Memiliki sepasang sisi sejajar untuk kemiringan atap pelindung'
          ]
        },
        reward: { pilar: 'pemahaman', points: 30, label: 'Pakar Sifat Geometri' }
      },
      {
        id: 'b7-s5',
        stepNumber: 5,
        type: 'plug_interactive',
        title: 'Green Shape Builder Interaktif',
        instruction: 'Pilih dan gabungkan bentuk bangun datar untuk membangun Rumah Kompos, lalu tuliskan alasan strukturalmu!',
        simulatorType: 'shape_builder',
        simulatorConfig: {
          facilityTarget: 'Rumah Kompos Sekolah'
        },
        reward: { pilar: 'pemahaman', points: 35, label: 'Desainer Fasilitas Hijau' }
      },
      {
        id: 'b7-s6',
        stepNumber: 6,
        type: 'challenge',
        title: 'Tantangan: Mengapa Atap Selalu Segitiga?',
        instruction: 'Jawab pertanyaan penalaran konstruksi ramah lingkungan.',
        challengeQuestion: {
          question: 'Mengapa atap Rumah Kompos menggunakan bentuk segitiga dan bukan persegi datar?',
          options: [
            { text: 'Karena segitiga lebih murah warnanya', isCorrect: false, feedback: 'Bukan masalah warna, melainkan prinsip geometri dan gravitasi.' },
            { text: 'Karena bentuk segitiga memiliki kemiringan yang meluncurkan air hujan dan strukturnya paling kokoh menahan beban angin', isCorrect: true, feedback: 'Hebat sekali! Segitiga tidak bisa berubah bentuk tanpa mematahkan sisinya dan langsung meluncurkan air hujan.' },
            { text: 'Agar rumah kompos terlihat lebih sempit', isCorrect: false, feedback: 'Bukan agar sempit, melainkan ketahanan struktur.' }
          ],
          explanation: 'Segitiga memiliki sifat kekakuan geometri alami (triangulasi) dan kemiringan sisi miring mengalirkan air hujan dengan cepat.'
        },
        reward: { pilar: 'strategi', points: 25, label: 'Ahli Triangulasi Bangunan' }
      },
      {
        id: 'b7-s7',
        stepNumber: 7,
        type: 'decision',
        title: 'Keputusan: Material Dinding Sirkulasi',
        instruction: 'Tentukan pola ventilasi dinding agar kompos tidak berbau busuk.',
        decisionPrompt: {
          scenario: 'Bakteri pengurai kompos memerlukan oksigen. Dinding harus kokoh tetapi memiliki aliran udara.',
          options: [
            { id: 'opt1', title: 'Pola kisi persegi panjang berjajar celah 2 cm', impact: 'Sirkulasi udara lancar 100% dan kompos matang tanpa bau busuk', ecoScore: 95 },
            { id: 'opt2', title: 'Tutup rapat kedap udara dengan seng bekas', impact: 'Bakteri mati, timbul gas anaerobik berbau busuk menyengat', ecoScore: 20 }
          ]
        },
        reward: { pilar: 'strategi', points: 20, label: 'Arsitek Sirkulasi Alami' }
      },
      {
        id: 'b7-s8',
        stepNumber: 8,
        type: 'action',
        title: 'Aksi Nyata: Pembuatan Blueprint Kelas',
        instruction: 'Selesaikan lembar cetak biru fasilitas hijau kelasmu.',
        actionTask: {
          title: 'Cetak Biru Fasilitas Hijau Sekolah',
          description: 'Sajikan gambar fasilitas dengan rincian bangun datar pembentuk dan sertakan estimasi kayu palet yang diperlukan.',
          fieldOutputs: ['Nama fasilitas dirancang', 'Daftar bangun datar pembentuk', 'Alasan pemilihan geometri']
        },
        reward: { pilar: 'aksi', points: 30, label: 'Pembuat Blueprint Nyata' }
      },
      {
        id: 'b7-s9',
        stepNumber: 9,
        type: 'reflection',
        title: 'Refleksi Keindahan Geometri Alam',
        instruction: 'Tuliskan refleksimu tentang hubungan antara geometri matematika dan arsitektur alam.',
        reflectionQuestion: {
          prompt: 'Bagaimana sarang lebah (segi enam) dan pohon cemara (kerucut/segitiga) menginspirasi manusia mendesain bangunan ramah lingkungan?',
          promptHelper: 'Renungkan bagaimana alam semesta menggunakan geometri paling hemat energi.'
        },
        reward: { pilar: 'pemahaman', points: 20, label: 'Pengagum Geometri Semesta' }
      },
      {
        id: 'b7-s10',
        stepNumber: 10,
        type: 'complete',
        title: 'Desain Fasilitas Hijau Terpilih!',
        instruction: 'Rancangan rumah komposmu berhasil memenangkan sayembara arsitek cilik.',
        narrative: 'Selamat! Komite sekolah akan segera mewujudkan desain fasilitas hijaumu menjadi kenyataan di halaman sekolah!',
        reward: { pilar: 'aksi', points: 50, label: 'Lencana Master Arsitek Hijau' }
      }
    ]
  },

  // ==========================================
  // BAB 8 — ♻️ DETEKTIF SAMPAH (FLAGSHIP 12 TAHAP)
  // ==========================================
  {
    id: 8,
    chapter: 8,
    title: 'Detektif Sampah',
    subtitle: 'Misi Investigasi Audit Sampah Sekolah Terlengkap',
    icon: '♻️',
    color: '#10b981',
    gradient: 'linear-gradient(135deg, #059669, #0f766e)',
    mathTopic: 'Statistika Data, Turus (Tally), Tabel Frekuensi, & Diagram Batang',
    mathBadge: 'Statistika Data',
    environmentalTheme: 'Audit Sampah Menuju Sekolah Bebas Sampah Plastik',
    storyIntro: 'Tong sampah sekolah meluap setiap hari, tetapi tidak ada yang tahu sampah apa yang paling mendominasi. Tim Detektif BUMETIKA dikerahkan melakukan investigasi 12 tahap!',
    problemStatement: 'Lakukan audit lapangan: Ambil foto sampah, buat tebakan kategori, verifikasi dengan AI Scanner, catat turus, bentuk diagram batang, dan buat kebijakan pengurangan sampah kantin!',
    learningGoals: [
      'Mengumpulkan dan mencatat data lapangan secara sistematis',
      'Menggunakan turus (tally bundle per 5) untuk menghitung frekuensi',
      'Menyajikan data ke dalam Diagram Batang interaktif',
      'Menemukan modus (kategori terbanyak) untuk mengambil keputusan nyata'
    ],
    environmentGoal: 'Mengurangi 50% timbulan sampah plastik sekali pakai di kantin sekolah melalui kebijakan berbasis data.',
    steps: [
      {
        id: 'b8-s1',
        stepNumber: 1,
        type: 'story',
        title: 'Tahap 1: Briefing Misi Detektif',
        instruction: 'Terima lencana dan mandat penyelidikan audit sampah.',
        narrative: 'Selamat datang di Ruang Kendali Detektif Sampah! Kepala Dinas Lingkungan Hidup meminta bantuan sekolah kita: "Setiap hari 150 kg sampah keluar dari sekolah menuju TPA. Kita harus menghentikannya dengan DATA NYATA." Kamu bukan hanya pembersih sampah, kamu adalah analis data penyelamat bumi!',
        reward: { pilar: 'eksplorasi', points: 15, label: 'Penerima Mandat Detektif' }
      },
      {
        id: 'b8-s2',
        stepNumber: 2,
        type: 'observe',
        title: 'Tahap 2: Pembentukan Tim Investigasi',
        instruction: 'Bentuk regu detektif audit sampah kelasmu.',
        observationItems: [
          { label: 'Regu Elang Hijau', count: 4, icon: '🦅', detail: 'Fokus area Kantin dan Koperasi Sekolah' },
          { label: 'Regu Harimau Rimba', count: 4, icon: '🐯', detail: 'Fokus area Taman dan Halaman Utama' },
          { label: 'Regu Lumba Samudra', count: 4, icon: '🐬', detail: 'Fokus area Kelas dan Ruang Guru' }
        ],
        reward: { pilar: 'kolaborasi', points: 20, label: 'Inisiator Regu Audit' }
      },
      {
        id: 'b8-s3',
        stepNumber: 3,
        type: 'unplug',
        title: 'Tahap 3: Pembagian 4 Peran Spesifik',
        instruction: 'Tentukan peran masing-masing anggota dalam kelompok 4 orang.',
        unplugActivity: {
          task: 'Sepakati peran tim: 1) Pengamat Sampah, 2) Fotografer/Scanner, 3) Pencatat Turus, 4) Juru Bicara Analisis.',
          materials: ['Sarung tangan kain pelindung', 'Penjepit sampah bambu', 'Papan jalan audit data'],
          checklist: [
            'Pengamat: Menemukan dan memilah objek sampah',
            'Scanner: Mengambil foto dan menjalankan deteksi',
            'Pencatat: Menuliskan garis turus pada tabel',
            'Juru Bicara: Mempresentasikan hasil diagram batang'
          ]
        },
        reward: { pilar: 'kolaborasi', points: 25, label: 'Koordinator Peran Regu' }
      },
      {
        id: 'b8-s4',
        stepNumber: 4,
        type: 'observe',
        title: 'Tahap 4: Observasi Lapangan',
        instruction: 'Jelajahi 3 titik lokasi pengamatan dan amati jenis sampah yang tercecer.',
        observationItems: [
          { label: 'Kantin Sekolah', count: 85, icon: '🥪', detail: 'Didominasi kantong plastik, gelas boba, dan sedotan' },
          { label: 'Koridor Kelas', count: 45, icon: '🏫', detail: 'Didominasi kertas sobekan, bungkus snack foil, dan tutup pena' },
          { label: 'Halaman Belakang', count: 120, icon: '🍂', detail: 'Didominasi daun kering, ranting, dan sisa buah' }
        ],
        reward: { pilar: 'eksplorasi', points: 20, label: 'Penjelajah Titik Kritis' }
      },
      {
        id: 'b8-s5',
        stepNumber: 5,
        type: 'plug_interactive',
        title: 'Tahap 5: Scan & Verifikasi Investigasi AI',
        instruction: 'Gunakan kamera atau pilih sampel temuan. Tebak jenisnya lebih dulu, lalu biarkan AI menganalisis, dan lakukan verifikasi data!',
        simulatorType: 'waste_detective',
        simulatorConfig: {
          subStage: 'scanner'
        },
        reward: { pilar: 'pemahaman', points: 35, label: 'Investigator Sampah AI' }
      },
      {
        id: 'b8-s6',
        stepNumber: 6,
        type: 'plug_interactive',
        title: 'Tahap 6: Catat Data Masuk',
        instruction: 'Review data hasil verifikasi sampah yang telah dikelompokkan ke 4 kategori utama.',
        simulatorType: 'waste_detective',
        simulatorConfig: {
          subStage: 'data_entry'
        },
        reward: { pilar: 'pemahaman', points: 20, label: 'Pencatat Data Akurat' }
      },
      {
        id: 'b8-s7',
        stepNumber: 7,
        type: 'plug_interactive',
        title: 'Tahap 7: Turus Interaktif (Interactive Tally)',
        instruction: 'Ketuk tombol hitung untuk membuat ikatan garis turus (||||/ = bundel 5).',
        simulatorType: 'waste_detective',
        simulatorConfig: {
          subStage: 'tally'
        },
        reward: { pilar: 'pemahaman', points: 35, label: 'Master Garis Turus' }
      },
      {
        id: 'b8-s8',
        stepNumber: 8,
        type: 'plug_interactive',
        title: 'Tahap 8: Generator Diagram Batang',
        instruction: 'Amati transformasi otomatis dari data turus menjadi diagram batang visual yang komunikatif.',
        simulatorType: 'waste_detective',
        simulatorConfig: {
          subStage: 'chart'
        },
        reward: { pilar: 'pemahaman', points: 35, label: 'Visualisator Diagram Batang' }
      },
      {
        id: 'b8-s9',
        stepNumber: 9,
        type: 'challenge',
        title: 'Tahap 9: Analisis Data & Modus',
        instruction: 'Jawab pertanyaan analisis berdasarkan data diagram batang yang dihasilkan.',
        challengeQuestion: {
          question: 'Dari diagram batang audit: Plastik Sekali Pakai = 45 buah, Kertas = 20 buah, Organik/Daun = 30 buah, B3/Logam = 5 buah. Manakah nilai MODUS (kategori terbanyak) dan bahayanya bagi sekolah?',
          options: [
            { text: 'Kertas (20), karena kertas mudah robek', isCorrect: false, feedback: '20 bukan frekuensi tertinggi.' },
            { text: 'Plastik Sekali Pakai (45 buah), karena paling banyak dan butuh ratusan tahun terurai', isCorrect: true, feedback: 'Tepat sekali! Modus data adalah Plastik Sekali Pakai (45 item), sumber masalah utama polusi sekolah.' },
            { text: 'B3/Logam (5 buah)', isCorrect: false, feedback: '5 adalah nilai minimum/terkecil.' }
          ],
          explanation: 'Modus adalah data yang memiliki frekuensi pemunculan tertinggi. Plastik sekali pakai mencapai 45 item, menjadikannya prioritas penanganan.'
        },
        reward: { pilar: 'strategi', points: 30, label: 'Analis Modus Data' }
      },
      {
        id: 'b8-s10',
        stepNumber: 10,
        type: 'decision',
        title: 'Tahap 10: Pengambilan Keputusan Kantin',
        instruction: 'Gunakan fakta data untuk menetapkan aturan baru sekolah.',
        decisionPrompt: {
          scenario: 'Data membuktikan 45 sampah plastik berasal dari gelas es teh dan sedotan kantin. Apa kebijakan terbaik untuk Kepala Sekolah?',
          options: [
            { id: 'opt1', title: 'Kebijakan Tumbler Wajib & Larangan Sedotan Plastik', impact: 'Mengurangi langsung 80% timbulan sampah plastik di kantin', ecoScore: 100 },
            { id: 'opt2', title: 'Hanya menambah tempat sampah lebih besar', impact: 'Sampah tetap meluap dan TPA semakin penuh', ecoScore: 30 }
          ]
        },
        reward: { pilar: 'strategi', points: 25, label: 'Pembuat Kebijakan Berbasis Data' }
      },
      {
        id: 'b8-s11',
        stepNumber: 11,
        type: 'action',
        title: 'Tahap 11: Aksi Nyata Kampanye Sekolah',
        instruction: 'Luncurkan program "Senin Bawa Wadah" bersama seluruh perwakilan kelas.',
        actionTask: {
          title: 'Deklarasi Sekolah Bebas Plastik',
          description: 'Pajang diagram batang hasil audit di papan mading depan kantin sekolah dan bagikan stiker kampanye tumbler.',
          fieldOutputs: ['Nama duta kantin hijau', 'Jumlah pengurangan plastik tertarget', 'Jadwal audit ulang bulan depan']
        },
        reward: { pilar: 'aksi', points: 35, label: 'Aktivis Zero Waste' }
      },
      {
        id: 'b8-s12',
        stepNumber: 12,
        type: 'reflection',
        title: 'Tahap 12: Refleksi Kekuatan Data',
        instruction: 'Renungkan bagaimana matematika statistik mengubah kebiasaan manusia.',
        reflectionQuestion: {
          prompt: 'Mengapa orang baru tersadar dan mau berubah ketika melihat bukti angka dan diagram batang, dibandingkan hanya sekadar dinasihati kata-kata?',
          promptHelper: 'Bagaimana data matematika memberikan kejujuran objektif tentang kondisi bumi kita?'
        },
        reward: { pilar: 'pemahaman', points: 25, label: 'Filosofi Kejujuran Data' }
      }
    ]
  },

  // ==========================================
  // BAB 9 — 💰 SATU JUTA KEBAIKAN
  // ==========================================
  {
    id: 9,
    chapter: 9,
    title: 'Satu Juta Kebaikan',
    subtitle: 'Alokasi Cerdas Anggaran Hijau Rp1.000.000',
    icon: '💰',
    color: '#eab308',
    gradient: 'linear-gradient(135deg, #eab308, #ca8a04)',
    mathTopic: 'Bilangan Cacah s.d. 1.000.000, Estimasi, & Operasi Hitung',
    mathBadge: 'Bilangan Jutaan',
    environmentalTheme: 'Green Budgeting & Manajemen Finansial Ekologis',
    storyIntro: 'Sekolah memenangkan hadiah dana lingkungan sebesar Rp1.000.000 (Satu Juta Rupiah). Dana ini harus dibelanjakan untuk program penghijauan secara cerdas tanpa defisit.',
    problemStatement: 'Daftar kebutuhan: Bibit Pohon Buah (Rp625.000), Komposter Komunal (Rp350.000). Berapa total biaya, berapa sisa saldo anggaran, dan apa keputusan terbaik untuk sisa uang tersebut?',
    learningGoals: [
      'Membaca, menulis, dan mengoperasikan bilangan cacah hingga 1.000.000',
      'Melakukan estimasi dan penjumlahan/pengurangan nilai uang',
      'Mengambil keputusan alokasi dana sisa anggaran yang bernilai ekologis tinggi'
    ],
    environmentGoal: 'Mengoptimalkan pemanfaatan dana hijau Rp1.000.000 untuk dampak lingkungan jangka panjang di sekolah.',
    steps: [
      {
        id: 'b9-s1',
        stepNumber: 1,
        type: 'story',
        title: 'Cek Anggaran Rp1.000.000',
        instruction: 'Lihat pengumuman hadiah dana hijau sekolah.',
        narrative: 'Sekolah kita dianugerahi penghargaan Adiwiyata dan menerima dana stimulus Rp1.000.000 (Satu Juta Rupiah)! Komite sekolah menyerahkan wewenang kepada Satgas BUMETIKA: "Gunakan uang ini sebaik mungkin. Tidak boleh defisit, tidak boleh mubazir, dan setiap rupiah harus menghasilkan oksigen bagi bumi!"',
        reward: { pilar: 'eksplorasi', points: 15, label: 'Penerima Mandat Anggaran' }
      },
      {
        id: 'b9-s2',
        stepNumber: 2,
        type: 'observe',
        title: 'Daftar Harga Pasar Hijau',
        instruction: 'Amati pricelist bibit dan peralatan lingkungan dari mitra petani lokal.',
        observationItems: [
          { label: 'Paket 10 Bibit Pohon Mangga & Jambu', count: 625000, icon: '🌳', detail: 'Rp625.000 (Investasi oksigen & buah puluhan tahun)' },
          { label: 'Unit Komposter Drum Komunal', count: 350000, icon: '🛢️', detail: 'Rp350.000 (Mengolah 50 kg sampah kantin per minggu)' },
          { label: 'Paket Sarung Tangan & Sekop Mini', count: 20000, icon: '🧤', detail: 'Rp20.000 (Alat kerja berkebun siswa)' },
          { label: 'Bibit Sayur Bayam & Kangkung Sachet', count: 5000, icon: '🌱', detail: 'Rp5.000 per sachet benih unggul' }
        ],
        reward: { pilar: 'eksplorasi', points: 20, label: 'Surveyor Harga Hijau' }
      },
      {
        id: 'b9-s3',
        stepNumber: 3,
        type: 'unplug',
        title: 'Simulasi Uang Kertas & Papan Anggaran',
        instruction: 'Gunakan kartu uang mainan nilai ratus ribuan dan puluh ribuan.',
        unplugActivity: {
          task: 'Pegang 10 lembar uang Rp100.000 (total Rp1.000.000). Bayarkan Rp625.000 untuk bibit dan Rp350.000 untuk komposter drum.',
          materials: ['Uang mainan pecahan Rp100.000, Rp50.000, Rp20.000, Rp5.000', 'Buku kas tabel belanja'],
          checklist: [
            'Hitung uang awal: 10 × Rp100.000 = Rp1.000.000',
            'Pisahkan pembayaran Bibit: Rp625.000',
            'Pisahkan pembayaran Komposter: Rp350.000',
            'Hitung sisa uang fisik yang tersisa di tangan!'
          ]
        },
        reward: { pilar: 'kolaborasi', points: 25, label: 'Akuntan Kas Fisik' }
      },
      {
        id: 'b9-s4',
        stepNumber: 4,
        type: 'concept',
        title: 'Temukan Konsep Bilangan Jutaan & Penjumlahan',
        instruction: 'Pelajari penulisan angka Rp1.000.000 dan pengurangan bersusun.',
        conceptHighlight: {
          mathTopic: 'Operasi Bilangan Cacah s.d. 1.000.000',
          summary: '1 Juta memiliki enam angka nol di belakang angka satu (1.000.000).',
          formulaOrRule: 'Total Belanja = Rp625.000 + Rp350.000 = Rp975.000 | Sisa Anggaran = Rp1.000.000 - Rp975.000 = Rp25.000',
          keyPoints: [
            '625.000 (6 ratus ribuan, 2 puluh ribuan, 5 ribuan)',
            '350.000 (3 ratus ribuan, 5 puluh ribuan)',
            'Jumlah = 975.000 (9 ratus ribuan, 7 puluh ribuan, 5 ribuan)',
            'Sisa Saldo = Rp25.000 tepat'
          ]
        },
        reward: { pilar: 'pemahaman', points: 30, label: 'Master Hitung Jutaan' }
      },
      {
        id: 'b9-s5',
        stepNumber: 5,
        type: 'plug_interactive',
        title: 'Budget Builder Interaktif',
        instruction: 'Kelola alokasi dana Rp1.000.000, aktifkan item belanja, dan lihat sisa saldo kas secara real-time!',
        simulatorType: 'budget_builder',
        simulatorConfig: {
          maxBudget: 1000000,
          presetItems: [
            { id: 'bibit', name: 'Paket 10 Bibit Pohon', cost: 625000, required: true },
            { id: 'komposter', name: 'Komposter Komunal', cost: 350000, required: true },
            { id: 'sekop', name: 'Sarung Tangan & Sekop', cost: 20000, required: false },
            { id: 'benih', name: 'Sachet Benih Sayur Cepat Panen', cost: 5000, required: false }
          ]
        },
        reward: { pilar: 'pemahaman', points: 35, label: 'Manajer Finansial Hijau' }
      },
      {
        id: 'b9-s6',
        stepNumber: 6,
        type: 'challenge',
        title: 'Tantangan: Sisa Rp25.000 Mau Dipakai Apa?',
        instruction: 'Gunakan sisa saldo Rp25.000 untuk memaksimalkan dampak lingkungan.',
        challengeQuestion: {
          question: 'Saldo kas tersisa Rp25.000. Manakah pilihan alokasi yang paling cerdas dan berdampak positif bagi kebun sekolah?',
          options: [
            { text: 'Membeli permen dan minuman manis sachet untuk camilan panitia', isCorrect: false, feedback: 'Uang habis dan malah menambah sampah plastik baru!' },
            { text: 'Membeli 5 sachet benih kangkung & bayam unggul (5 × Rp5.000 = Rp25.000)', isCorrect: true, feedback: 'Luar biasa! Rp25.000 diubah menjadi ratusan ikat sayur segar untuk makan siang sehat!' },
            { text: 'Membiarkan uang hilang tanpa dicatat di buku kas', isCorrect: false, feedback: 'Setiap rupiah harus dipertanggungjawabkan.' }
          ],
          explanation: 'Membeli 5 sachet benih bayam mengoptimalkan sisa dana Rp25.000 menjadi sumber pangan hijau sekolah.'
        },
        reward: { pilar: 'strategi', points: 25, label: 'Pengambil Keputusan Anggaran' }
      },
      {
        id: 'b9-s7',
        stepNumber: 7,
        type: 'decision',
        title: 'Keputusan: Transparansi Laporan Kas',
        instruction: 'Tentukan cara menyampaikan laporan pertanggungjawaban dana Rp1.000.000.',
        decisionPrompt: {
          scenario: 'Warga sekolah berhak mengetahui ke mana dana Rp1.000.000 dialokasikan.',
          options: [
            { id: 'opt1', title: 'Pasang Transparansi Kas di Mading Lengkap dengan Nota Pembelian', impact: 'Mendapat kepercayaan penuh dari seluruh guru dan orang tua murid', ecoScore: 100 },
            { id: 'opt2', title: 'Simpan nota di saku tanpa memberitahu siapa-siapa', impact: 'Menimbulkan kecurigaan dan hilangnya semangat gotong royong', ecoScore: 20 }
          ]
        },
        reward: { pilar: 'strategi', points: 20, label: 'Bendahara Hijau Jujur' }
      },
      {
        id: 'b9-s8',
        stepNumber: 8,
        type: 'action',
        title: 'Aksi Nyata: Proposal Satu Juta Kebaikan',
        instruction: 'Tanda tangani lembar alokasi anggaran Rp1.000.000 bersama Kepala Sekolah.',
        actionTask: {
          title: 'Lembar Pengesahan Anggaran Hijau',
          description: 'Cetak rincian belanja: Bibit Rp625.000 + Komposter Rp350.000 + 5 Benih Sayur Rp25.000 = Tepat Rp1.000.000.',
          fieldOutputs: ['Total belanja Rp1.000.000', 'Sisa saldo Rp0 (efisien optimal)', 'Tanda tangan persetujuan']
        },
        reward: { pilar: 'aksi', points: 30, label: 'Pengelola Dana Resmi' }
      },
      {
        id: 'b9-s9',
        stepNumber: 9,
        type: 'reflection',
        title: 'Refleksi Nilai Sejati Uang Bagi Bumi',
        instruction: 'Renungkan bagaimana matematika keuangan bisa menjadi berkah ekologis.',
        reflectionQuestion: {
          prompt: 'Mengapa kekayaan sejati sebuah sekolah tidak diukur dari berapa banyak uang yang disimpan, melainkan berapa banyak pohon yang tumbuh dari uang tersebut?',
          promptHelper: 'Renungkan bagaimana Satu Juta Rupiah berubah menjadi oksigen yang dihirup ribuan anak.'
        },
        reward: { pilar: 'pemahaman', points: 20, label: 'Filosofi Uang Hijau' }
      },
      {
        id: 'b9-s10',
        stepNumber: 10,
        type: 'complete',
        title: 'Misi Satu Juta Kebaikan Selesai!',
        instruction: 'Anggaran Rp1.000.000 telah dialokasikan dengan efisiensi 100% tanpa defisit.',
        narrative: 'Selamat! Bibit pohon telah ditanam, komposter mulai beroperasi, dan benih bayam mulai bersemi. Kamu telah menuntaskan seluruh 9 Misi Akbar BUMETIKA!',
        reward: { pilar: 'aksi', points: 50, label: 'Lencana Pahlawan BUMETIKA' }
      }
    ]
  }
];

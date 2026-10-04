import { ClassroomPhase, ChapterClassroomData } from '../types/classroom';

export const CLASSROOM_PHASES: ClassroomPhase[] = [
  {
    id: 'mood_check',
    stepNumber: 1,
    title: 'Welcome & Mood Check',
    defaultMinutes: 3,
    objective: 'Membangun suasana kelas positif, cek emosi siswa, dan menyampaikan misi belajar sesi hari ini.',
    guideForTeacher: 'Minta siswa menekan tombol mood di IFP atau mengacungkan jempol sesuai perasaan mereka. Pastikan semua siswa merasa aman dan siap belajar.',
    activityType: 'whole_class'
  },
  {
    id: 'pre_assessment',
    stepNumber: 2,
    title: 'Pre-Assessment Diagnostik',
    defaultMinutes: 7,
    objective: 'Memetakan pengetahuan awal siswa tentang konsep matematika bab sebelum materi diajarkan.',
    guideForTeacher: 'Jalankan 3 soal diagnostik singkat di layar IFP. Bukan untuk nilai rapor, melainkan untuk melihat titik awal pemahaman kelas.',
    activityType: 'whole_class'
  },
  {
    id: 'team_formation',
    stepNumber: 3,
    title: 'Pembentukan Tim & Rotasi 5 Peran',
    defaultMinutes: 5,
    objective: 'Membagi kelas menjadi 4–5 kelompok heterogen dengan pembagian peran yang adil dan bergiliran.',
    guideForTeacher: 'Gunakan generator tim di layar IFP. Pastikan setiap siswa memegang 1 peran: Pembaca, Pencatat, Pemikir Strategi, Operator IFP, atau Presenter.',
    activityType: 'teams'
  },
  {
    id: 'icebreaker',
    stepNumber: 4,
    title: 'Icebreaker & Gerak Fisik',
    defaultMinutes: 5,
    objective: 'Membangkitkan konsentrasi dan energi belajar lewat gerakan fisik dan tepuk pola numerasi.',
    guideForTeacher: 'Pimpin gerakan ritmis kelas sesuai panduan di layar IFP agar anak bergerak aktif sebelum berpikir mendalam.',
    activityType: 'whole_class'
  },
  {
    id: 'explore_concept',
    stepNumber: 5,
    title: 'Eksplorasi Konsep Interaktif',
    defaultMinutes: 12,
    objective: 'Guru memandu pemahaman konsep matematika kontekstual dengan manipulasi visual di layar IFP.',
    guideForTeacher: 'Gunakan visual layar untuk mengajak siswa menalar, bertanya, dan mengaitkan konsep dengan masalah bumi nyata.',
    activityType: 'whole_class'
  },
  {
    id: 'main_game_ifp',
    stepNumber: 6,
    title: 'Main Game di IFP (Bergiliran)',
    defaultMinutes: 15,
    objective: 'Kelompok mengirimkan Operator IFP ke depan layar untuk memainkan simulator matematika.',
    guideForTeacher: 'Panggil Operator IFP dari masing-masing regu secara bergiliran. Tim di bangku membantu memikirkan strategi.',
    activityType: 'ifp_operator'
  },
  {
    id: 'team_mission',
    stepNumber: 7,
    title: 'Misi Meja Tim (Benda Konkret)',
    defaultMinutes: 18,
    objective: 'Kerja kelompok di meja masing-masing memecahkan tantangan menggunakan kartu fisik, alat ukur, atau LKPD.',
    guideForTeacher: 'Berkeliling ke setiap kelompok. Berikan pertanyaan pancingan jika ada kelompok yang macet.',
    activityType: 'teams'
  },
  {
    id: 'showtime',
    stepNumber: 8,
    title: 'Showtime & Presentasi Strategi',
    defaultMinutes: 7,
    objective: 'Presenter kelompok menyampaikan proses pemikiran dan keputusan lingkungan di depan kelas.',
    guideForTeacher: 'Beri apresiasi pada keberanian, penalaran logis, dan saling menanggapi antar kelompok secara santun.',
    activityType: 'presentation'
  },
  {
    id: 'post_assessment',
    stepNumber: 9,
    title: 'Post-Assessment & Refleksi Kelas',
    defaultMinutes: 8,
    objective: 'Mengevaluasi lonjakan pemahaman (growth) dan menyimpulkan hikmah menjaga bumi hari ini.',
    guideForTeacher: 'Lihat perbandingan hasil pre vs post assessment di layar. Tutup dengan apresiasi dan refleksi moral.',
    activityType: 'reflection'
  }
];

export const CHAPTER_CLASSROOM_DATA: Record<number, ChapterClassroomData> = {
  // ==========================================
  // BAB 1 — SENSUS HIJAU
  // ==========================================
  1: {
    chapter: 1,
    chapterTitle: 'Sensus Hijau — Nilai Tempat Bilangan Cacah s.d. 100.000',
    icebreakerTask: {
      title: 'Tepuk Nilai Tempat Berantai',
      instructions: [
        'Guru menyebutkan digit bilangan cacah (cth: 24.350).',
        'Siswa bertepuk: 2x untuk Puluh Ribuan (Paha), 4x untuk Ribuan (Tangan), 3x untuk Ratusan (Bahu), 5x untuk Puluhan (Jari)!',
        'Kelompok yang paling kompak mendapatkan lencana konsentrasi pertama!'
      ],
      durationText: '5 Menit Gerak Ritmik'
    },
    preAssessment: [
      {
        id: 'b1-q1',
        question: 'Pada bilangan 35.820, angka 5 berada pada nilai tempat...',
        options: ['Puluhan', 'Ratusan', 'Ribuan', 'Puluh Ribuan'],
        correctIdx: 2,
        conceptHint: 'Urutan dari kanan: Satuan (0), Puluhan (2), Ratusan (8), Ribuan (5).'
      },
      {
        id: 'b1-q2',
        question: 'Mana yang bernilai lebih besar: 42.150 atau 42.510?',
        options: ['42.150', '42.510', 'Keduanya sama besar', 'Tidak dapat ditentukan'],
        correctIdx: 1,
        conceptHint: 'Puluh ribuan dan ribuan sama (42.000), tapi 500 > 100 pada tempat ratusan.'
      },
      {
        id: 'b1-q3',
        question: 'Bentuk panjang dari 26.932 adalah...',
        options: [
          '20.000 + 6.000 + 900 + 30 + 2',
          '2.000 + 600 + 90 + 3 + 2',
          '26 + 932',
          '200.000 + 60.000 + 9.000'
        ],
        correctIdx: 0,
        conceptHint: 'Jumlahkan nilai setiap digit berdasarkan kelipatan nilai tempatnya.'
      }
    ],
    postAssessment: [
      {
        id: 'b1-post1',
        question: 'Jika sekolah memiliki 67.420 bibit dan menambah 10.000 bibit, berapa jumlahnya sekarang?',
        options: ['67.520', '77.420', '68.420', '87.420'],
        correctIdx: 1,
        conceptHint: 'Digit pada nilai tempat puluh ribuan bertambah 1: 6 + 1 = 7 puluh ribuan.'
      },
      {
        id: 'b1-post2',
        question: 'Data sensus pohon: Pohon Mahoni 12.450, Trembesi 12.540. Pohon mana yang lebih banyak?',
        options: ['Mahoni', 'Trembesi', 'Sama banyak', 'Tidak ada pohon'],
        correctIdx: 1,
        conceptHint: 'Bandingkan nilai tempat ratusan: 500 (Trembesi) lebih banyak dari 400 (Mahoni).'
      }
    ],
    teamMissionGuide: {
      title: 'Audit Aset Meja Tim & Sensus Kelas Nyata',
      materials: ['Kertas karton sensus regu', 'Stiker nomor nilai tempat', 'Kalkulator tim'],
      missionPrompt: 'Setiap kelompok menghitung total benda ramah lingkungan di zona mejanya: tumbler siswa, daun kering di pot koridor, dan sampah terpilah. Tuliskan dalam bentuk panjang nilai tempat!',
      expectedDeliverables: [
        'Kartu Sensus Tim terisi angka bilangan cacah',
        'Dekomposisi Puluh Ribuan s.d. Satuan',
        'Pernyataan komparasi antar kelompok'
      ]
    }
  },

  // ==========================================
  // BAB 2 — JADWAL PENJAGA KEBUN
  // ==========================================
  2: {
    chapter: 2,
    chapterTitle: 'Jadwal Penjaga Kebun — KPK & FPB',
    icebreakerTask: {
      title: 'Tepuk Pola Kelipatan (Boom Clik)',
      instructions: [
        'Hitung berurutan dari 1 sampai 30 mengelilingi kelas.',
        'Jika giliran kelipatan 3 ucapkan "SIRAM!", jika kelipatan 5 ucapkan "PANEN!", jika kelipatan keduanya (15, 30) ucapkan "BUMETIKA!"',
        'Siswa yang salah duduk tersenyum dan menyemangati teman!'
      ],
      durationText: '5 Menit Konsentrasi'
    },
    preAssessment: [
      {
        id: 'b2-q1',
        question: 'Kelipatan persekutuan pertama dari 3 dan 5 adalah...',
        options: ['8', '15', '20', '30'],
        correctIdx: 1,
        conceptHint: 'Kelipatan 3: 3, 6, 9, 12, 15... Kelipatan 5: 5, 10, 15...'
      },
      {
        id: 'b2-q2',
        question: 'FPB digunakan ketika kita ingin...',
        options: [
          'Mencari waktu pertemuan berikutnya yang sama',
          'Membagikan benda ke dalam kelompok terbanyak sama rata tanpa sisa',
          'Menjumlahkan semua angka',
          'Mengalikan bilangan secara terus menerus'
        ],
        correctIdx: 1,
        conceptHint: 'FPB = Faktor Persekutuan Terbesar untuk pembagian paket adil.'
      },
      {
        id: 'b2-q3',
        question: 'Faktor dari bilangan 12 adalah...',
        options: ['1, 2, 3, 4, 6, 12', '2, 4, 6, 8, 10, 12', '12, 24, 36', '3, 6, 9, 12'],
        correctIdx: 0,
        conceptHint: 'Faktor adalah bilangan yang dapat membagi habis 12 tanpa sisa.'
      }
    ],
    postAssessment: [
      {
        id: 'b2-post1',
        question: 'Tiga kelompok menyiram tiap 3, 5, dan 6 hari. Di hari ke berapa mereka menyiram bersamaan?',
        options: ['Hari ke-15', 'Hari ke-20', 'Hari ke-30', 'Hari ke-60'],
        correctIdx: 2,
        conceptHint: 'KPK(3, 5, 6) = 30.'
      },
      {
        id: 'b2-post2',
        question: 'Ada 24 bibit tomat dan 36 bibit cabai. Berapa bedeng terbanyak yang bisa dibuat dengan isi sama?',
        options: ['6 bedeng', '12 bedeng', '18 bedeng', '24 bedeng'],
        correctIdx: 1,
        conceptHint: 'FPB dari 24 dan 36 adalah 12 bedeng (masing-masing 2 tomat dan 3 cabai).'
      }
    ],
    teamMissionGuide: {
      title: 'Penyusunan Kalender Piket Kebun 1 Bulan',
      materials: ['Kalender dinding 30 kotak', 'Stiker 3 warna kelompok', 'Bibit mainan'],
      missionPrompt: 'Tempelkan stiker jadwal 3 kelompok dan temukan tanggal pertemuan akbar. Bagikan 24 bibit ke bedeng kelompok secara adil menggunakan FPB!',
      expectedDeliverables: [
        'Kalender piket terpadu 30 hari',
        'Perhitungan FPB paket bibit tanpa sisa'
      ]
    }
  },

  // ==========================================
  // BAB 3 — LABORATORIUM TAKARAN
  // ==========================================
  3: {
    chapter: 3,
    chapterTitle: 'Laboratorium Takaran — Pecahan Eco-Enzyme (1:3:10)',
    icebreakerTask: {
      title: 'Estafet Tubuh Pecahan',
      instructions: [
        'Jika guru berkata "Satu Utuh!", seluruh kelompok berdiri bergandengan.',
        'Jika guru berkata "Setengah!", separuh anggota kelompok jongkok.',
        'Jika guru berkata "Tiga per empat!", 3 dari 4 siswa mengangkat tangan hijau!'
      ],
      durationText: '5 Menit Keseimbangan'
    },
    preAssessment: [
      {
        id: 'b3-q1',
        question: 'Jika 1 wadah dibagi menjadi 14 bagian sama besar, maka 3 bagian bernilai...',
        options: ['3/14', '14/3', '1/3', '3/10'],
        correctIdx: 0,
        conceptHint: 'Pembilang adalah bagian yang diambil (3), penyebut total keseluruhan (14).'
      },
      {
        id: 'b3-q2',
        question: 'Manakah pecahan yang senilai dengan 1/14 jika dikalikan 2?',
        options: ['2/14', '2/28', '1/28', '3/28'],
        correctIdx: 1,
        conceptHint: 'Kalikan pembilang dan penyebut dengan angka yang sama: 1×2 / 14×2 = 2/28.'
      },
      {
        id: 'b3-q3',
        question: 'Dari pecahan 1/14, 3/14, dan 10/14, manakah porsi yang paling besar?',
        options: ['1/14 (Molase)', '3/14 (Kulit Buah)', '10/14 (Air)', 'Semua sama besar'],
        correctIdx: 2,
        conceptHint: 'Pada penyebut yang sama, pembilang terbesar menunjukkan porsi terbesar.'
      }
    ],
    postAssessment: [
      {
        id: 'b3-post1',
        question: 'Urutan bahan formula eco-enzyme dari bagian terkecil ke terbesar adalah...',
        options: [
          'Air (10/14) < Buah (3/14) < Molase (1/14)',
          'Molase (1/14) < Buah (3/14) < Air (10/14)',
          'Buah (3/14) < Molase (1/14) < Air (10/14)'
        ],
        correctIdx: 1,
        conceptHint: '1/14 < 3/14 < 10/14.'
      },
      {
        id: 'b3-post2',
        question: 'Jika wadah diperbesar 2x lipat menjadi 28 liter, berapa liter sisa buah yang dibutuhkan?',
        options: ['3 liter', '6 liter', '10 liter', '14 liter'],
        correctIdx: 1,
        conceptHint: 'Pecahan senilai: 3/14 senilai dengan 6/28. Maka butuh 6 liter sisa buah.'
      }
    ],
    teamMissionGuide: {
      title: 'Formulasi Wadah Nyata Eco-Enzyme Tim',
      materials: ['Gelas ukur plastik', '14 balok kartu pecahan', 'Botol bekas'],
      missionPrompt: 'Susun 14 kartu takaran menjadi 1 botol utuh: 1 bagian molase, 3 bagian sisa buah, dan 10 bagian air. Uji pecahan senilainya jika volume botol digandakan 2x lipat!',
      expectedDeliverables: [
        'Diagram botol 14 petak terisi label',
        'Pembuktian pecahan senilai 2/28, 6/28, 20/28'
      ]
    }
  },

  // ==========================================
  // BAB 4 — KEBUN SEKOLAH
  // ==========================================
  4: {
    chapter: 4,
    chapterTitle: 'Kebun Sekolah — Keliling Bangun Datar & Pagar Bambu',
    icebreakerTask: {
      title: 'Langkah Mengelilingi Batas',
      instructions: [
        'Siswa berbaris memanjang membentuk persegi panjang di tengah kelas.',
        'Siswa berjalan serempak mengitari garis batas sambil menghitung langkah tepi: "Satu, dua, tiga... KELILING!"',
        'Pahami bahwa keliling adalah panjang lintasan memutar sekeliling tepian.'
      ],
      durationText: '5 Menit Langkah Ritmik'
    },
    preAssessment: [
      {
        id: 'b4-q1',
        question: 'Keliling suatu bangun datar artinya...',
        options: [
          'Besar daerah di dalam bangun',
          'Jumlah panjang seluruh sisi-sisi tepinya',
          'Perkalian panjang dengan lebar',
          'Tinggi dari bangun tersebut'
        ],
        correctIdx: 1,
        conceptHint: 'Keliling adalah lintasan batas luar suatu bangun datar tertutup.'
      },
      {
        id: 'b4-q2',
        question: 'Kebun berukuran panjang 8 m dan lebar 5 m. Berapakah kelilingnya?',
        options: ['13 meter', '26 meter', '40 meter', '52 meter'],
        correctIdx: 1,
        conceptHint: 'Rumus: K = 2 × (p + l) = 2 × (8 + 5) = 2 × 13 = 26 meter.'
      },
      {
        id: 'b4-q3',
        question: 'Jika 1 meter pagar memerlukan 4 bilah bambu, berapa bilah bambu untuk pagar 10 meter?',
        options: ['14 bilah', '24 bilah', '40 bilah', '100 bilah'],
        correctIdx: 2,
        conceptHint: '10 meter × 4 bilah/meter = 40 bilah bambu.'
      }
    ],
    postAssessment: [
      {
        id: 'b4-post1',
        question: 'Kebun segitiga memiliki sisi 6 m, 8 m, dan 10 m. Keliling kebun tersebut adalah...',
        options: ['24 meter', '48 meter', '80 meter', '240 meter'],
        correctIdx: 0,
        conceptHint: 'Keliling segitiga = sisi A + sisi B + sisi C = 6 + 8 + 10 = 24 meter.'
      },
      {
        id: 'b4-post2',
        question: 'Jika keliling kebun adalah 26 meter, total bilah bambu yang dibutuhkan (4 bilah/m) adalah...',
        options: ['52 bilah', '104 bilah', '120 bilah', '208 bilah'],
        correctIdx: 1,
        conceptHint: '26 meter × 4 bilah = 104 bilah bambu.'
      }
    ],
    teamMissionGuide: {
      title: 'Pengukuran Lapangan & Desain Pagar Bambu Kebun',
      materials: ['Meteran gulung (roll)', 'Kapur penanda', 'Potongan lidi simulasi bambu'],
      missionPrompt: 'Ukur sisi kebun nyata atau denah kelas. Hitung keliling batas pagar dan estimasi kebutuhan batang bambu agar tidak ada sisa bahan alami terbuang!',
      expectedDeliverables: [
        'Sketsa denah kebun dengan ukuran 4 sisi',
        'Perhitungan keliling dan total bilah bambu'
      ]
    }
  },

  // ==========================================
  // BAB 5 — SELAMATKAN LAHAN HIJAU
  // ==========================================
  5: {
    chapter: 5,
    chapterTitle: 'Selamatkan Lahan Hijau — Luas & Kisi Satuan (≥60%)',
    icebreakerTask: {
      title: 'Tebak Petak Kotak Tubuh',
      instructions: [
        'Buat kotak 3x3 petak di lantai menggunakan selotip.',
        'Siswa melompat ke petak yang disebutkan guru: "Petak pojok!", "Petak tengah!", "Isi 5 petak hijau!"',
        'Latih visualisasi satuan luas petak berpetak.'
      ],
      durationText: '5 Menit Lompat Petak'
    },
    preAssessment: [
      {
        id: 'b5-q1',
        question: 'Pada papan berpetak 10 baris × 10 kolom, berapakah jumlah seluruh petak kotak?',
        options: ['20 petak', '50 petak', '100 petak', '1000 petak'],
        correctIdx: 2,
        conceptHint: '10 × 10 = 100 petak satuan.'
      },
      {
        id: 'b5-q2',
        question: 'Jika 65 dari 100 petak adalah tanaman hijau, berapa persentase lahan hijaunya?',
        options: ['6,5%', '35%', '65%', '100%'],
        correctIdx: 2,
        conceptHint: '65 petak dari 100 petak bernilai tepat 65%.'
      },
      {
        id: 'b5-q3',
        question: 'Mengapa sekolah harus memiliki minimal 60% lahan hijau resapan air?',
        options: [
          'Agar sekolah terlihat gelap',
          'Agar air hujan dapat meresap ke tanah dan tidak terjadi banjir',
          'Agar siswa tidak bisa bermain di lapangan',
          'Agar gedung sekolah terlihat tua'
        ],
        correctIdx: 1,
        conceptHint: 'Daerah resapan air menyerap limpasan air hujan untuk mencegah genangan banjir.'
      }
    ],
    postAssessment: [
      {
        id: 'b5-post1',
        question: 'Sekolah memiliki 58 petak hijau dari 100 petak. Apakah sekolah sudah aman dari banjir?',
        options: [
          'Aman, karena sudah lebih dari separuh',
          'Belum aman, karena syarat minimal resapan adalah 60 petak (≥60%)',
          'Sangat aman, air tidak butuh resapan',
          'Tidak dapat diprediksi'
        ],
        correctIdx: 1,
        conceptHint: '58 petak < 60 petak. Sekolah berisiko banjir jika petak hijau di bawah 60%.'
      },
      {
        id: 'b5-post2',
        question: 'Jika ada 100 petak dan 40 petak dijadikan gedung, berapa petak hijau yang tersisa?',
        options: ['40 petak', '50 petak', '60 petak', '70 petak'],
        correctIdx: 2,
        conceptHint: '100 petak - 40 petak bangunan = 60 petak hijau (tepat batas aman 60%).'
      }
    ],
    teamMissionGuide: {
      title: 'Penyusunan Tata Ruang Hijau pada Kertas Strimin 10×10',
      materials: ['Kertas berpetak 100 kotak', 'Pensil warna hijau dan abu-abu', 'Penggaris'],
      missionPrompt: 'Rancang penempatan gedung kelas dan taman resapan pada kertas kotak 100. Buktikan bahwa petak hijau kalian bernilai minimal 60%!',
      expectedDeliverables: [
        'Gambar denah 100 petak terwarnai rapi',
        'Tabel perhitungan persentase luas hijau'
      ]
    }
  },

  // ==========================================
  // BAB 6 — AIR HARUS MENGALIR
  // ==========================================
  6: {
    chapter: 6,
    chapterTitle: 'Air Harus Mengalir — Pengukuran Sudut & Talang Hujan',
    icebreakerTask: {
      title: 'Senam Sudut Jam',
      instructions: [
        'Rentangkan kedua tangan: jika guru berteriak "SUDUT SIKU-SIKU!", buat sudut 90° tegak.',
        'Jika guru berkata "SUDUT LANCIP!", rapatkan tangan tajam (< 90°).',
        'Jika guru berkata "SUDUT TUMPUL!", buka lebar tangan (> 90°)!',
        'Latih ingatan motorik bentuk-bentuk sudut.'
      ],
      durationText: '5 Menit Senam Sudut'
    },
    preAssessment: [
      {
        id: 'b6-q1',
        question: 'Sudut yang besarnya lebih kecil dari 90° disebut sudut...',
        options: ['Lancip', 'Siku-siku', 'Tumpul', 'Lurus'],
        correctIdx: 0,
        conceptHint: 'Sudut lancip berukuran antara 0° sampai kurang dari 90°.'
      },
      {
        id: 'b6-q2',
        question: 'Sudut siku-siku memiliki besar derajat tepat...',
        options: ['45°', '90°', '120°', '180°'],
        correctIdx: 1,
        conceptHint: 'Sudut siku-siku tegak lurus sempurna berukuran 90°.'
      },
      {
        id: 'b6-q3',
        question: 'Alat yang digunakan untuk mengukur besar derajat suatu sudut adalah...',
        options: ['Meteran pita', 'Timbangan duduk', 'Busur derajat', 'Termometer'],
        correctIdx: 2,
        conceptHint: 'Busur derajat (protractor) adalah alat pengukur sudut.'
      }
    ],
    postAssessment: [
      {
        id: 'b6-post1',
        question: 'Kemiringan talang air diukur sebesar 25°. Termasuk sudut apakah itu?',
        options: ['Sudut Siku-Siku', 'Sudut Lancip', 'Sudut Tumpul', 'Sudut Refleks'],
        correctIdx: 1,
        conceptHint: '25° lebih kecil dari 90°, jadi merupakan sudut lancip (kemiringan ideal).'
      },
      {
        id: 'b6-post2',
        question: 'Apa yang terjadi jika talang air dipasang dengan kemiringan hanya 2° (mendatar)?',
        options: [
          'Air meluncur sangat deras',
          'Air menggenang, talang meluber, dan tandon tidak terisi',
          'Air terbang ke atas',
          'Pipa membeku'
        ],
        correctIdx: 1,
        conceptHint: 'Sudut terlalu datar membuat air lambat mengalir dan meluap.'
      }
    ],
    teamMissionGuide: {
      title: 'Pengukuran Busur Derajat Pipa Talang Nyata',
      materials: ['Busur derajat kertas/plastik', 'Tali benang dan bandul pemberat', 'Pipa simulasi'],
      missionPrompt: 'Ukur kemiringan pipa talang air sekolah. Pastikan sudut berada di zona lancip ideal (15° sampai 35°) agar air hujan mengalir deras ke tandon!',
      expectedDeliverables: [
        'Catatan derajat kemiringan pipa',
        'Klasifikasi jenis sudut (lancip/siku/tumpul)'
      ]
    }
  },

  // ==========================================
  // BAB 7 — DESAINER SEKOLAH HIJAU
  // ==========================================
  7: {
    chapter: 7,
    chapterTitle: 'Desainer Sekolah Hijau — Ciri Bangun Datar & Arsitektur',
    icebreakerTask: {
      title: 'Tebak Siluet Bangun Datar',
      instructions: [
        'Guru memperagakan bentuk dengan tangan di depan proyektor.',
        'Siswa menebak bersama: "Segitiga! Memiliki 3 sisi dan 3 titik sudut!"',
        'Diskusikan mengapa atap rumah berbentuk segitiga dan bukan lingkaran.'
      ],
      durationText: '5 Menit Siluet Bentuk'
    },
    preAssessment: [
      {
        id: 'b7-q1',
        question: 'Bangun datar yang memiliki 3 sisi dan 3 sudut adalah...',
        options: ['Persegi', 'Segitiga', 'Trapesium', 'Jajar genjang'],
        correctIdx: 1,
        conceptHint: 'Segitiga adalah poligon dengan 3 sisi.'
      },
      {
        id: 'b7-q2',
        question: 'Persegi panjang memiliki sisi yang berhadapan sama panjang dan 4 sudut berupa...',
        options: ['Sudut lancip', 'Sudut tumpul', 'Sudut siku-siku (90°)', 'Sudut sembarang'],
        correctIdx: 2,
        conceptHint: 'Keempat sudut pada persegi panjang adalah sudut siku-siku 90°.'
      },
      {
        id: 'b7-q3',
        question: 'Mengapa konstruksi jembatan dan atap selalu menggunakan bentuk segitiga?',
        options: [
          'Karena segitiga adalah bentuk yang paling kaku dan kokoh menahan beban',
          'Karena segitiga paling mudah dicat',
          'Karena segitiga tidak memiliki berat',
          'Agar terlihat lebih sempit'
        ],
        correctIdx: 0,
        conceptHint: 'Sifat geometris segitiga (triangulasi) terkunci dan tidak mudah meliuk.'
      }
    ],
    postAssessment: [
      {
        id: 'b7-post1',
        question: 'Fasilitas Rumah Kompos dirancang dari gabungan: Atap Segitiga + Dinding Persegi Panjang. Berapa total sisi luar atap segitiga?',
        options: ['2 sisi', '3 sisi', '4 sisi', '5 sisi'],
        correctIdx: 1,
        conceptHint: 'Segitiga memiliki tepat 3 sisi.'
      },
      {
        id: 'b7-post2',
        question: 'Siswa memilih dinding persegi panjang berlubang kisi untuk komposter karena...',
        options: [
          'Memaksimalkan volume wadah dan memberi sirkulasi udara bagi mikroba',
          'Biar sampah terlihat kotor',
          'Agar air hujan masuk ke dalam pupuk',
          'Biar bau busuk menyebar'
        ],
        correctIdx: 0,
        conceptHint: 'Persegi panjang efisien ruang dan kisi ventilasi menjaga bakteri pengurai tetap hidup.'
      }
    ],
    teamMissionGuide: {
      title: 'Perakitan Maket Miniatur Fasilitas Hijau Tim',
      materials: ['Karton aneka bangun datar', 'Lem kertas', 'Penggaris'],
      missionPrompt: 'Gabungkan potongan bangun datar menjadi maket miniatur Rumah Kompos atau Gazebo Baca. Tuliskan alasan matematis pemilihan bentuk di lembar proyek!',
      expectedDeliverables: [
        'Maket gabungan segitiga dan persegi panjang',
        'Lembar alasan struktural pemilihan bentuk'
      ]
    }
  },

  // ==========================================
  // BAB 8 — DETEKTIF SAMPAH
  // ==========================================
  8: {
    chapter: 8,
    chapterTitle: 'Detektif Sampah — Statistika, Turus, & Diagram Batang',
    icebreakerTask: {
      title: 'Tepuk Turus Bundel Lima (卌)',
      instructions: [
        'Siswa bertepuk 4 kali tegak: | | | |',
        'Pada hitungan kelima, siswa membuat garis miring menyilang dengan tangan sambil berseru: "IKAT LIMA!"',
        'Latih kecepatan membundel 15, 20, dan 25 hitungan.'
      ],
      durationText: '5 Menit Refleks Turus'
    },
    preAssessment: [
      {
        id: 'b8-q1',
        question: 'Satu ikatan garis turus penuh (卌) bernilai...',
        options: ['3', '4', '5', '10'],
        correctIdx: 2,
        conceptHint: '4 garis tegak + 1 garis coret silang = 5.'
      },
      {
        id: 'b8-q2',
        question: 'Dalam statistika, nilai data yang paling sering muncul disebut...',
        options: ['Median', 'Mean (Rata-rata)', 'Modus', 'Rentang'],
        correctIdx: 2,
        conceptHint: 'Modus adalah kategori dengan frekuensi tertinggi.'
      },
      {
        id: 'b8-q3',
        question: 'Jika ada 3 bundel turus (卌 卌 卌) dan 2 garis lepas (| |), total datanya adalah...',
        options: ['15', '17', '18', '20'],
        correctIdx: 1,
        conceptHint: '(3 × 5) + 2 = 15 + 2 = 17.'
      }
    ],
    postAssessment: [
      {
        id: 'b8-post1',
        question: 'Dari diagram audit sampah sekolah: Plastik = 45, Kertas = 20, Organik = 30. Manakah nilai MODUS?',
        options: ['Kertas (20)', 'Organik (30)', 'Plastik (45)', 'Semua sama'],
        correctIdx: 2,
        conceptHint: 'Plastik memiliki nilai tertinggi yaitu 45 item.'
      },
      {
        id: 'b8-post2',
        question: 'Kebijakan sekolah yang paling tepat berdasarkan fakta data Plastik = 45 adalah...',
        options: [
          'Membuat aturan wajib membawa tumbler & melarang sedotan plastik di kantin',
          'Menambah jumlah sampah plastik',
          'Mengabaikan diagram batang',
          'Membakar seluruh sampah plastik'
        ],
        correctIdx: 0,
        conceptHint: 'Matematika digunakan untuk membuat kebijakan nyata mengurangi sampah terbanyak.'
      }
    ],
    teamMissionGuide: {
      title: 'Audit Nyata Kantin & Pembuatan Lembar Turus Tim',
      materials: ['Papan jalan audit', 'Lembar tabel turus', 'Pensil warna diagram'],
      missionPrompt: 'Bagi peran tim (Pembaca, Pencatat, Pemikir, Operator, Presenter). Masukkan data sampel sampah dan buat diagram batang batangan untuk disajikan ke Kepala Sekolah!',
      expectedDeliverables: [
        'Lembar turus 4 kategori (Plastik, Kertas, Organik, B3)',
        'Diagram batang visual dengan warna pembeda',
        'Usulan kebijakan kantin bebas sedotan'
      ]
    }
  },

  // ==========================================
  // BAB 9 — SATU JUTA KEBAIKAN
  // ==========================================
  9: {
    chapter: 9,
    chapterTitle: 'Satu Juta Kebaikan — Bilangan Cacah s.d. 1.000.000 & Estimasi',
    icebreakerTask: {
      title: 'Tepuk Uang Kertas Jutaan',
      instructions: [
        'Siswa membayangkan memegang lembaran uang Rp100.000.',
        'Guru menyebutkan: "Hitung sampai SATU JUTA!", siswa menghitung serempak 10 lembar sambil bertepuk: "Seratus ribu, dua ratus ribu... SATU JUTA!"',
        'Latih kepekaan nilai bilangan besar.'
      ],
      durationText: '5 Menit Hitung Uang'
    },
    preAssessment: [
      {
        id: 'b9-q1',
        question: 'Angka Satu Juta jika ditulis dalam lambang bilangan adalah...',
        options: ['10.000', '100.000', '1.000.000', '10.000.000'],
        correctIdx: 2,
        conceptHint: 'Satu juta memiliki 6 angka nol di belakang angka 1 (1.000.000).'
      },
      {
        id: 'b9-q2',
        question: 'Hasil penjumlahan dari Rp625.000 + Rp350.000 adalah...',
        options: ['Rp925.000', 'Rp975.000', 'Rp1.000.000', 'Rp1.025.000'],
        correctIdx: 1,
        conceptHint: '625.000 + 350.000 = 975.000.'
      },
      {
        id: 'b9-q3',
        question: 'Sekolah memiliki anggaran Rp1.000.000 dan berbelanja Rp975.000. Berapa sisa saldo kas?',
        options: ['Rp15.000', 'Rp25.000', 'Rp35.000', 'Rp50.000'],
        correctIdx: 1,
        conceptHint: 'Rp1.000.000 - Rp975.000 = Rp25.000.'
      }
    ],
    postAssessment: [
      {
        id: 'b9-post1',
        question: 'Dengan sisa kas Rp25.000, berapa sachet benih bayam (@Rp5.000) yang bisa dibeli agar uang efisien?',
        options: ['3 sachet', '4 sachet', '5 sachet', '10 sachet'],
        correctIdx: 2,
        conceptHint: 'Rp25.000 ÷ Rp5.000 = 5 sachet benih bayam (sisa kas Rp0, efisien 100%).'
      },
      {
        id: 'b9-post2',
        question: 'Mengapa laporan pembelanjaan dana hijau harus dipasang transparan di mading sekolah?',
        options: [
          'Agar seluruh warga sekolah tahu uang dipakai untuk oksigen & gotong royong',
          'Agar pamer kekayaan',
          'Agar uang hilang',
          'Tidak ada tujuannya'
        ],
        correctIdx: 0,
        conceptHint: 'Transparansi anggaran membangun kejujuran dan kepercayaan sekolah Adiwiyata.'
      }
    ],
    teamMissionGuide: {
      title: 'Penyusunan Rencana Anggaran Belanja Hijau Rp1.000.000',
      materials: ['Uang mainan pecahan Rp100.000', 'Daftar harga bibit & alat', 'Buku kas tim'],
      missionPrompt: 'Kelola uang Rp1.000.000 untuk membeli bibit pohon buah dan komposter. Hitung alokasi sisa dana Rp25.000 agar menghasilkan ketahanan pangan hijau tanpa defisit!',
      expectedDeliverables: [
        'Buku kas belanja tim Rp1.000.000',
        'Rincian belanja tepat saldo nol efisien'
      ]
    }
  }
};

import React, { useState } from 'react';
import { 
  Gamepad2, Sparkles, Play, RotateCcw, X, CheckCircle2, 
  ArrowLeft, Zap, Trophy, Timer, Scale, Target, Droplet
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { soundEffects } from '../../services/audioService';

// Simulators (Bab 1 s.d. 9)
import { SensusBuilder } from '../simulators/SensusBuilder';
import { CalendarSimulator } from '../simulators/CalendarSimulator';
import { FractionLab } from '../simulators/FractionLab';
import { GardenBuilder } from '../simulators/GardenBuilder';
import { GridBuilder } from '../simulators/GridBuilder';
import { DigitalProtractor } from '../simulators/DigitalProtractor';
import { ShapeBuilder } from '../simulators/ShapeBuilder';
import { WasteDetective } from '../simulators/WasteDetective';
import { BudgetBuilder } from '../simulators/BudgetBuilder';

// 13 Standalone Games (Non-Mission)
import { SpeedTrashSorter } from '../standalone-games/SpeedTrashSorter';
import { SpeedMathSprint } from '../standalone-games/SpeedMathSprint';
import { EcoBalanceScale } from '../standalone-games/EcoBalanceScale';
import { PlantPatternGame } from '../standalone-games/PlantPatternGame';
import { WaterMultiplesGame } from '../standalone-games/WaterMultiplesGame';
import { EcoSudokuGame } from '../standalone-games/EcoSudokuGame';
import { ClockAngleGame } from '../standalone-games/ClockAngleGame';
import { CanteenCashierGame } from '../standalone-games/CanteenCashierGame';
import { FractionTargetGame } from '../standalone-games/FractionTargetGame';
import { PavingAreaGame } from '../standalone-games/PavingAreaGame';
import { ClimateThermometerGame } from '../standalone-games/ClimateThermometerGame';
import { BeeCoordinateGame } from '../standalone-games/BeeCoordinateGame';
import { RainTankVolumeGame } from '../standalone-games/RainTankVolumeGame';

export type StandaloneType =
  | 'trash_reflex'
  | 'math_sprint'
  | 'eco_balance'
  | 'plant_pattern'
  | 'water_multiples'
  | 'eco_sudoku'
  | 'clock_angle'
  | 'canteen_cashier'
  | 'fraction_target'
  | 'paving_area'
  | 'climate_temp'
  | 'bee_coordinate'
  | 'rain_volume';

export interface ArcadeGame {
  id: number;
  chapter?: number;
  isStandalone?: boolean;
  standaloneType?: StandaloneType;
  title: string;
  subtitle: string;
  category: 'standalone' | 'bilangan' | 'pecahan' | 'geometri' | 'data';
  mathConcept: string;
  ecoTopic: string;
  icon: string;
  gradient: string;
  badgeColor: string;
  description: string;
}

export const ARCADE_GAMES: ArcadeGame[] = [
  // ================= 13 STANDALONE GAMES (NON-MISSION) =================
  {
    id: 101,
    isStandalone: true,
    standaloneType: 'trash_reflex',
    title: 'Pilah Sampah Kilat',
    subtitle: 'Refleks Cepat 45 Detik',
    category: 'standalone',
    mathConcept: 'Kecepatan Klasifikasi & Akurasi Data',
    ecoTopic: 'Pemilahan Sampah Organik, Anorganik & B3',
    icon: '⚡',
    gradient: 'linear-gradient(135deg, #10b981, #047857)',
    badgeColor: '#34d399',
    description: 'Game refleks seru 45 detik! Uji kecepatanmu menyortir aneka sampah ke tong yang tepat sebelum waktu habis.'
  },
  {
    id: 102,
    isStandalone: true,
    standaloneType: 'math_sprint',
    title: 'Sprint Hitung Cepat Bumi',
    subtitle: 'Flash Math Rush 60 Detik',
    category: 'standalone',
    mathConcept: 'Operasi Hitung Cepat Dinamis (+, -, ×, ÷)',
    ecoTopic: 'Penghijauan & Konservasi Sumber Daya',
    icon: '⏱️',
    gradient: 'linear-gradient(135deg, #0284c7, #0369a1)',
    badgeColor: '#38bdf8',
    description: 'Pacu otakmu menjawab soal hitung lingkungan secepat mungkin. Tumbuhkan pohon raksasamu dengan combo beruntun!'
  },
  {
    id: 103,
    isStandalone: true,
    standaloneType: 'eco_balance',
    title: 'Neraca Timbangan Alam',
    subtitle: 'Teka-Teki Kesetaraan Beban',
    category: 'standalone',
    mathConcept: 'Logika Kesetaraan Aljabar & Perbandingan Massa',
    ecoTopic: 'Neraca Ekologis & Daur Ulang Mandiri',
    icon: '⚖️',
    gradient: 'linear-gradient(135deg, #7c3aed, #5b21b6)',
    badgeColor: '#a78bfa',
    description: 'Seimbangkan neraca timbangan di layar dengan menempatkan kombinasi batu timbangan kg hingga seimbang horizontal.'
  },
  {
    id: 104,
    isStandalone: true,
    standaloneType: 'plant_pattern',
    title: 'Tebak Pola Tanam Bibit',
    subtitle: 'Detektif Pola & Barisan Bilangan',
    category: 'standalone',
    mathConcept: 'Pola Barisan Bilangan Loncat & Kelipatan',
    ecoTopic: 'Jarak Tanam Sayur & Bibit Penghijauan',
    icon: '🌱',
    gradient: 'linear-gradient(135deg, #059669, #10b981)',
    badgeColor: '#34d399',
    description: 'Temukan aturan pola pertumbuhan bibit dan tebak angka pot misterius yang hilang.'
  },
  {
    id: 105,
    isStandalone: true,
    standaloneType: 'water_multiples',
    title: 'Tangkap Kelipatan Tetes Air',
    subtitle: 'Isi Tandon Air Hujan',
    category: 'standalone',
    mathConcept: 'Faktor & Kelipatan Bilangan Asli',
    ecoTopic: 'Konservasi Air & Pemanenan Air Hujan',
    icon: '💧',
    gradient: 'linear-gradient(135deg, #0284c7, #38bdf8)',
    badgeColor: '#38bdf8',
    description: 'Sentuh hanya tetesan air yang merupakan kelipatan target untuk mengisi tandon sekolah hingga 100% penuh!'
  },
  {
    id: 106,
    isStandalone: true,
    standaloneType: 'eco_sudoku',
    title: 'Sudoku Hijau Mini 4×4',
    subtitle: 'Teka-Teki Logika Spasial',
    category: 'standalone',
    mathConcept: 'Penalaran Logika & Kombinatorika',
    ecoTopic: 'Keseimbangan 4 Unsur Alam Sekolah',
    icon: '🧩',
    gradient: 'linear-gradient(135deg, #10b981, #059669)',
    badgeColor: '#6ee7b7',
    description: 'Lengkapi kotak kisi 4×4 dengan 4 simbol alam (Pohon, Air, Matahari, Daun) tanpa ada yang kembar.'
  },
  {
    id: 107,
    isStandalone: true,
    standaloneType: 'clock_angle',
    title: 'Sudut Jam Hemat Energi',
    subtitle: 'Pengukuran Derajat Sudut Jam',
    category: 'standalone',
    mathConcept: 'Sudut Lancip, Siku-Siku, Tumpul & Derajat (°)',
    ecoTopic: 'Manajemen Energi & Disiplin Waktu Sekolah',
    icon: '📐',
    gradient: 'linear-gradient(135deg, #2563eb, #3b82f6)',
    badgeColor: '#93c5fd',
    description: 'Perhatikan posisi dua jarum jam dan hitung besar derajat sudut terkecil yang terbentuk.'
  },
  {
    id: 108,
    isStandalone: true,
    standaloneType: 'canteen_cashier',
    title: 'Kasir Cilik Kantin Sehat',
    subtitle: 'Hitung Kembalian Uang Rupiah',
    category: 'standalone',
    mathConcept: 'Operasi Penjumlahan, Pengurangan & Uang Rupiah',
    ecoTopic: 'Kantin Ramah Lingkungan Tanpa Plastik',
    icon: '🛒',
    gradient: 'linear-gradient(135deg, #d97706, #f59e0b)',
    badgeColor: '#fde047',
    description: 'Hitung total belanjaan menu sehat bergizi dan berikan uang kembalian pembeli dengan teliti dan tepat.'
  },
  {
    id: 109,
    isStandalone: true,
    standaloneType: 'fraction_target',
    title: 'Sasaran Pecahan Senilai',
    subtitle: 'Letuskan Balon Pecahan',
    category: 'standalone',
    mathConcept: 'Konsep Pecahan Senilai & Penyederhanaan',
    ecoTopic: 'Takaran Bahan Ramah Lingkungan',
    icon: '🎯',
    gradient: 'linear-gradient(135deg, #ea580c, #f97316)',
    badgeColor: '#fdba74',
    description: 'Bidik dan letuskan hanya gelembung pecahan yang senilai dengan target pecahan di papan sasaran.'
  },
  {
    id: 110,
    isStandalone: true,
    standaloneType: 'paving_area',
    title: 'Master Desain Luas Resapan',
    subtitle: 'Buka Kisi Rumput Resapan',
    category: 'standalone',
    mathConcept: 'Luas Daerah Bangun Datar & Petak Satuan (m²)',
    ecoTopic: 'Pencegahan Genangan Air & Penghijauan Lahan',
    icon: '🟩',
    gradient: 'linear-gradient(135deg, #059669, #0284c7)',
    badgeColor: '#86efac',
    description: 'Bongkar paving semen kedap air dan gantikan dengan kisi rumput hijau sesuai luas target m² yang ditentukan.'
  },
  {
    id: 111,
    isStandalone: true,
    standaloneType: 'climate_temp',
    title: 'Termometer Cuaca & Suhu',
    subtitle: 'Analisis Kenaikan Suhu Udara',
    category: 'standalone',
    mathConcept: 'Skala Suhu Celsius (°C) & Perhitungan Selisih',
    ecoTopic: 'Pengurangan Efek Panas Perkotaan oleh Pohon',
    icon: '🌡️',
    gradient: 'linear-gradient(135deg, #dc2626, #b91c1c)',
    badgeColor: '#fca5a5',
    description: 'Bandingkan suhu pagi dan siang hari di berbagai sudut sekolah dan hitung berapa derajat kenaikan suhunya.'
  },
  {
    id: 112,
    isStandalone: true,
    standaloneType: 'bee_coordinate',
    title: 'Jalur Lebah Penyerbuk',
    subtitle: 'Navigasi Petak Koordinat (X, Y)',
    category: 'standalone',
    mathConcept: 'Sistem Koordinat Dua Dimensi Baris & Kolom',
    ecoTopic: 'Pelestarian Serangga Penyerbuk Alami',
    icon: '🐝',
    gradient: 'linear-gradient(135deg, #ca8a04, #eab308)',
    badgeColor: '#fde047',
    description: 'Bantu lebah terbang ke koordinat baris (A–D) dan kolom (1–4) yang tepat untuk menyerbuki aneka bunga mekar.'
  },
  {
    id: 113,
    isStandalone: true,
    standaloneType: 'rain_volume',
    title: 'Volume Kubus Satuan Tandon',
    subtitle: 'Kapasitas Ruang Balok & Kubus',
    category: 'standalone',
    mathConcept: 'Volume Bangun Ruang (Panjang × Lebar × Tinggi)',
    ecoTopic: 'Kapasitas Bak Penampungan Air Hujan',
    icon: '📦',
    gradient: 'linear-gradient(135deg, #0284c7, #0369a1)',
    badgeColor: '#7dd3fc',
    description: 'Hitung kapasitas total volume kubus satuan m³ dari bak dan tandon penampung air hujan sekolah.'
  },

  // ================= 9 CHAPTER SIMULATORS =================
  {
    id: 1,
    chapter: 1,
    title: 'Sensus Hijau Builder',
    subtitle: 'Tantangan Nilai Tempat Ribuan',
    category: 'bilangan',
    mathConcept: 'Bilangan Cacah s.d. 10.000 & Nilai Tempat',
    ecoTopic: 'Sensus Pohon & Ruang Terbuka Hijau',
    icon: '🌳',
    gradient: 'linear-gradient(135deg, #059669, #10b981)',
    badgeColor: '#34d399',
    description: 'Bongkar dan susun blok puluhan ribu, ribuan, ratusan, hingga satuan pohon untuk menghitung aset hijau sekolah.'
  },
  {
    id: 2,
    chapter: 2,
    title: 'Kalender Kompos Organik',
    subtitle: 'Eksplorasi Kelipatan & Siklus Panen',
    category: 'bilangan',
    mathConcept: 'Faktor & Kelipatan Bilangan (KPK)',
    ecoTopic: 'Pengolahan Sampah Daun & Kompos',
    icon: '📅',
    gradient: 'linear-gradient(135deg, #d97706, #f59e0b)',
    badgeColor: '#fbbf24',
    description: 'Tentukan tanggal pembalikan dan panen pupuk kompos menggunakan pola kelipatan hari dan kalender interaktif.'
  },
  {
    id: 3,
    chapter: 3,
    title: 'Laboratorium Eco-Enzyme',
    subtitle: 'Eksperimen Pecahan & Rasio 1:3:10',
    category: 'pecahan',
    mathConcept: 'Pecahan Biasa & Pecahan Senilai',
    ecoTopic: 'Cairan Pembersih Alami Kulit Buah',
    icon: '🍊',
    gradient: 'linear-gradient(135deg, #ea580c, #f97316)',
    badgeColor: '#fdba74',
    description: 'Takar takaran molase, sisa kulit buah, dan air bersih ke tabung kimia interaktif sesuai pecahan takaran yang benar.'
  },
  {
    id: 4,
    chapter: 4,
    title: 'Pagar Bambu Kebun Sayur',
    subtitle: 'Simulator Keliling Bangun Datar',
    category: 'geometri',
    mathConcept: 'Keliling Persegi & Persegi Panjang (Meter)',
    ecoTopic: 'Pertanian Vertikal & Kebun Gizi',
    icon: '🎋',
    gradient: 'linear-gradient(135deg, #16a34a, #22c55e)',
    badgeColor: '#86efac',
    description: 'Tarik bilah pagar bambu mengelilingi bedengan kebun sayur sekolah dan hitung kebutuhan bilah bambu dengan tepat.'
  },
  {
    id: 5,
    chapter: 5,
    title: 'Penyelamat Kisi Resapan Air',
    subtitle: 'Detektor Luas Daerah & Paving Resapan',
    category: 'geometri',
    mathConcept: 'Luas Bangun Datar & Petak Satuan Persegi',
    ecoTopic: 'Konservasi Air & Pencegahan Banjir Sekolah',
    icon: '🟩',
    gradient: 'linear-gradient(135deg, #0284c7, #0ea5e9)',
    badgeColor: '#7dd3fc',
    description: 'Bongkar paving semen kedap air dan gantikan dengan kisi biopori rumput untuk memaksimalkan luas resapan air hujan.'
  },
  {
    id: 6,
    chapter: 6,
    title: 'Pengatur Sudut Pipa Hujan',
    subtitle: 'Busur Derajat Digital & Gravitasi Air',
    category: 'geometri',
    mathConcept: 'Sudut Siku-Siku, Lancip, Tumpul & Derajat (°)',
    ecoTopic: 'Sistem Pemanenan Air Hujan (Rainwater Harvesting)',
    icon: '📐',
    gradient: 'linear-gradient(135deg, #2563eb, #3b82f6)',
    badgeColor: '#93c5fd',
    description: 'Putar busur derajat 180° untuk mencari sudut kemiringan talang pipa paling presisi agar air mengalir deras ke tandon.'
  },
  {
    id: 7,
    chapter: 7,
    title: 'Tangram Arsitek Hijau',
    subtitle: 'Penyusun Bangun Geometri Ramah Lingkungan',
    category: 'geometri',
    mathConcept: 'Ciri-Ciri Segitiga, Segiempat & Segibanyak',
    ecoTopic: 'Desain Gazebo Literasi & Atap Panel Surya',
    icon: '🔷',
    gradient: 'linear-gradient(135deg, #7c3aed, #8b5cf6)',
    badgeColor: '#c4b5fd',
    description: 'Rangkai potongan bangun datar menjadi struktur ramah lingkungan seperti gazebo kayu dan kanopi sel surya.'
  },
  {
    id: 8,
    chapter: 8,
    title: 'Detektif Sampah & Diagram',
    subtitle: 'Pilah Sampah AI, Turus & Diagram Batang',
    category: 'data',
    mathConcept: 'Penyajian Data, Turus & Diagram Batang',
    ecoTopic: 'Audit Sampah Plastik & Kebijakan Kantin Sehat',
    icon: '♻️',
    gradient: 'linear-gradient(135deg, #059669, #0284c7)',
    badgeColor: '#6ee7b7',
    description: 'Pilah sampah kantin ke 3 tempat sampah terpisah, catat dengan sistem turus, lalu gambar diagram batang resminya.'
  },
  {
    id: 9,
    chapter: 9,
    title: 'Pabrik 1 Juta Kebaikan Bumi',
    subtitle: 'Kalkulator Anggaran & Donasi Jutaan',
    category: 'bilangan',
    mathConcept: 'Bilangan Cacah s.d. 1.000.000 & Operasi Hitung',
    ecoTopic: 'Gerakan Tanam 1 Juta Bibit Mangrove',
    icon: '🌍',
    gradient: 'linear-gradient(135deg, #b45309, #d97706)',
    badgeColor: '#fde047',
    description: 'Alokasikan dana program penghijauan hingga Rp1.000.000 dan hitung bibit mangrove yang berhasil diselamatkan.'
  }
];

interface ArcadeScreenProps {
  onBackToHome?: () => void;
}

export const ArcadeScreen: React.FC<ArcadeScreenProps> = ({ onBackToHome }) => {
  const [activeCategory, setActiveCategory] = useState<'all' | 'standalone' | 'bilangan' | 'pecahan' | 'geometri' | 'data'>('all');
  const [activeGameId, setActiveGameId] = useState<number | null>(null);
  const [gameVictory, setGameVictory] = useState<boolean>(false);
  const [resetKey, setResetKey] = useState<number>(0);

  const filteredGames = activeCategory === 'all' 
    ? ARCADE_GAMES 
    : ARCADE_GAMES.filter(g => g.category === activeCategory);

  const selectedGame = ARCADE_GAMES.find(g => g.id === activeGameId);

  const handleLaunchGame = (gameId: number) => {
    soundEffects.playTap();
    setActiveGameId(gameId);
    setGameVictory(false);
    setResetKey(prev => prev + 1);
  };

  const handleGameValidated = (isValid: boolean) => {
    if (isValid && !gameVictory) {
      setGameVictory(true);
      soundEffects.playSuccess();
      confetti({
        particleCount: 70,
        spread: 60,
        origin: { y: 0.6 }
      });
    }
  };

  const handleResetGame = () => {
    soundEffects.playTap();
    setGameVictory(false);
    setResetKey(prev => prev + 1);
  };

  return (
    <div style={{
      maxWidth: '1000px',
      margin: '0 auto',
      padding: '24px 16px 80px',
      display: 'flex',
      flexDirection: 'column',
      gap: '24px'
    }}>
      {/* ========================================================
          HERO BANNER
      ======================================================== */}
      <div className="glass-panel-elevated" style={{
        padding: '30px 24px',
        position: 'relative',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        gap: '12px'
      }}>
        <div style={{
          position: 'absolute',
          top: '-60px',
          right: '-40px',
          width: '200px',
          height: '200px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(56, 189, 248, 0.25), transparent 70%)',
          pointerEvents: 'none'
        }} />

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
          <span className="badge badge-sky">
            <Gamepad2 size={13} style={{ marginRight: '4px' }} /> ARENA GAME NUMERASI
          </span>
          <span className="badge badge-emerald">22 GAME BEBAS MAIN</span>
          <span className="badge badge-gold">13 GAME NON-MISI</span>
        </div>

        <div>
          <h1 style={{ fontSize: '2.1rem', color: '#fff', margin: '4px 0', lineHeight: 1.2 }}>
            Arcade <span style={{ color: 'var(--emerald-400)' }}>Game Numerasi Lingkungan</span>
          </h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', maxWidth: '650px', lineHeight: 1.5, margin: 0 }}>
            Kumpulan <strong>22 game matematika interaktif</strong> yang dapat dimainkan bebas kapan saja! 
            Tersedia <strong>13 Game Bebas Spesial</strong> (Pilah Sampah, Sprint Hitung, Sudoku Hijau, Neraca, dll.) serta <strong>9 Simulator Bab Misi</strong>.
          </p>
        </div>

        {/* Filter Category Pills */}
        <div style={{
          display: 'flex',
          gap: '8px',
          overflowX: 'auto',
          paddingBottom: '4px',
          marginTop: '8px'
        }}>
          {[
            { key: 'all' as const, label: 'Semua Game (22)' },
            { key: 'standalone' as const, label: '⚡ Game Bebas Spesial (13)' },
            { key: 'bilangan' as const, label: '🔢 Bilangan & Hitung' },
            { key: 'pecahan' as const, label: '🍊 Pecahan & Rasio' },
            { key: 'geometri' as const, label: '📐 Geometri & Pengukuran' },
            { key: 'data' as const, label: '📊 Analisis Data' }
          ].map(cat => {
            const isActive = activeCategory === cat.key;
            return (
              <button
                key={cat.key}
                onClick={() => {
                  soundEffects.playTap();
                  setActiveCategory(cat.key);
                }}
                style={{
                  background: isActive ? 'var(--emerald-500)' : 'rgba(255,255,255,0.06)',
                  color: isActive ? '#fff' : 'var(--text-muted)',
                  border: isActive ? '1px solid var(--emerald-400)' : '1px solid var(--border-subtle)',
                  borderRadius: '16px',
                  padding: '7px 14px',
                  fontSize: '0.8rem',
                  fontWeight: isActive ? 700 : 500,
                  cursor: 'pointer',
                  whiteSpace: 'nowrap',
                  transition: 'all 0.2s ease'
                }}
              >
                {cat.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* ========================================================
          GRID OF 22 ARCADE GAME CARDS
      ======================================================== */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
        gap: '16px'
      }}>
        {filteredGames.map(game => (
          <div
            key={game.id}
            className="glass-panel"
            style={{
              padding: '20px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: '14px',
              borderRadius: '20px',
              border: game.isStandalone ? '1.5px solid rgba(253, 224, 71, 0.4)' : '1px solid var(--border-subtle)',
              position: 'relative',
              overflow: 'hidden',
              transition: 'transform 0.2s ease, border-color 0.2s ease'
            }}
          >
            {/* Top Chapter Tag & Icon */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div style={{
                  width: '48px',
                  height: '48px',
                  borderRadius: '14px',
                  background: game.gradient,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '1.6rem',
                  boxShadow: '0 6px 14px rgba(0,0,0,0.3)'
                }}>
                  {game.icon}
                </div>
                <div>
                  {game.isStandalone ? (
                    <span style={{ fontSize: '0.72rem', color: '#fde047', fontWeight: 800, textTransform: 'uppercase', display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <Zap size={11} /> GAME BEBAS SPESIAL
                    </span>
                  ) : (
                    <span style={{ fontSize: '0.75rem', color: game.badgeColor, fontWeight: 700, textTransform: 'uppercase' }}>
                      BAB {game.chapter}
                    </span>
                  )}
                  <h3 style={{ fontSize: '1.1rem', color: '#fff', margin: 0 }}>
                    {game.title}
                  </h3>
                </div>
              </div>
            </div>

            {/* Description & Concept */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <div style={{
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(255,255,255,0.06)',
                borderRadius: '8px',
                padding: '6px 10px',
                fontSize: '0.78rem',
                color: game.isStandalone ? '#fde047' : 'var(--emerald-300)',
                fontWeight: 600
              }}>
                📐 {game.mathConcept}
              </div>

              <p style={{
                fontSize: '0.82rem',
                color: 'var(--text-muted)',
                lineHeight: 1.45,
                margin: 0
              }}>
                {game.description}
              </p>
            </div>

            {/* Launch Button */}
            <button
              onClick={() => handleLaunchGame(game.id)}
              className="btn-primary"
              style={{
                width: '100%',
                padding: '10px',
                fontSize: '0.9rem',
                justifyContent: 'center',
                gap: '8px',
                background: game.isStandalone ? 'linear-gradient(135deg, #0284c7, #10b981)' : undefined
              }}
            >
              <Play size={16} fill="#fff" /> Mainkan Game Ini
            </button>
          </div>
        ))}
      </div>

      {/* ========================================================
          MODAL: FULLSCREEN GAME RUNNER (SANDBOX MODE)
      ======================================================== */}
      {selectedGame && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(3, 14, 10, 0.94)',
          backdropFilter: 'blur(12px)',
          display: 'flex',
          flexDirection: 'column',
          zIndex: 100,
          overflowY: 'auto'
        }}>
          {/* Modal Header */}
          <div style={{
            padding: '14px 24px',
            background: 'rgba(4, 22, 16, 0.95)',
            borderBottom: '1px solid var(--border-active)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            position: 'sticky',
            top: 0,
            zIndex: 10
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <button
                onClick={() => setActiveGameId(null)}
                className="btn-secondary"
                style={{ padding: '8px 14px', fontSize: '0.85rem', gap: '6px' }}
              >
                <ArrowLeft size={16} /> Kembali ke Arena
              </button>

              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ fontSize: '1.5rem' }}>{selectedGame.icon}</span>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <span className="badge badge-emerald" style={{ fontSize: '0.7rem' }}>
                      {selectedGame.isStandalone ? 'GAME NON-MISI' : `BAB ${selectedGame.chapter}`}
                    </span>
                    <span style={{ fontSize: '0.78rem', color: 'var(--emerald-300)' }}>
                      {selectedGame.mathConcept}
                    </span>
                  </div>
                  <h2 style={{ fontSize: '1.15rem', color: '#fff', margin: 0 }}>
                    {selectedGame.title}
                  </h2>
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              {!selectedGame.isStandalone && (
                <button
                  onClick={handleResetGame}
                  className="btn-secondary"
                  style={{ padding: '8px 14px', fontSize: '0.85rem', gap: '6px' }}
                  title="Mulai Ulang Simulator"
                >
                  <RotateCcw size={15} /> Reset
                </button>
              )}

              <button
                onClick={() => setActiveGameId(null)}
                style={{
                  background: 'rgba(255,255,255,0.06)',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: '50%',
                  width: '38px',
                  height: '38px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#fff',
                  cursor: 'pointer'
                }}
              >
                <X size={18} />
              </button>
            </div>
          </div>

          {/* Modal Main Stage */}
          <div style={{
            flex: 1,
            padding: '24px 16px 40px',
            maxWidth: '1000px',
            width: '100%',
            margin: '0 auto',
            display: 'flex',
            flexDirection: 'column',
            gap: '16px'
          }}>
            {/* Victory Banner for Chapter Simulators if solved */}
            {!selectedGame.isStandalone && gameVictory && (
              <div style={{
                background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.25), rgba(5, 150, 105, 0.35))',
                border: '2px solid #34d399',
                borderRadius: '16px',
                padding: '16px 20px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                animation: 'pulse 2s infinite'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <CheckCircle2 size={28} color="#34d399" />
                  <div>
                    <h4 style={{ fontSize: '1.1rem', color: '#fff', margin: 0 }}>
                      🎉 Luar Biasa! Kamu Berhasil Menyelesaikan Tantangan Ini!
                    </h4>
                    <p style={{ fontSize: '0.85rem', color: '#a7f3d0', margin: '2px 0 0' }}>
                      Konsep matematika lingkungan telah berhasil kamu terapkan dengan benar.
                    </p>
                  </div>
                </div>

                <button
                  onClick={handleResetGame}
                  className="btn-primary"
                  style={{ padding: '8px 16px', fontSize: '0.85rem' }}
                >
                  <RotateCcw size={15} /> Main Lagi
                </button>
              </div>
            )}

            {/* Dynamic Game Component */}
            <div key={resetKey} style={{ width: '100%' }}>
              {/* 13 Standalone Games */}
              {selectedGame.isStandalone && selectedGame.standaloneType === 'trash_reflex' && (
                <SpeedTrashSorter />
              )}
              {selectedGame.isStandalone && selectedGame.standaloneType === 'math_sprint' && (
                <SpeedMathSprint />
              )}
              {selectedGame.isStandalone && selectedGame.standaloneType === 'eco_balance' && (
                <EcoBalanceScale />
              )}
              {selectedGame.isStandalone && selectedGame.standaloneType === 'plant_pattern' && (
                <PlantPatternGame />
              )}
              {selectedGame.isStandalone && selectedGame.standaloneType === 'water_multiples' && (
                <WaterMultiplesGame />
              )}
              {selectedGame.isStandalone && selectedGame.standaloneType === 'eco_sudoku' && (
                <EcoSudokuGame />
              )}
              {selectedGame.isStandalone && selectedGame.standaloneType === 'clock_angle' && (
                <ClockAngleGame />
              )}
              {selectedGame.isStandalone && selectedGame.standaloneType === 'canteen_cashier' && (
                <CanteenCashierGame />
              )}
              {selectedGame.isStandalone && selectedGame.standaloneType === 'fraction_target' && (
                <FractionTargetGame />
              )}
              {selectedGame.isStandalone && selectedGame.standaloneType === 'paving_area' && (
                <PavingAreaGame />
              )}
              {selectedGame.isStandalone && selectedGame.standaloneType === 'climate_temp' && (
                <ClimateThermometerGame />
              )}
              {selectedGame.isStandalone && selectedGame.standaloneType === 'bee_coordinate' && (
                <BeeCoordinateGame />
              )}
              {selectedGame.isStandalone && selectedGame.standaloneType === 'rain_volume' && (
                <RainTankVolumeGame />
              )}

              {/* 9 Chapter Simulators */}
              {!selectedGame.isStandalone && selectedGame.chapter === 1 && (
                <SensusBuilder onValidated={handleGameValidated} />
              )}
              {!selectedGame.isStandalone && selectedGame.chapter === 2 && (
                <CalendarSimulator onValidated={handleGameValidated} />
              )}
              {!selectedGame.isStandalone && selectedGame.chapter === 3 && (
                <FractionLab onValidated={handleGameValidated} />
              )}
              {!selectedGame.isStandalone && selectedGame.chapter === 4 && (
                <GardenBuilder onValidated={handleGameValidated} />
              )}
              {!selectedGame.isStandalone && selectedGame.chapter === 5 && (
                <GridBuilder onValidated={handleGameValidated} />
              )}
              {!selectedGame.isStandalone && selectedGame.chapter === 6 && (
                <DigitalProtractor onValidated={handleGameValidated} />
              )}
              {!selectedGame.isStandalone && selectedGame.chapter === 7 && (
                <ShapeBuilder onValidated={handleGameValidated} />
              )}
              {!selectedGame.isStandalone && selectedGame.chapter === 8 && (
                <WasteDetective onValidated={handleGameValidated} />
              )}
              {!selectedGame.isStandalone && selectedGame.chapter === 9 && (
                <BudgetBuilder onValidated={handleGameValidated} />
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

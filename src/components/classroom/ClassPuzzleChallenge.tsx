import React, { useState } from 'react';
import { Lock, Unlock, CheckCircle2, Sparkles, X, ShieldCheck } from 'lucide-react';
import confetti from 'canvas-confetti';
import { soundEffects } from '../../services/audioService';

interface ClassPuzzleChallengeProps {
  chapterId: number;
  onClose: () => void;
}

interface PuzzleItem {
  id: number;
  team: string;
  prompt: string;
  answer: string;
  acceptedAnswers?: string[];
  icon: string;
}

const CHAPTER_PUZZLES: Record<number, PuzzleItem[]> = {
  1: [
    { id: 0, team: 'Regu Trembesi', prompt: 'Kepingan 1: Berapa digit ratusan pada angka 45.820?', answer: '8', icon: '🌳' },
    { id: 1, team: 'Regu Mahoni', prompt: 'Kepingan 2: Nilai dari 20.000 + 4.000 + 500 + 30 + 2 = ...', answer: '24532', acceptedAnswers: ['24532', '24.532'], icon: '🌲' },
    { id: 2, team: 'Regu Beringin', prompt: 'Kepingan 3: Pada 73.400, angka 7 ada di nilai tempat mana? (Puluh Ribuan/Ribuan/Ratusan)', answer: 'puluh ribuan', icon: '🌿' },
    { id: 3, team: 'Regu Cemara', prompt: 'Kepingan 4: Selisih antara 50.000 dan 49.950 adalah...', answer: '50', icon: '🌱' }
  ],
  2: [
    { id: 0, team: 'Regu Trembesi', prompt: 'Kepingan 1: KPK terkecil dari 3 dan 5 adalah...', answer: '15', icon: '🌳' },
    { id: 1, team: 'Regu Mahoni', prompt: 'Kepingan 2: FPB terbesar dari 12 dan 18 adalah...', answer: '6', icon: '🌲' },
    { id: 2, team: 'Regu Beringin', prompt: 'Kepingan 3: Siram A tiap 4 hari, B tiap 6 hari. Hari ke berapa siram bersamaan?', answer: '12', icon: '🌿' },
    { id: 3, team: 'Regu Cemara', prompt: 'Kepingan 4: Faktor persekutuan terbesar dari 8 dan 12 adalah...', answer: '4', icon: '🌱' }
  ],
  3: [
    { id: 0, team: 'Regu Trembesi', prompt: 'Kepingan 1: Pada rumus eco-enzyme 1:3:10, berapa bagian air?', answer: '10', icon: '🌳' },
    { id: 1, team: 'Regu Mahoni', prompt: 'Kepingan 2: Pecahan senilai dari 1/2 dengan penyebut 6 adalah .../6', answer: '3', icon: '🌲' },
    { id: 2, team: 'Regu Beringin', prompt: 'Kepingan 3: Jika molase 2 kg, berapa kg kulit buah yang dibutuhkan (rasio 1:3)?', answer: '6', icon: '🌿' },
    { id: 3, team: 'Regu Cemara', prompt: 'Kepingan 4: Total semua bagian rasio eco-enzyme 1+3+10 adalah...', answer: '14', icon: '🌱' }
  ],
  4: [
    { id: 0, team: 'Regu Trembesi', prompt: 'Kepingan 1: Keliling kebun persegi panjang 8m × 5m adalah... meter', answer: '26', icon: '🌳' },
    { id: 1, team: 'Regu Mahoni', prompt: 'Kepingan 2: Luas petak persegi dengan panjang sisi 6 meter adalah... m²', answer: '36', icon: '🌲' },
    { id: 2, team: 'Regu Beringin', prompt: 'Kepingan 3: Panjang 10m dan lebar 4m, berapa kelilingnya?', answer: '28', icon: '🌿' },
    { id: 3, team: 'Regu Cemara', prompt: 'Kepingan 4: Jika 1 meter pagar butuh 4 bambu, keliling 26m butuh ... bilah bambu', answer: '104', icon: '🌱' }
  ],
  5: [
    { id: 0, team: 'Regu Trembesi', prompt: 'Kepingan 1: Sudut siku-siku memiliki besar ... derajat', answer: '90', acceptedAnswers: ['90', '90°'], icon: '🌳' },
    { id: 1, team: 'Regu Mahoni', prompt: 'Kepingan 2: Sudut lurus besarnya adalah ... derajat', answer: '180', acceptedAnswers: ['180', '180°'], icon: '🌲' },
    { id: 2, team: 'Regu Beringin', prompt: 'Kepingan 3: Antara arah Utara (0°) dan Timur (90°) ada arah Timur Laut sebesar ...°', answer: '45', acceptedAnswers: ['45', '45°'], icon: '🌿' },
    { id: 3, team: 'Regu Cemara', prompt: 'Kepingan 4: Satu putaran sudut lingkaran penuh adalah ... derajat', answer: '360', acceptedAnswers: ['360', '360°'], icon: '🌱' }
  ],
  6: [
    { id: 0, team: 'Regu Trembesi', prompt: 'Kepingan 1: Jumlah semua sudut di dalam segitiga selalu ... derajat', answer: '180', acceptedAnswers: ['180', '180°'], icon: '🌳' },
    { id: 1, team: 'Regu Mahoni', prompt: 'Kepingan 2: Bangun datar segi empat memiliki ... buah titik sudut', answer: '4', icon: '🌲' },
    { id: 2, team: 'Regu Beringin', prompt: 'Kepingan 3: Jumlah semua sudut dalam bangun segi empat adalah ... derajat', answer: '360', acceptedAnswers: ['360', '360°'], icon: '🌿' },
    { id: 3, team: 'Regu Cemara', prompt: 'Kepingan 4: Dua garis lurus yang berjarak sama dan tak pernah berpotongan disebut garis...', answer: 'sejajar', icon: '🌱' }
  ],
  7: [
    { id: 0, team: 'Regu Trembesi', prompt: 'Kepingan 1: 5 kg kardus bekas dihargai @Rp 2.000, berapa total uangnya? (Rp)', answer: '10000', acceptedAnswers: ['10000', '10.000', 'rp 10.000'], icon: '🌳' },
    { id: 1, team: 'Regu Mahoni', prompt: 'Kepingan 2: Jual 4 botol @Rp 500 dan 1 kaleng Rp 1.000, total uang = Rp ...', answer: '3000', acceptedAnswers: ['3000', '3.000'], icon: '🌲' },
    { id: 2, team: 'Regu Beringin', prompt: 'Kepingan 3: Modal Rp 15.000, hasil penjualan Rp 25.000. Berapa keuntungannya? (Rp)', answer: '10000', acceptedAnswers: ['10000', '10.000'], icon: '🌿' },
    { id: 3, team: 'Regu Cemara', prompt: 'Kepingan 4: Hasil dari 12.500 + 7.500 adalah...', answer: '20000', acceptedAnswers: ['20000', '20.000'], icon: '🌱' }
  ],
  8: [
    { id: 0, team: 'Regu Trembesi', prompt: 'Kepingan 1: Simbol turus "卌 |||" menunjukkan frekuensi angka...', answer: '8', icon: '🌳' },
    { id: 1, team: 'Regu Mahoni', prompt: 'Kepingan 2: Plastik = 14, Kertas = 20, Logam = 6. Berapa total seluruh sampah?', answer: '40', icon: '🌲' },
    { id: 2, team: 'Regu Beringin', prompt: 'Kepingan 3: Selisih antara sampah Kertas (20) dan Plastik (14) adalah...', answer: '6', icon: '🌿' },
    { id: 3, team: 'Regu Cemara', prompt: 'Kepingan 4: Kategori sampah dengan jumlah terbanyak (modus) adalah...', answer: 'kertas', icon: '🌱' }
  ],
  9: [
    { id: 0, team: 'Regu Trembesi', prompt: 'Kepingan 1: Jika 1 AC dihemat 2 kWh per hari, 5 AC menghemat ... kWh sehari', answer: '10', icon: '🌳' },
    { id: 1, team: 'Regu Mahoni', prompt: 'Kepingan 2: Menghemat lampu 300 Watt selama 4 jam = ... Watt-jam (Wh)', answer: '1200', acceptedAnswers: ['1200', '1.200'], icon: '🌲' },
    { id: 2, team: 'Regu Beringin', prompt: 'Kepingan 3: Kejadian "Matahari terbit dari timur": Pasti, Mungkin, atau Mustahil?', answer: 'pasti', icon: '🌿' },
    { id: 3, team: 'Regu Cemara', prompt: 'Kepingan 4: Kejadian "Siswa menghasilkan 0 gram sampah hari ini": Pasti, Mungkin, atau Mustahil?', answer: 'mungkin', icon: '🌱' }
  ]
};

export const ClassPuzzleChallenge: React.FC<ClassPuzzleChallengeProps> = ({ chapterId, onClose }) => {
  const [unlockedPuzzles, setUnlockedPuzzles] = useState<Record<number, boolean>>({
    0: false,
    1: false,
    2: false,
    3: false
  });

  const puzzles = CHAPTER_PUZZLES[chapterId] || CHAPTER_PUZZLES[1];

  const [inputAnswers, setInputAnswers] = useState<Record<number, string>>({});

  const handleVerifyPuzzle = (puzzleId: number) => {
    const p = puzzles[puzzleId];
    if (!p) return;
    const raw = (inputAnswers[puzzleId] || '').trim().toLowerCase();
    const isCorrect = raw === p.answer.toLowerCase() || (p.acceptedAnswers && p.acceptedAnswers.some(ans => ans.toLowerCase() === raw));

    if (isCorrect) {
      soundEffects.playSuccess();
      setUnlockedPuzzles(prev => {
        const next = { ...prev, [puzzleId]: true };
        if (Object.values(next).filter(Boolean).length === 4) {
          confetti({ particleCount: 100, spread: 90, origin: { y: 0.5 } });
        }
        return next;
      });
    } else {
      soundEffects.playError();
    }
  };

  const isAllUnlocked = Object.values(unlockedPuzzles).every(Boolean);

  return (
    <div style={{
      position: 'fixed',
      top: 0, left: 0, right: 0, bottom: 0,
      background: 'rgba(0, 0, 0, 0.85)',
      backdropFilter: 'blur(10px)',
      zIndex: 100,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px'
    }}>
      <div className="glass-panel-elevated" style={{
        maxWidth: '680px',
        width: '100%',
        padding: '32px',
        display: 'flex',
        flexDirection: 'column',
        gap: '20px',
        position: 'relative'
      }}>
        <button
          onClick={onClose}
          style={{
            position: 'absolute',
            top: '16px', right: '16px',
            background: 'rgba(255,255,255,0.1)',
            border: 'none',
            borderRadius: '50%',
            width: '36px', height: '36px',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: '#fff', cursor: 'pointer'
          }}
        >
          <X size={20} />
        </button>

        <div style={{ textAlign: 'center' }}>
          <span className="badge badge-emerald">BAB {chapterId} • KOLABORASI 4 REGU ADIWIYATA</span>
          <h2 style={{ fontSize: '1.8rem', color: '#fff', marginTop: '6px' }}>
            {isAllUnlocked ? '🔓 GEMBOK BUMI TERBUKA!' : '🔒 Gembok Adiwiyata Sekolah'}
          </h2>
          <p style={{ fontSize: '0.95rem', color: 'var(--text-muted)' }}>
            Seluruh 4 regu harus menyumbangkan 1 kepingan numerasi untuk membuka gembok pelindung sekolah!
          </p>
        </div>

        {/* 4 Puzzle Slices */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '12px' }}>
          {puzzles.map(p => {
            const isDone = unlockedPuzzles[p.id];
            return (
              <div
                key={p.id}
                style={{
                  background: isDone ? 'rgba(16, 185, 129, 0.2)' : 'rgba(255,255,255,0.04)',
                  border: isDone ? '2px solid #34d399' : '1px solid var(--border-subtle)',
                  borderRadius: '16px',
                  padding: '16px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '8px'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '0.85rem', color: 'var(--emerald-300)', fontWeight: 700 }}>
                    {p.icon} {p.team}
                  </span>
                  {isDone ? <Unlock size={18} color="#34d399" /> : <Lock size={18} color="#64748b" />}
                </div>

                <p style={{ fontSize: '0.9rem', color: '#fff' }}>{p.prompt}</p>

                {!isDone ? (
                  <div style={{ display: 'flex', gap: '8px', marginTop: '4px' }}>
                    <input
                      type="text"
                      placeholder="Jawaban angka..."
                      value={inputAnswers[p.id] || ''}
                      onChange={(e) => setInputAnswers({ ...inputAnswers, [p.id]: e.target.value })}
                      style={{
                        flex: 1,
                        background: 'rgba(0,0,0,0.4)',
                        border: '1px solid var(--border-active)',
                        borderRadius: '8px',
                        color: '#fff',
                        padding: '8px',
                        fontFamily: 'inherit',
                        fontSize: '0.9rem'
                      }}
                    />
                    <button
                      onClick={() => handleVerifyPuzzle(p.id)}
                      className="btn-primary"
                      style={{ padding: '8px 12px', fontSize: '0.8rem' }}
                    >
                      Buka
                    </button>
                  </div>
                ) : (
                  <span style={{ fontSize: '0.8rem', color: '#34d399', fontWeight: 700 }}>
                    ✓ Kepingan Terpasang Sempurna!
                  </span>
                )}
              </div>
            );
          })}
        </div>

        {isAllUnlocked && (
          <div style={{
            background: 'rgba(245, 158, 11, 0.2)',
            border: '2px solid #fde047',
            padding: '16px',
            borderRadius: '16px',
            textAlign: 'center',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '8px'
          }}>
            <Sparkles size={32} color="#fde047" />
            <h3 style={{ fontSize: '1.3rem', color: '#fff' }}>Kemenangan Gotong Royong Kelas!</h3>
            <p style={{ fontSize: '0.9rem', color: '#d1fae5' }}>
              Keempat kepingan matematika telah bersatu. Kelas 5 berhasil menyelamatkan bumi sekolah bersama!
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

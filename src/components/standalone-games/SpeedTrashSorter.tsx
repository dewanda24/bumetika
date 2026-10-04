import React, { useState, useEffect, useRef } from 'react';
import { Play, RotateCcw, Trophy, Flame, CheckCircle, XCircle, Timer, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';
import { soundEffects } from '../../services/audioService';

interface TrashItem {
  id: string;
  name: string;
  category: 'organik' | 'anorganik' | 'b3';
  icon: string;
  tip: string;
}

const TRASH_ITEMS: TrashItem[] = [
  // Organik
  { id: 't1', name: 'Kulit Pisang', category: 'organik', icon: '🍌', tip: 'Bisa terurai jadi pupuk kompos kaya kalium.' },
  { id: 't2', name: 'Daun Kering Gugur', category: 'organik', icon: '🍂', tip: 'Bahan cokelat utama untuk kompos seimbang.' },
  { id: 't3', name: 'Sisa Apel Kantin', category: 'organik', icon: '🍎', tip: 'Sisa buah manis cepat membusuk secara alami.' },
  { id: 't4', name: 'Ranting Pohon Kecil', category: 'organik', icon: '🪵', tip: 'Bahan organik kayu yang bisa dicacah.' },
  { id: 't5', name: 'Kulit Jeruk Manis', category: 'organik', icon: '🍊', tip: 'Bagus untuk pembuatan cairan Eco-Enzyme!' },
  { id: 't6', name: 'Sisa Sayur Kol', category: 'organik', icon: '🥬', tip: 'Sisa dapur organik mudah dicerna mikroba.' },

  // Anorganik
  { id: 't7', name: 'Botol Plastik Air', category: 'anorganik', icon: '🧴', tip: 'Plastik PET bisa didaur ulang jadi serat kain.' },
  { id: 't8', name: 'Kaleng Minuman Soda', category: 'anorganik', icon: '🥫', tip: 'Aluminium bernilai tinggi untuk dilebur ulang.' },
  { id: 't9', name: 'Kotak Kardus Snack', category: 'anorganik', icon: '📦', tip: 'Kardus kering bisa diproses jadi bubur kertas.' },
  { id: 't10', name: 'Kantong Kresek Plastik', category: 'anorganik', icon: '🛍️', tip: 'Butuh ratusan tahun terurai, harus didaur ulang.' },
  { id: 't11', name: 'Sedotan Plastik', category: 'anorganik', icon: '🥤', tip: 'Sampah plastik sekali pakai berbahaya bagi laut.' },
  { id: 't12', name: 'Koran & Kertas Bekas', category: 'anorganik', icon: '🗞️', tip: 'Serat kertas bersih bisa didaur ulang berkali-kali.' },

  // B3 & Khusus
  { id: 't13', name: 'Baterai Bekas', category: 'b3', icon: '🔋', tip: 'Mengandung logam berat timbal dan merkuri beracun!' },
  { id: 't14', name: 'Bohlam Lampu Rusak', category: 'b3', icon: '💡', tip: 'Mengandung gas merkuri dan pecahan kaca tajam.' },
  { id: 't15', name: 'Botol Cairan Karbol', category: 'b3', icon: '🧪', tip: 'Bahan kimia korosif berbahaya bagi tanah dan air.' },
  { id: 't16', name: 'Kaleng Obat Nyamuk', category: 'b3', icon: '🪰', tip: 'Gas bertekanan aerosol dan racun pestisida.' },
  { id: 't17', name: 'Termometer Raksa Pecah', category: 'b3', icon: '🌡️', tip: 'Uap raksa sangat berbahaya bagi saraf manusia.' },
  { id: 't18', name: 'Pecahan Kaca Gelas', category: 'b3', icon: '🪞', tip: 'Limbah tajam yang harus dibungkus khusus agar aman.' }
];

export const SpeedTrashSorter: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [timeLeft, setTimeLeft] = useState<number>(45);
  const [score, setScore] = useState<number>(0);
  const [streak, setStreak] = useState<number>(0);
  const [maxStreak, setMaxStreak] = useState<number>(0);
  const [totalAttempts, setTotalAttempts] = useState<number>(0);
  const [correctCount, setCorrectCount] = useState<number>(0);
  const [currentItem, setCurrentItem] = useState<TrashItem>(TRASH_ITEMS[0]);
  const [feedback, setFeedback] = useState<{ isCorrect: boolean; message: string } | null>(null);

  const [highScore, setHighScore] = useState<number>(() => {
    return Number(localStorage.getItem('bumetika_trash_rush_highscore') || '0');
  });

  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Pick random next item different from current
  const pickNextItem = () => {
    const remaining = TRASH_ITEMS.filter(it => it.id !== currentItem.id);
    const randomIndex = Math.floor(Math.random() * remaining.length);
    setCurrentItem(remaining[randomIndex]);
  };

  const startGame = () => {
    soundEffects.playTap();
    setIsPlaying(true);
    setTimeLeft(45);
    setScore(0);
    setStreak(0);
    setMaxStreak(0);
    setTotalAttempts(0);
    setCorrectCount(0);
    setFeedback(null);
    pickNextItem();
  };

  // Timer loop
  useEffect(() => {
    if (isPlaying && timeLeft > 0) {
      timerRef.current = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            clearInterval(timerRef.current!);
            handleGameOver();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPlaying]);

  const handleGameOver = () => {
    setIsPlaying(false);
    soundEffects.playSchoolBell();
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 }
    });
  };

  // Update highscore if needed
  useEffect(() => {
    if (!isPlaying && score > highScore) {
      setHighScore(score);
      localStorage.setItem('bumetika_trash_rush_highscore', score.toString());
    }
  }, [isPlaying, score, highScore]);

  // Handle Sort Button Click
  const handleSort = (chosenCategory: 'organik' | 'anorganik' | 'b3') => {
    if (!isPlaying || timeLeft <= 0) return;

    setTotalAttempts(prev => prev + 1);
    const isCorrect = chosenCategory === currentItem.category;

    if (isCorrect) {
      soundEffects.playSuccess();
      const streakBonus = Math.floor(streak / 3) * 5;
      const pointsAdded = 10 + streakBonus;
      setScore(prev => prev + pointsAdded);
      setCorrectCount(prev => prev + 1);
      setStreak(prev => {
        const next = prev + 1;
        if (next > maxStreak) setMaxStreak(next);
        return next;
      });
      setFeedback({
        isCorrect: true,
        message: `+${pointsAdded} Poin! ${currentItem.tip}`
      });
    } else {
      soundEffects.playError();
      setStreak(0);
      setFeedback({
        isCorrect: false,
        message: `Kurang Tepat! ${currentItem.name} harusnya masuk tong ${currentItem.category.toUpperCase()}.`
      });
    }

    pickNextItem();
  };

  const accuracy = totalAttempts > 0 ? Math.round((correctCount / totalAttempts) * 100) : 0;

  return (
    <div className="glass-panel" style={{
      maxWidth: '750px',
      margin: '0 auto',
      padding: '24px 20px',
      borderRadius: '24px',
      border: '1.5px solid var(--border-active)',
      display: 'flex',
      flexDirection: 'column',
      gap: '16px',
      background: 'radial-gradient(circle at 50% 20%, rgba(13, 56, 41, 0.8) 0%, rgba(4, 22, 16, 0.95) 100%)'
    }}>
      {/* Game Header Bar */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '10px',
        borderBottom: '1px solid rgba(255,255,255,0.08)',
        paddingBottom: '14px'
      }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span className="badge badge-emerald">⚡ REFLEKS PILAH SAMPAH</span>
            <span className="badge badge-gold">TIDAK TERIKAT MISI</span>
          </div>
          <h2 style={{ fontSize: '1.4rem', color: '#fff', margin: '4px 0 0' }}>
            Tantangan Kilat Pilah Sampah (45 Detik)
          </h2>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{
            background: 'rgba(253, 224, 71, 0.12)',
            border: '1px solid rgba(253, 224, 71, 0.3)',
            padding: '6px 14px',
            borderRadius: '12px',
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            color: '#fde047',
            fontSize: '0.85rem',
            fontWeight: 700
          }}>
            <Trophy size={16} /> Rekor: {highScore}
          </div>
        </div>
      </div>

      {!isPlaying && timeLeft === 45 && (
        // Start Screen
        <div style={{
          padding: '40px 20px',
          textAlign: 'center',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '16px'
        }}>
          <div style={{
            width: '80px',
            height: '80px',
            borderRadius: '24px',
            background: 'linear-gradient(135deg, #10b981, #059669)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '2.5rem',
            boxShadow: '0 10px 25px rgba(16, 185, 129, 0.3)'
          }}>
            ♻️
          </div>

          <div>
            <h3 style={{ fontSize: '1.4rem', color: '#fff' }}>
              Uji Kecepatan & Ketepatan Pilah Sampah!
            </h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', maxWidth: '500px', margin: '6px auto 0', lineHeight: 1.5 }}>
              Sampah akan muncul di layar. Cepat sentuh tempat sampah yang tepat: 
              <strong style={{ color: '#34d399' }}> Hijau (Organik)</strong>, 
              <strong style={{ color: '#fde047' }}> Kuning (Anorganik)</strong>, atau 
              <strong style={{ color: '#f43f5e' }}> Merah (B3)</strong> dalam 45 detik!
            </p>
          </div>

          <button
            onClick={startGame}
            className="btn-primary"
            style={{ padding: '14px 32px', fontSize: '1.1rem', gap: '8px', marginTop: '10px' }}
          >
            <Play size={20} fill="#fff" /> Mulai Mainkan Sekarang
          </button>
        </div>
      )}

      {/* Playing or Game Over HUD */}
      {(isPlaying || timeLeft === 0) && (
        <>
          {/* Stats Bar (Timer, Score, Streak) */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '10px',
            textAlign: 'center'
          }}>
            <div style={{
              background: 'rgba(255,255,255,0.04)',
              padding: '10px',
              borderRadius: '12px',
              border: '1px solid rgba(255,255,255,0.06)'
            }}>
              <span style={{ fontSize: '0.7rem', color: 'var(--text-dim)', textTransform: 'uppercase' }}>
                SISA WAKTU
              </span>
              <div style={{
                fontSize: '1.4rem',
                fontWeight: 800,
                color: timeLeft <= 10 ? '#f43f5e' : '#fff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '4px'
              }}>
                <Timer size={18} /> {timeLeft}s
              </div>
            </div>

            <div style={{
              background: 'rgba(255,255,255,0.04)',
              padding: '10px',
              borderRadius: '12px',
              border: '1px solid rgba(255,255,255,0.06)'
            }}>
              <span style={{ fontSize: '0.7rem', color: 'var(--text-dim)', textTransform: 'uppercase' }}>
                TOTAL SKOR
              </span>
              <div style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--emerald-400)' }}>
                {score}
              </div>
            </div>

            <div style={{
              background: 'rgba(255,255,255,0.04)',
              padding: '10px',
              borderRadius: '12px',
              border: '1px solid rgba(255,255,255,0.06)'
            }}>
              <span style={{ fontSize: '0.7rem', color: 'var(--text-dim)', textTransform: 'uppercase' }}>
                COMBO STREAK
              </span>
              <div style={{
                fontSize: '1.4rem',
                fontWeight: 800,
                color: streak >= 3 ? '#fde047' : '#fff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '4px'
              }}>
                <Flame size={18} color={streak >= 3 ? '#fde047' : '#94a3b8'} /> {streak}x
              </div>
            </div>
          </div>

          {isPlaying && (
            <>
              {/* Trash Item Card Stage */}
              <div style={{
                background: 'rgba(0, 0, 0, 0.4)',
                border: '2px solid rgba(16, 185, 129, 0.3)',
                borderRadius: '20px',
                padding: '30px 20px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                textAlign: 'center',
                gap: '12px',
                position: 'relative'
              }}>
                <div style={{
                  fontSize: '5rem',
                  lineHeight: 1,
                  animation: 'bounce 0.4s ease'
                }}>
                  {currentItem.icon}
                </div>

                <div>
                  <h3 style={{ fontSize: '1.6rem', color: '#fff', margin: 0, fontWeight: 800 }}>
                    {currentItem.name}
                  </h3>
                  <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                    Masuk ke tong sampah mana?
                  </span>
                </div>

                {/* Instant Feedback Toast */}
                {feedback && (
                  <div style={{
                    position: 'absolute',
                    bottom: '8px',
                    fontSize: '0.82rem',
                    color: feedback.isCorrect ? '#6ee7b7' : '#fca5a5',
                    background: feedback.isCorrect ? 'rgba(16, 185, 129, 0.2)' : 'rgba(244, 63, 94, 0.2)',
                    padding: '4px 12px',
                    borderRadius: '8px',
                    border: feedback.isCorrect ? '1px solid rgba(16, 185, 129, 0.4)' : '1px solid rgba(244, 63, 94, 0.4)'
                  }}>
                    {feedback.message}
                  </div>
                )}
              </div>

              {/* 3 Giant Touch Bins */}
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, 1fr)',
                gap: '12px',
                marginTop: '6px'
              }}>
                {/* Organik Bin */}
                <button
                  onClick={() => handleSort('organik')}
                  style={{
                    background: 'linear-gradient(180deg, #15803d, #14532d)',
                    border: '2px solid #22c55e',
                    borderRadius: '18px',
                    padding: '18px 10px',
                    color: '#fff',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '6px',
                    cursor: 'pointer',
                    boxShadow: '0 8px 18px rgba(34, 197, 94, 0.25)',
                    transition: 'transform 0.1s ease'
                  }}
                >
                  <span style={{ fontSize: '2.2rem' }}>🟢</span>
                  <strong style={{ fontSize: '1.05rem', letterSpacing: '0.5px' }}>ORGANIK</strong>
                  <span style={{ fontSize: '0.72rem', opacity: 0.85 }}>Sisa Makanan, Daun</span>
                </button>

                {/* Anorganik Bin */}
                <button
                  onClick={() => handleSort('anorganik')}
                  style={{
                    background: 'linear-gradient(180deg, #b45309, #78350f)',
                    border: '2px solid #f59e0b',
                    borderRadius: '18px',
                    padding: '18px 10px',
                    color: '#fff',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '6px',
                    cursor: 'pointer',
                    boxShadow: '0 8px 18px rgba(245, 158, 11, 0.25)',
                    transition: 'transform 0.1s ease'
                  }}
                >
                  <span style={{ fontSize: '2.2rem' }}>🟡</span>
                  <strong style={{ fontSize: '1.05rem', letterSpacing: '0.5px' }}>ANORGANIK</strong>
                  <span style={{ fontSize: '0.72rem', opacity: 0.85 }}>Plastik, Kertas, Kaleng</span>
                </button>

                {/* B3 Bin */}
                <button
                  onClick={() => handleSort('b3')}
                  style={{
                    background: 'linear-gradient(180deg, #be123c, #881337)',
                    border: '2px solid #f43f5e',
                    borderRadius: '18px',
                    padding: '18px 10px',
                    color: '#fff',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '6px',
                    cursor: 'pointer',
                    boxShadow: '0 8px 18px rgba(244, 63, 94, 0.25)',
                    transition: 'transform 0.1s ease'
                  }}
                >
                  <span style={{ fontSize: '2.2rem' }}>🔴</span>
                  <strong style={{ fontSize: '1.05rem', letterSpacing: '0.5px' }}>B3 / KHUSUS</strong>
                  <span style={{ fontSize: '0.72rem', opacity: 0.85 }}>Baterai, Kaca, Kimia</span>
                </button>
              </div>
            </>
          )}

          {/* Game Over Screen */}
          {timeLeft === 0 && (
            <div style={{
              background: 'rgba(0, 0, 0, 0.5)',
              border: '2px solid var(--emerald-400)',
              borderRadius: '20px',
              padding: '24px 20px',
              textAlign: 'center',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '16px'
            }}>
              <div style={{ fontSize: '3rem' }}>🏆</div>
              <div>
                <h3 style={{ fontSize: '1.5rem', color: '#fff', margin: 0 }}>
                  Waktu Habis! Hebat Sekali!
                </h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '4px' }}>
                  Kamu telah berkontribusi menjaga kebersihan lingkungan sekolah.
                </p>
              </div>

              {/* Score Recap Grid */}
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, 1fr)',
                gap: '10px',
                width: '100%',
                maxWidth: '480px'
              }}>
                <div style={{ background: 'rgba(255,255,255,0.05)', padding: '12px', borderRadius: '12px' }}>
                  <span style={{ fontSize: '0.72rem', color: 'var(--text-dim)' }}>SKOR AKHIR</span>
                  <div style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--emerald-400)' }}>
                    {score}
                  </div>
                </div>
                <div style={{ background: 'rgba(255,255,255,0.05)', padding: '12px', borderRadius: '12px' }}>
                  <span style={{ fontSize: '0.72rem', color: 'var(--text-dim)' }}>AKURASI</span>
                  <div style={{ fontSize: '1.4rem', fontWeight: 800, color: '#38bdf8' }}>
                    {accuracy}%
                  </div>
                </div>
                <div style={{ background: 'rgba(255,255,255,0.05)', padding: '12px', borderRadius: '12px' }}>
                  <span style={{ fontSize: '0.72rem', color: 'var(--text-dim)' }}>MAX STREAK</span>
                  <div style={{ fontSize: '1.4rem', fontWeight: 800, color: '#fde047' }}>
                    {maxStreak}x
                  </div>
                </div>
              </div>

              {score >= highScore && score > 0 && (
                <div style={{
                  color: '#fde047',
                  fontSize: '0.85rem',
                  fontWeight: 700,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px'
                }}>
                  <Sparkles size={16} /> REKOR BARU TERTINGGI TERCAPAI!
                </div>
              )}

              <button
                onClick={startGame}
                className="btn-primary"
                style={{ padding: '12px 28px', fontSize: '1rem', gap: '8px' }}
              >
                <RotateCcw size={18} /> Main Lagi Sekarang
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
};

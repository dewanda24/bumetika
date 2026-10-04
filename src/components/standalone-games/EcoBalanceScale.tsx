import React, { useState } from 'react';
import { Play, RotateCcw, CheckCircle2, Scale, Sparkles, ChevronRight, Award } from 'lucide-react';
import confetti from 'canvas-confetti';
import { soundEffects } from '../../services/audioService';

interface BalanceChallenge {
  id: number;
  title: string;
  leftItemName: string;
  leftIcon: string;
  targetWeight: number; // in kg
  contextStory: string;
}

const CHALLENGES: BalanceChallenge[] = [
  {
    id: 1,
    title: 'Tantangan 1: Karung Daun Kering',
    leftItemName: 'Karung Kompos Daun',
    leftIcon: '🍂',
    targetWeight: 8,
    contextStory: 'Seimbangkan karung daun kompos seberat 8 kg dengan balok timbangan di sebelah kanan!'
  },
  {
    id: 2,
    title: 'Tantangan 2: Kardus Bekas Kantin',
    leftItemName: 'Bal Sampah Kardus',
    leftIcon: '📦',
    targetWeight: 15,
    contextStory: 'Tumpukan kardus daur ulang berbobot 15 kg. Berapa kombinasi batu timbangan yang tepat?'
  },
  {
    id: 3,
    title: 'Tantangan 3: Tandon Pupuk Cair',
    leftItemName: 'Jeriken Pupuk Cair Organik',
    leftIcon: '🧴',
    targetWeight: 23,
    contextStory: 'Cairan pupuk organik berbobot 23 kg. Pasang beban timbangan hingga neraca seimbang horizontal.'
  },
  {
    id: 4,
    title: 'Tantangan 4: Hasil Panen Singkong Kebun',
    leftItemName: 'Keranjang Singkong Sekolah',
    leftIcon: '🍠',
    targetWeight: 37,
    contextStory: 'Hasil panen kebun gizi sekolah berbobot 37 kg. Temukan kombinasi beban terpasang!'
  },
  {
    id: 5,
    title: 'Tantangan 5: Karung Plastik Daur Ulang',
    leftItemName: 'Karung Botol Plastik Padat',
    leftIcon: '♻️',
    targetWeight: 44,
    contextStory: 'Total 44 kg plastik siap dikirim ke bank sampah. Seimbangkan timbangan neraca!'
  }
];

export const EcoBalanceScale: React.FC = () => {
  const [currentIdx, setCurrentIdx] = useState<number>(0);
  const [placedWeights, setPlacedWeights] = useState<number[]>([]);
  const [isSolved, setIsSolved] = useState<boolean>(false);
  const [allFinished, setAllFinished] = useState<boolean>(false);

  const currentChallenge = CHALLENGES[currentIdx];
  const totalRightWeight = placedWeights.reduce((a, b) => a + b, 0);
  const weightDifference = totalRightWeight - currentChallenge.targetWeight;

  // Calculate tilt angle: max 18 degrees either way
  const tiltAngle = Math.max(-16, Math.min(16, weightDifference * 2.5));

  const handleAddWeight = (val: number) => {
    soundEffects.playTap();
    const next = [...placedWeights, val];
    setPlacedWeights(next);

    const sum = next.reduce((a, b) => a + b, 0);
    if (sum === currentChallenge.targetWeight) {
      setIsSolved(true);
      soundEffects.playSuccess();
      confetti({
        particleCount: 60,
        spread: 55,
        origin: { y: 0.6 }
      });
    } else {
      setIsSolved(false);
    }
  };

  const handleRemoveLast = () => {
    soundEffects.playTap();
    const next = placedWeights.slice(0, -1);
    setPlacedWeights(next);
    const sum = next.reduce((a, b) => a + b, 0);
    setIsSolved(sum === currentChallenge.targetWeight);
  };

  const handleClear = () => {
    soundEffects.playTap();
    setPlacedWeights([]);
    setIsSolved(false);
  };

  const handleNextChallenge = () => {
    soundEffects.playTap();
    if (currentIdx < CHALLENGES.length - 1) {
      setCurrentIdx(prev => prev + 1);
      setPlacedWeights([]);
      setIsSolved(false);
    } else {
      setAllFinished(true);
      confetti({
        particleCount: 100,
        spread: 80,
        origin: { y: 0.5 }
      });
    }
  };

  const handleRestart = () => {
    soundEffects.playTap();
    setCurrentIdx(0);
    setPlacedWeights([]);
    setIsSolved(false);
    setAllFinished(false);
  };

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
      {/* Header */}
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
            <span className="badge badge-emerald">⚖️ LOGIKA & KESETARAAN</span>
            <span className="badge badge-gold">TIDAK TERIKAT MISI</span>
          </div>
          <h2 style={{ fontSize: '1.4rem', color: '#fff', margin: '4px 0 0' }}>
            Neraca Timbangan Alam
          </h2>
        </div>

        <div style={{
          background: 'rgba(56, 189, 248, 0.12)',
          border: '1px solid rgba(56, 189, 248, 0.3)',
          padding: '6px 14px',
          borderRadius: '12px',
          fontSize: '0.85rem',
          color: '#38bdf8',
          fontWeight: 700
        }}>
          Ronde {currentIdx + 1} dari {CHALLENGES.length}
        </div>
      </div>

      {!allFinished ? (
        <>
          {/* Story Prompt */}
          <div style={{
            background: 'rgba(255,255,255,0.04)',
            border: '1px solid var(--border-subtle)',
            borderRadius: '14px',
            padding: '12px 18px',
            textAlign: 'center'
          }}>
            <h4 style={{ fontSize: '1.05rem', color: '#fff', margin: '0 0 4px' }}>
              {currentChallenge.title}
            </h4>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', margin: 0 }}>
              {currentChallenge.contextStory}
            </p>
          </div>

          {/* ========================================================
              PHYSICAL BALANCE SCALE (VISUAL TILT MECHANISM)
          ======================================================== */}
          <div style={{
            height: '240px',
            position: 'relative',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'flex-end',
            margin: '20px 0'
          }}>
            {/* Center Pivot Fulcrum */}
            <div style={{
              width: '0',
              height: '0',
              borderLeft: '28px solid transparent',
              borderRight: '28px solid transparent',
              borderBottom: '55px solid #059669',
              position: 'absolute',
              bottom: '0',
              zIndex: 2
            }} />

            {/* Rotating Beam */}
            <div style={{
              width: '85%',
              maxWidth: '520px',
              height: '14px',
              background: 'linear-gradient(90deg, #10b981, #34d399, #10b981)',
              borderRadius: '7px',
              position: 'absolute',
              bottom: '50px',
              transformOrigin: 'center center',
              transform: `rotate(${tiltAngle}deg)`,
              transition: 'transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              boxShadow: '0 4px 14px rgba(0,0,0,0.4)',
              zIndex: 3
            }}>
              {/* Left Pan (Target Object) */}
              <div style={{
                position: 'absolute',
                left: '-20px',
                top: '12px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center'
              }}>
                <div style={{ width: '2px', height: '40px', background: 'rgba(255,255,255,0.4)' }} />
                <div style={{
                  width: '110px',
                  background: 'rgba(4, 22, 16, 0.95)',
                  border: '2px solid #34d399',
                  borderRadius: '14px',
                  padding: '10px 8px',
                  textAlign: 'center',
                  boxShadow: '0 8px 18px rgba(0,0,0,0.5)'
                }}>
                  <div style={{ fontSize: '2rem' }}>{currentChallenge.leftIcon}</div>
                  <strong style={{ fontSize: '0.85rem', color: '#fff', display: 'block' }}>
                    {currentChallenge.leftItemName}
                  </strong>
                  <span style={{ fontSize: '1rem', color: '#34d399', fontWeight: 800 }}>
                    {currentChallenge.targetWeight} kg
                  </span>
                </div>
              </div>

              {/* Center Balance Status Indicator */}
              <div style={{
                width: '18px',
                height: '18px',
                borderRadius: '50%',
                background: isSolved ? '#34d399' : '#f43f5e',
                boxShadow: isSolved ? '0 0 12px #34d399' : 'none',
                margin: '0 auto'
              }} />

              {/* Right Pan (User Weights) */}
              <div style={{
                position: 'absolute',
                right: '-20px',
                top: '12px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center'
              }}>
                <div style={{ width: '2px', height: '40px', background: 'rgba(255,255,255,0.4)' }} />
                <div style={{
                  width: '120px',
                  minHeight: '80px',
                  background: 'rgba(4, 22, 16, 0.95)',
                  border: isSolved ? '2px solid #34d399' : '2px solid #38bdf8',
                  borderRadius: '14px',
                  padding: '8px',
                  textAlign: 'center',
                  boxShadow: '0 8px 18px rgba(0,0,0,0.5)'
                }}>
                  <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                    Beban Kanan:
                  </div>
                  <strong style={{ fontSize: '1.2rem', color: isSolved ? '#34d399' : '#38bdf8', fontWeight: 900 }}>
                    {totalRightWeight} kg
                  </strong>

                  {/* Placed Weights Pill Tag list */}
                  <div style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: '4px',
                    justifyContent: 'center',
                    marginTop: '6px'
                  }}>
                    {placedWeights.map((w, idx) => (
                      <span key={idx} style={{
                        background: 'rgba(56, 189, 248, 0.25)',
                        border: '1px solid rgba(56, 189, 248, 0.4)',
                        borderRadius: '6px',
                        padding: '1px 6px',
                        fontSize: '0.7rem',
                        color: '#fff',
                        fontWeight: 700
                      }}>
                        {w}kg
                      </span>
                    ))}
                    {placedWeights.length === 0 && (
                      <span style={{ fontSize: '0.7rem', color: 'var(--text-dim)' }}>Kosong</span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Success Banner if Horizontal */}
          {isSolved && (
            <div style={{
              background: 'rgba(16, 185, 129, 0.2)',
              border: '2px solid #34d399',
              borderRadius: '16px',
              padding: '12px 18px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              animation: 'pulse 1.5s infinite'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <CheckCircle2 size={22} color="#34d399" />
                <span style={{ fontSize: '0.95rem', color: '#fff', fontWeight: 700 }}>
                  Tepat & Seimbang! {totalRightWeight} kg = {currentChallenge.targetWeight} kg
                </span>
              </div>
              <button
                onClick={handleNextChallenge}
                className="btn-primary"
                style={{ padding: '8px 18px', fontSize: '0.85rem', gap: '6px' }}
              >
                Ronde Berikutnya <ChevronRight size={16} />
              </button>
            </div>
          )}

          {/* Weight Placement Controls */}
          <div style={{
            background: 'rgba(0,0,0,0.3)',
            borderRadius: '18px',
            padding: '16px',
            border: '1px solid rgba(255,255,255,0.06)'
          }}>
            <span style={{ fontSize: '0.75rem', color: 'var(--emerald-300)', fontWeight: 700, display: 'block', marginBottom: '8px' }}>
              TAMBAHKAN BALOK TIMBANGAN KE SISI KANAN:
            </span>

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(4, 1fr)',
              gap: '10px'
            }}>
              {[1, 2, 5, 10].map(val => (
                <button
                  key={val}
                  onClick={() => handleAddWeight(val)}
                  className="btn-secondary"
                  style={{
                    padding: '12px 6px',
                    fontSize: '1.1rem',
                    fontWeight: 800,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '2px',
                    borderColor: 'rgba(56, 189, 248, 0.4)'
                  }}
                >
                  <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>+</span>
                  <span style={{ color: '#fff' }}>{val} kg</span>
                </button>
              ))}
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '12px' }}>
              <button
                onClick={handleRemoveLast}
                disabled={placedWeights.length === 0}
                className="btn-secondary"
                style={{ padding: '8px 14px', fontSize: '0.82rem' }}
              >
                Hapus Beban Terakhir
              </button>
              <button
                onClick={handleClear}
                disabled={placedWeights.length === 0}
                className="btn-secondary"
                style={{ padding: '8px 14px', fontSize: '0.82rem' }}
              >
                Kosongkan
              </button>
            </div>
          </div>
        </>
      ) : (
        // Finished Screen
        <div style={{
          padding: '36px 20px',
          textAlign: 'center',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '16px'
        }}>
          <div style={{ fontSize: '3.5rem' }}>⚖️</div>
          <div>
            <h3 style={{ fontSize: '1.6rem', color: '#fff', margin: 0 }}>
              Selamat! Semua Ronde Neraca Berhasil Seimbang!
            </h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', maxWidth: '480px', margin: '6px auto 0' }}>
              Kamu telah menguasai penalaran bobot kesetaraan aljabar dan konsep kesetimbangan alam dengan sempurna.
            </p>
          </div>

          <button
            onClick={handleRestart}
            className="btn-primary"
            style={{ padding: '12px 28px', fontSize: '1rem', gap: '8px' }}
          >
            <RotateCcw size={18} /> Main Lagi dari Awal
          </button>
        </div>
      )}
    </div>
  );
};

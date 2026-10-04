import React, { useState } from 'react';
import { RotateCcw, CheckCircle2, ChevronRight, Box, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';
import { soundEffects } from '../../services/audioService';

interface TankVolumeStage {
  panjang: number; // in meter / kubus satuan
  lebar: number;
  tinggi: number;
  volume: number; // p * l * t
  tankName: string;
  context: string;
  options: number[];
}

const STAGES: TankVolumeStage[] = [
  {
    panjang: 3,
    lebar: 2,
    tinggi: 2,
    volume: 12,
    tankName: 'Bak Resapan Air Wudhu',
    context: 'Panjang 3 m, Lebar 2 m, Kedalaman 2 m.',
    options: [10, 12, 14]
  },
  {
    panjang: 4,
    lebar: 3,
    tinggi: 2,
    volume: 24,
    tankName: 'Tandon Utama Penampung Air Hujan',
    context: 'Panjang 4 m, Lebar 3 m, Tinggi 2 m.',
    options: [20, 24, 28]
  },
  {
    panjang: 5,
    lebar: 2,
    tinggi: 3,
    volume: 30,
    tankName: 'Kolam Penampungan Siram Kebun',
    context: 'Panjang 5 m, Lebar 2 m, Tinggi 3 m.',
    options: [25, 30, 35]
  },
  {
    panjang: 3,
    lebar: 3,
    tinggi: 3,
    volume: 27,
    tankName: 'Bak Kompos Kubus Raksasa',
    context: 'Kubus dengan rusuk 3 m × 3 m × 3 m.',
    options: [24, 27, 30]
  }
];

export const RainTankVolumeGame: React.FC = () => {
  const [stageIdx, setStageIdx] = useState<number>(0);
  const [selectedVol, setSelectedVol] = useState<number | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [score, setScore] = useState<number>(0);
  const [isFinished, setIsFinished] = useState<boolean>(false);

  const stage = STAGES[stageIdx];

  const handleSelectOption = (val: number) => {
    if (isCorrect !== null) return;
    setSelectedVol(val);

    if (val === stage.volume) {
      soundEffects.playSuccess();
      setIsCorrect(true);
      setScore(prev => prev + 25);
      confetti({ particleCount: 50, spread: 60, origin: { y: 0.6 } });
    } else {
      soundEffects.playError();
      setIsCorrect(false);
    }
  };

  const handleNext = () => {
    soundEffects.playTap();
    if (stageIdx < STAGES.length - 1) {
      setStageIdx(prev => prev + 1);
      setSelectedVol(null);
      setIsCorrect(null);
    } else {
      setIsFinished(true);
    }
  };

  const handleRestart = () => {
    soundEffects.playTap();
    setStageIdx(0);
    setSelectedVol(null);
    setIsCorrect(null);
    setScore(0);
    setIsFinished(false);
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
      background: 'radial-gradient(circle at 50% 20%, rgba(2, 132, 199, 0.25) 0%, rgba(4, 22, 16, 0.95) 100%)'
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
            <span className="badge badge-sky">📦 VOLUME KUBUS SATUAN</span>
            <span className="badge badge-gold">GAME NON-MISI</span>
          </div>
          <h2 style={{ fontSize: '1.4rem', color: '#fff', margin: '4px 0 0' }}>
            Volume Kubus Satuan Tandon Air
          </h2>
        </div>

        <div style={{
          background: 'rgba(56, 189, 248, 0.15)',
          border: '1px solid rgba(56, 189, 248, 0.3)',
          padding: '6px 14px',
          borderRadius: '12px',
          fontSize: '0.85rem',
          color: '#38bdf8',
          fontWeight: 700
        }}>
          Tandon {stageIdx + 1} / {STAGES.length}
        </div>
      </div>

      {!isFinished ? (
        <>
          <div style={{
            background: 'rgba(255,255,255,0.04)',
            border: '1px solid var(--border-subtle)',
            borderRadius: '16px',
            padding: '16px 20px',
            textAlign: 'center'
          }}>
            <h4 style={{ fontSize: '1.15rem', color: '#fff', margin: '0 0 4px' }}>
              💧 {stage.tankName}
            </h4>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', margin: 0 }}>
              {stage.context}
            </p>
          </div>

          {/* 3D Dimension Spec Box */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '12px',
            maxWidth: '480px',
            margin: '6px auto',
            width: '100%'
          }}>
            <div style={{ background: 'rgba(0,0,0,0.3)', padding: '12px', borderRadius: '12px', textAlign: 'center', border: '1px solid rgba(255,255,255,0.08)' }}>
              <span style={{ fontSize: '0.72rem', color: 'var(--text-dim)' }}>PANJANG (p)</span>
              <div style={{ fontSize: '1.3rem', fontWeight: 900, color: '#38bdf8' }}>{stage.panjang} m</div>
            </div>
            <div style={{ background: 'rgba(0,0,0,0.3)', padding: '12px', borderRadius: '12px', textAlign: 'center', border: '1px solid rgba(255,255,255,0.08)' }}>
              <span style={{ fontSize: '0.72rem', color: 'var(--text-dim)' }}>LEBAR (l)</span>
              <div style={{ fontSize: '1.3rem', fontWeight: 900, color: '#34d399' }}>{stage.lebar} m</div>
            </div>
            <div style={{ background: 'rgba(0,0,0,0.3)', padding: '12px', borderRadius: '12px', textAlign: 'center', border: '1px solid rgba(255,255,255,0.08)' }}>
              <span style={{ fontSize: '0.72rem', color: 'var(--text-dim)' }}>TINGGI (t)</span>
              <div style={{ fontSize: '1.3rem', fontWeight: 900, color: '#fde047' }}>{stage.tinggi} m</div>
            </div>
          </div>

          {/* Formula Hint Box */}
          <div style={{
            background: 'rgba(2, 132, 199, 0.15)',
            border: '1px solid rgba(56, 189, 248, 0.3)',
            borderRadius: '12px',
            padding: '10px 16px',
            textAlign: 'center',
            fontSize: '0.85rem',
            color: '#a7f3d0'
          }}>
            Rumus Volume Balok: <strong>Volume = Panjang × Lebar × Tinggi</strong>
          </div>

          {/* Feedback */}
          {isCorrect !== null && (
            <div style={{
              background: isCorrect ? 'rgba(16, 185, 129, 0.2)' : 'rgba(244, 63, 94, 0.2)',
              border: `1.5px solid ${isCorrect ? '#34d399' : '#f43f5e'}`,
              borderRadius: '14px',
              padding: '12px 18px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center'
            }}>
              <div>
                <strong style={{ color: isCorrect ? '#34d399' : '#fca5a5', display: 'block' }}>
                  {isCorrect ? 'Benar Sekali!' : 'Belum Tepat!'}
                </strong>
                <span style={{ fontSize: '0.85rem', color: '#fff' }}>
                  Volume = {stage.panjang} × {stage.lebar} × {stage.tinggi} = <strong>{stage.volume} m³ ({stage.volume} kubus satuan)</strong>
                </span>
              </div>

              {isCorrect ? (
                <button onClick={handleNext} className="btn-primary" style={{ padding: '8px 18px', fontSize: '0.85rem', gap: '6px' }}>
                  Lanjut <ChevronRight size={16} />
                </button>
              ) : (
                <button onClick={() => { setSelectedVol(null); setIsCorrect(null); }} className="btn-secondary" style={{ padding: '8px 14px', fontSize: '0.85rem' }}>
                  Coba Lagi
                </button>
              )}
            </div>
          )}

          {/* Options */}
          {isCorrect === null && (
            <div>
              <span style={{ fontSize: '0.8rem', color: 'var(--emerald-300)', fontWeight: 700, display: 'block', textAlign: 'center', marginBottom: '8px' }}>
                BERAPA TOTAL VOLUME KUBUS SATUAN TANDON INI?
              </span>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px', maxWidth: '420px', margin: '0 auto' }}>
                {stage.options.map(val => (
                  <button
                    key={val}
                    onClick={() => handleSelectOption(val)}
                    className="btn-secondary"
                    style={{ padding: '14px', fontSize: '1.25rem', fontWeight: 800, justifyContent: 'center' }}
                  >
                    {val} m³
                  </button>
                ))}
              </div>
            </div>
          )}
        </>
      ) : (
        <div style={{ padding: '36px 20px', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
          <div style={{ fontSize: '3.5rem' }}>💧📦</div>
          <div>
            <h3 style={{ fontSize: '1.5rem', color: '#fff', margin: 0 }}>
              Semua Volume Tandon Selesai Dihitung!
            </h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '6px' }}>
              Skor: <strong>{score} Poin</strong>. Kamu memahami konsep kapasitas volume ruang secara nyata!
            </p>
          </div>
          <button onClick={handleRestart} className="btn-primary" style={{ padding: '12px 28px', fontSize: '1rem', gap: '8px' }}>
            <RotateCcw size={18} /> Main Lagi dari Awal
          </button>
        </div>
      )}
    </div>
  );
};

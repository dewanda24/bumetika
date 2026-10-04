import React, { useState } from 'react';
import { RotateCcw, CheckCircle2, ChevronRight, Grid, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';
import { soundEffects } from '../../services/audioService';

interface AreaStage {
  targetArea: number; // in m2
  title: string;
  context: string;
}

const STAGES: AreaStage[] = [
  { targetArea: 12, title: 'Tantangan 1: Taman Toga Mini', context: 'Buka paving semen untuk menanam tanaman obat seluas tepat 12 petak (12 m²).' },
  { targetArea: 16, title: 'Tantangan 2: Kisi Biopori Halaman', context: 'Gantikan paving blok kedap air dengan rumput resapan seluas tepat 16 petak (16 m²).' },
  { targetArea: 20, title: 'Tantangan 3: Hutan Kota Sekolah', context: 'Rancang area hijau resapan air seluas tepat 20 petak (20 m²).' }
];

export const PavingAreaGame: React.FC = () => {
  const [stageIdx, setStageIdx] = useState<number>(0);
  const [selectedCells, setSelectedCells] = useState<Record<string, boolean>>({});
  const [isFinished, setIsFinished] = useState<boolean>(false);

  const stage = STAGES[stageIdx];
  const activeCount = Object.values(selectedCells).filter(Boolean).length;
  const isTargetMatched = activeCount === stage.targetArea;

  const toggleCell = (r: number, c: number) => {
    soundEffects.playTap();
    const key = `${r}-${c}`;
    setSelectedCells(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const handleNext = () => {
    soundEffects.playSuccess();
    confetti({ particleCount: 60, spread: 60, origin: { y: 0.6 } });
    if (stageIdx < STAGES.length - 1) {
      setStageIdx(prev => prev + 1);
      setSelectedCells({});
    } else {
      setIsFinished(true);
    }
  };

  const handleReset = () => {
    soundEffects.playTap();
    setSelectedCells({});
  };

  const handleRestartAll = () => {
    soundEffects.playTap();
    setStageIdx(0);
    setSelectedCells({});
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
      background: 'radial-gradient(circle at 50% 20%, rgba(5, 150, 105, 0.3) 0%, rgba(4, 22, 16, 0.95) 100%)'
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
            <span className="badge badge-emerald">🟩 LUAS PETAK KISI</span>
            <span className="badge badge-gold">GAME NON-MISI</span>
          </div>
          <h2 style={{ fontSize: '1.4rem', color: '#fff', margin: '4px 0 0' }}>
            Master Desain Luas Resapan
          </h2>
        </div>

        <button onClick={handleReset} className="btn-secondary" style={{ padding: '8px 14px', fontSize: '0.85rem' }}>
          Kosongkan Petak
        </button>
      </div>

      {!isFinished ? (
        <>
          <div style={{
            background: 'rgba(0,0,0,0.3)',
            borderRadius: '16px',
            padding: '14px 20px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '12px'
          }}>
            <div>
              <h4 style={{ fontSize: '1.1rem', color: '#fff', margin: 0 }}>
                {stage.title}
              </h4>
              <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', margin: '2px 0 0' }}>
                {stage.context}
              </p>
            </div>

            <div style={{
              background: isTargetMatched ? 'rgba(16, 185, 129, 0.25)' : 'rgba(255,255,255,0.08)',
              border: `2px solid ${isTargetMatched ? '#34d399' : 'rgba(255,255,255,0.2)'}`,
              borderRadius: '12px',
              padding: '8px 16px',
              textAlign: 'center'
            }}>
              <span style={{ fontSize: '0.72rem', color: 'var(--text-dim)' }}>LUAS TERBUKA:</span>
              <div style={{ fontSize: '1.4rem', fontWeight: 900, color: isTargetMatched ? '#34d399' : '#fff' }}>
                {activeCount} / {stage.targetArea} m²
              </div>
            </div>
          </div>

          {/* 6x6 Interactive Grid */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(6, 1fr)',
            gap: '6px',
            maxWidth: '360px',
            margin: '10px auto',
            padding: '12px',
            background: 'rgba(0,0,0,0.4)',
            borderRadius: '20px',
            border: '2px solid rgba(16, 185, 129, 0.3)'
          }}>
            {Array.from({ length: 6 }).map((_, r) =>
              Array.from({ length: 6 }).map((_, c) => {
                const key = `${r}-${c}`;
                const isActive = !!selectedCells[key];

                return (
                  <button
                    key={key}
                    onClick={() => toggleCell(r, c)}
                    style={{
                      height: '50px',
                      borderRadius: '8px',
                      background: isActive 
                        ? 'linear-gradient(135deg, #10b981, #059669)' 
                        : 'rgba(255,255,255,0.05)',
                      border: isActive ? '1.5px solid #6ee7b7' : '1px solid rgba(255,255,255,0.1)',
                      color: '#fff',
                      fontSize: '1.2rem',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      cursor: 'pointer',
                      boxShadow: isActive ? '0 0 10px rgba(52, 211, 153, 0.4)' : 'none',
                      transition: 'all 0.15s ease'
                    }}
                  >
                    {isActive ? '🌱' : '🧱'}
                  </button>
                );
              })
            )}
          </div>

          <div style={{ textAlign: 'center', fontSize: '0.78rem', color: 'var(--text-muted)' }}>
            🧱 = Paving semen kedap air • 🌱 = Rumput hijau penyerapan air (1 petak = 1 m²)
          </div>

          {/* Target Solved Bar */}
          {isTargetMatched && (
            <div style={{
              background: 'rgba(16, 185, 129, 0.25)',
              border: '2px solid #34d399',
              borderRadius: '16px',
              padding: '12px 20px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center'
            }}>
              <span style={{ color: '#fff', fontWeight: 700, fontSize: '0.95rem' }}>
                🎉 Luas Tepat {stage.targetArea} m²! Lahan Resapan Siap Ditanami.
              </span>
              <button onClick={handleNext} className="btn-primary" style={{ padding: '8px 18px', fontSize: '0.85rem', gap: '6px' }}>
                Tantangan Berikutnya <ChevronRight size={16} />
              </button>
            </div>
          )}
        </>
      ) : (
        <div style={{ padding: '36px 20px', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
          <div style={{ fontSize: '3.5rem' }}>🏡</div>
          <div>
            <h3 style={{ fontSize: '1.5rem', color: '#fff', margin: 0 }}>
              Semua Desain Luas Resapan Tuntas!
            </h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '6px' }}>
              Kamu telah membuktikan pemahaman konsep luas daerah petak satuan persegi dengan kreatif!
            </p>
          </div>
          <button onClick={handleRestartAll} className="btn-primary" style={{ padding: '12px 28px', fontSize: '1rem', gap: '8px' }}>
            <RotateCcw size={18} /> Main Lagi dari Awal
          </button>
        </div>
      )}
    </div>
  );
};

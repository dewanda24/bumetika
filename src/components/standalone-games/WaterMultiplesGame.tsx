import React, { useState } from 'react';
import { Droplet, RotateCcw, CheckCircle2, Trophy, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';
import { soundEffects } from '../../services/audioService';

interface WaterStage {
  multipleOf: number;
  label: string;
  numbers: { val: number; isMultiple: boolean }[];
  targetFill: number; // need 4 correct clicks to fill tandon
}

const STAGES: WaterStage[] = [
  {
    multipleOf: 3,
    label: 'Tandon 1: Cari Kelipatan 3',
    numbers: [
      { val: 6, isMultiple: true }, { val: 7, isMultiple: false },
      { val: 9, isMultiple: true }, { val: 11, isMultiple: false },
      { val: 12, isMultiple: true }, { val: 14, isMultiple: false },
      { val: 15, isMultiple: true }, { val: 19, isMultiple: false }
    ],
    targetFill: 4
  },
  {
    multipleOf: 4,
    label: 'Tandon 2: Cari Kelipatan 4',
    numbers: [
      { val: 8, isMultiple: true }, { val: 10, isMultiple: false },
      { val: 12, isMultiple: true }, { val: 15, isMultiple: false },
      { val: 16, isMultiple: true }, { val: 18, isMultiple: false },
      { val: 20, isMultiple: true }, { val: 22, isMultiple: false }
    ],
    targetFill: 4
  },
  {
    multipleOf: 6,
    label: 'Tandon 3: Cari Kelipatan 6',
    numbers: [
      { val: 12, isMultiple: true }, { val: 16, isMultiple: false },
      { val: 18, isMultiple: true }, { val: 21, isMultiple: false },
      { val: 24, isMultiple: true }, { val: 28, isMultiple: false },
      { val: 30, isMultiple: true }, { val: 32, isMultiple: false }
    ],
    targetFill: 4
  }
];

export const WaterMultiplesGame: React.FC = () => {
  const [stageIdx, setStageIdx] = useState<number>(0);
  const [clickedMap, setClickedMap] = useState<Record<number, boolean>>({});
  const [waterLevel, setWaterLevel] = useState<number>(0); // 0 to 4
  const [feedback, setFeedback] = useState<string>('');
  const [isFinished, setIsFinished] = useState<boolean>(false);

  const stage = STAGES[stageIdx];

  const handleDropClick = (idx: number, item: { val: number; isMultiple: boolean }) => {
    if (clickedMap[idx]) return;

    setClickedMap(prev => ({ ...prev, [idx]: true }));

    if (item.isMultiple) {
      soundEffects.playSuccess();
      const nextLevel = waterLevel + 1;
      setWaterLevel(nextLevel);
      setFeedback(`Benar! ${item.val} adalah kelipatan ${stage.multipleOf} (${stage.multipleOf} × ${item.val / stage.multipleOf})`);

      if (nextLevel >= stage.targetFill) {
        confetti({ particleCount: 60, spread: 60, origin: { y: 0.6 } });
        setTimeout(() => {
          if (stageIdx < STAGES.length - 1) {
            setStageIdx(prev => prev + 1);
            setClickedMap({});
            setWaterLevel(0);
            setFeedback('Tandon penuh! Lanjut ke tandon berikutnya.');
          } else {
            setIsFinished(true);
          }
        }, 1200);
      }
    } else {
      soundEffects.playError();
      setFeedback(`Oops! ${item.val} BUKAN kelipatan ${stage.multipleOf}. Coba cari angka lain!`);
    }
  };

  const handleRestart = () => {
    soundEffects.playTap();
    setStageIdx(0);
    setClickedMap({});
    setWaterLevel(0);
    setFeedback('');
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
      background: 'radial-gradient(circle at 50% 20%, rgba(3, 105, 161, 0.3) 0%, rgba(4, 22, 16, 0.95) 100%)'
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
            <span className="badge badge-sky">💧 KELIPATAN BILANGAN</span>
            <span className="badge badge-gold">GAME NON-MISI</span>
          </div>
          <h2 style={{ fontSize: '1.4rem', color: '#fff', margin: '4px 0 0' }}>
            Tangkap Kelipatan Air Bersih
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
          Level {stageIdx + 1} / {STAGES.length}
        </div>
      </div>

      {!isFinished ? (
        <>
          {/* Tandon Status Visual */}
          <div style={{
            background: 'rgba(0,0,0,0.3)',
            borderRadius: '16px',
            padding: '16px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-around',
            gap: '16px'
          }}>
            <div style={{ textAlign: 'center' }}>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>TANDON AIR SAAT INI:</span>
              <h3 style={{ fontSize: '1.3rem', color: '#38bdf8', margin: '2px 0 0' }}>
                {stage.label}
              </h3>
            </div>

            {/* Water Tank Progress Bar */}
            <div style={{ width: '180px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: '#a7f3d0', marginBottom: '4px' }}>
                <span>Kapasitas Tandon</span>
                <span>{(waterLevel / stage.targetFill) * 100}%</span>
              </div>
              <div style={{
                height: '16px',
                background: 'rgba(255,255,255,0.1)',
                borderRadius: '8px',
                overflow: 'hidden',
                border: '1px solid rgba(56, 189, 248, 0.3)'
              }}>
                <div style={{
                  height: '100%',
                  width: `${(waterLevel / stage.targetFill) * 100}%`,
                  background: 'linear-gradient(90deg, #0284c7, #38bdf8)',
                  borderRadius: '8px',
                  transition: 'width 0.4s ease'
                }} />
              </div>
            </div>
          </div>

          {feedback && (
            <div style={{
              background: feedback.includes('Benar') ? 'rgba(16, 185, 129, 0.2)' : 'rgba(244, 63, 94, 0.2)',
              border: `1px solid ${feedback.includes('Benar') ? '#34d399' : '#f43f5e'}`,
              borderRadius: '12px',
              padding: '10px 16px',
              fontSize: '0.85rem',
              color: '#fff',
              textAlign: 'center'
            }}>
              {feedback}
            </div>
          )}

          {/* Droplets Grid */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: '12px',
            margin: '12px 0'
          }}>
            {stage.numbers.map((item, idx) => {
              const isClicked = clickedMap[idx];
              const isCorrectClick = isClicked && item.isMultiple;

              return (
                <button
                  key={idx}
                  onClick={() => handleDropClick(idx, item)}
                  disabled={isClicked}
                  style={{
                    height: '100px',
                    borderRadius: '20px',
                    background: isCorrectClick 
                      ? 'rgba(16, 185, 129, 0.25)' 
                      : isClicked 
                        ? 'rgba(244, 63, 94, 0.2)' 
                        : 'rgba(255,255,255,0.06)',
                    border: isCorrectClick 
                      ? '2px solid #34d399' 
                      : isClicked 
                        ? '1px solid #f43f5e' 
                        : '2px solid rgba(56, 189, 248, 0.35)',
                    color: '#fff',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '4px',
                    cursor: isClicked ? 'default' : 'pointer',
                    opacity: isClicked && !item.isMultiple ? 0.4 : 1,
                    transition: 'all 0.2s ease'
                  }}
                >
                  <span style={{ fontSize: '1.8rem' }}>💧</span>
                  <span style={{ fontSize: '1.3rem', fontWeight: 800 }}>{item.val}</span>
                </button>
              );
            })}
          </div>
        </>
      ) : (
        <div style={{ padding: '36px 20px', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
          <div style={{ fontSize: '3.5rem' }}>🌊</div>
          <div>
            <h3 style={{ fontSize: '1.6rem', color: '#fff', margin: 0 }}>
              Semua Tandon Air Hujan Berhasil Penuh!
            </h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '6px' }}>
              Kamu telah menguasai konsep kelipatan bilangan dengan sempurna untuk konservasi air sekolah.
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

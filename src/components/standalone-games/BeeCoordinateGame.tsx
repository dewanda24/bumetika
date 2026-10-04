import React, { useState } from 'react';
import { RotateCcw, CheckCircle2, ChevronRight, Compass } from 'lucide-react';
import confetti from 'canvas-confetti';
import { soundEffects } from '../../services/audioService';

interface BeeRound {
  targetCol: number; // 1 to 4
  targetRow: string; // A, B, C, D
  rowIdx: number;    // 0 to 3
  flowerName: string;
  context: string;
}

const BEE_ROUNDS: BeeRound[] = [
  { targetCol: 3, targetRow: 'B', rowIdx: 1, flowerName: 'Bunga Matahari Mekar', context: 'Lebah mencari nektar bunga matahari di petak (B, 3).' },
  { targetCol: 1, targetRow: 'C', rowIdx: 2, flowerName: 'Bunga Kembang Sepatu', context: 'Bantu lebah terbang ke petak (C, 1) untuk penyerbukan.' },
  { targetCol: 4, targetRow: 'A', rowIdx: 0, flowerName: 'Bunga Melati Putih', context: 'Arahkan lebah ke sudut pojok atas petak (A, 4).' },
  { targetCol: 2, targetRow: 'D', rowIdx: 3, flowerName: 'Bunga Lavender Ungu', context: 'Penyerbukan bunga lavender di koordinat (D, 2).' }
];

const ROWS = ['A', 'B', 'C', 'D'];
const COLS = [1, 2, 3, 4];

export const BeeCoordinateGame: React.FC = () => {
  const [roundIdx, setRoundIdx] = useState<number>(0);
  const [beePos, setBeePos] = useState<{ r: number; c: number }>({ r: 0, c: 0 });
  const [isSuccess, setIsSuccess] = useState<boolean>(false);
  const [wrongClick, setWrongClick] = useState<string | null>(null);
  const [isFinished, setIsFinished] = useState<boolean>(false);

  const round = BEE_ROUNDS[roundIdx];

  const handleCellClick = (rIdx: number, cIdx: number) => {
    soundEffects.playTap();
    setBeePos({ r: rIdx, c: cIdx });

    const selectedRow = ROWS[rIdx];
    const selectedCol = COLS[cIdx];

    if (selectedRow === round.targetRow && selectedCol === round.targetCol) {
      soundEffects.playSuccess();
      setIsSuccess(true);
      setWrongClick(null);
      confetti({ particleCount: 50, spread: 60, origin: { y: 0.6 } });
    } else {
      soundEffects.playError();
      setIsSuccess(false);
      setWrongClick(`Itu koordinat (${selectedRow}, ${selectedCol}). Cari (${round.targetRow}, ${round.targetCol})!`);
    }
  };

  const handleNext = () => {
    soundEffects.playTap();
    if (roundIdx < BEE_ROUNDS.length - 1) {
      setRoundIdx(prev => prev + 1);
      setIsSuccess(false);
      setWrongClick(null);
    } else {
      setIsFinished(true);
    }
  };

  const handleRestart = () => {
    soundEffects.playTap();
    setRoundIdx(0);
    setBeePos({ r: 0, c: 0 });
    setIsSuccess(false);
    setWrongClick(null);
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
      background: 'radial-gradient(circle at 50% 20%, rgba(202, 138, 4, 0.25) 0%, rgba(4, 22, 16, 0.95) 100%)'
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
            <span className="badge badge-gold">🐝 KOORDINAT PETAK KISI</span>
            <span className="badge badge-emerald">GAME NON-MISI</span>
          </div>
          <h2 style={{ fontSize: '1.4rem', color: '#fff', margin: '4px 0 0' }}>
            Jalur Lebah Penyerbuk Kebun
          </h2>
        </div>

        <div style={{
          background: 'rgba(253, 224, 71, 0.15)',
          border: '1px solid rgba(253, 224, 71, 0.3)',
          padding: '6px 14px',
          borderRadius: '12px',
          fontSize: '0.85rem',
          color: '#fde047',
          fontWeight: 700
        }}>
          Bunga {roundIdx + 1} / {BEE_ROUNDS.length}
        </div>
      </div>

      {!isFinished ? (
        <>
          {/* Mission Target */}
          <div style={{
            background: 'rgba(0,0,0,0.3)',
            borderRadius: '16px',
            padding: '14px 20px',
            textAlign: 'center'
          }}>
            <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>TARGET KOORDINAT PENYERBUKAN:</span>
            <div style={{ fontSize: '1.8rem', fontWeight: 900, color: '#fde047', margin: '2px 0' }}>
              ({round.targetRow}, {round.targetCol}) — {round.flowerName}
            </div>
            <span style={{ fontSize: '0.82rem', color: '#a7f3d0' }}>
              {round.context}
            </span>
          </div>

          {wrongClick && (
            <div style={{ background: 'rgba(244, 63, 94, 0.2)', border: '1px solid #f43f5e', borderRadius: '10px', padding: '8px 14px', color: '#fda4af', fontSize: '0.85rem', textAlign: 'center' }}>
              {wrongClick}
            </div>
          )}

          {/* Coordinate Grid Table */}
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            margin: '10px 0'
          }}>
            {/* Column labels header (1, 2, 3, 4) */}
            <div style={{ display: 'flex', gap: '8px', marginLeft: '36px', marginBottom: '6px' }}>
              {COLS.map(c => (
                <div key={c} style={{ width: '64px', textAlign: 'center', fontSize: '0.9rem', fontWeight: 800, color: '#38bdf8' }}>
                  Kolom {c}
                </div>
              ))}
            </div>

            {/* Grid rows with row labels (A, B, C, D) */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {ROWS.map((rName, rIdx) => (
                <div key={rName} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <div style={{ width: '28px', textAlign: 'center', fontSize: '1.1rem', fontWeight: 800, color: '#fde047' }}>
                    {rName}
                  </div>

                  <div style={{ display: 'flex', gap: '8px' }}>
                    {COLS.map((cName, cIdx) => {
                      const isTarget = rName === round.targetRow && cName === round.targetCol;
                      const hasBee = beePos.r === rIdx && beePos.c === cIdx;

                      return (
                        <button
                          key={`${rName}-${cName}`}
                          onClick={() => handleCellClick(rIdx, cIdx)}
                          style={{
                            width: '64px',
                            height: '64px',
                            borderRadius: '14px',
                            background: isSuccess && isTarget 
                              ? 'rgba(16, 185, 129, 0.3)' 
                              : hasBee 
                                ? 'rgba(253, 224, 71, 0.2)' 
                                : 'rgba(255,255,255,0.05)',
                            border: isSuccess && isTarget 
                              ? '2px solid #34d399' 
                              : '1.5px solid rgba(255,255,255,0.12)',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: '1.8rem',
                            cursor: 'pointer',
                            position: 'relative',
                            transition: 'all 0.15s ease'
                          }}
                        >
                          {isSuccess && isTarget ? '🌸' : (hasBee ? '🐝' : '🌱')}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Success Banner */}
          {isSuccess && (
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
                🎉 Lebah Berhasil Menemukan {round.flowerName} di ({round.targetRow}, {round.targetCol})!
              </span>
              <button onClick={handleNext} className="btn-primary" style={{ padding: '8px 18px', fontSize: '0.85rem', gap: '6px' }}>
                Bunga Selanjutnya <ChevronRight size={16} />
              </button>
            </div>
          )}
        </>
      ) : (
        <div style={{ padding: '36px 20px', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
          <div style={{ fontSize: '3.5rem' }}>🌸🐝</div>
          <div>
            <h3 style={{ fontSize: '1.5rem', color: '#fff', margin: 0 }}>
              Semua Bunga Kebun Berhasil Diserbuki!
            </h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '6px' }}>
              Kamu telah menguasai sistem koordinat petak kartesius dua dimensi dengan sempurna.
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

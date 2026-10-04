import React, { useState } from 'react';
import { RotateCcw, CheckCircle2, Sparkles, HelpCircle } from 'lucide-react';
import confetti from 'canvas-confetti';
import { soundEffects } from '../../services/audioService';

const ICONS = ['🌳', '💧', '☀️', '🍃'];
const NAMES = ['Pohon', 'Air', 'Matahari', 'Daun'];

// Initial puzzle with some blanks (0 means empty)
const INITIAL_GRID = [
  [1, 0, 3, 0],
  [0, 3, 0, 1],
  [0, 1, 0, 2],
  [2, 0, 1, 0]
];

const SOLUTION_GRID = [
  [1, 2, 3, 4],
  [4, 3, 2, 1],
  [3, 1, 4, 2],
  [2, 4, 1, 3]
];

export const EcoSudokuGame: React.FC = () => {
  const [grid, setGrid] = useState<number[][]>(INITIAL_GRID.map(row => [...row]));
  const [selectedCell, setSelectedCell] = useState<{ r: number; c: number } | null>(null);
  const [isSolved, setIsSolved] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string>('');

  const isInitialCell = (r: number, c: number) => INITIAL_GRID[r][c] !== 0;

  const handleCellClick = (r: number, c: number) => {
    soundEffects.playTap();
    if (isInitialCell(r, c)) return;
    setSelectedCell({ r, c });
    setErrorMsg('');
  };

  const handleSelectSymbol = (val: number) => {
    if (!selectedCell) return;
    soundEffects.playTap();

    const { r, c } = selectedCell;
    const newGrid = grid.map(row => [...row]);
    newGrid[r][c] = val;
    setGrid(newGrid);

    // Check if fully filled & correct
    let isFull = true;
    let isCorrect = true;

    for (let i = 0; i < 4; i++) {
      for (let j = 0; j < 4; j++) {
        if (newGrid[i][j] === 0) isFull = false;
        if (newGrid[i][j] !== SOLUTION_GRID[i][j]) isCorrect = false;
      }
    }

    if (isFull) {
      if (isCorrect) {
        setIsSolved(true);
        soundEffects.playSuccess();
        confetti({ particleCount: 70, spread: 60, origin: { y: 0.6 } });
      } else {
        soundEffects.playError();
        setErrorMsg('Ada simbol yang kembar di satu baris, kolom, atau kotak! Periksa kembali.');
      }
    }
  };

  const handleClearCell = () => {
    if (!selectedCell || isInitialCell(selectedCell.r, selectedCell.c)) return;
    soundEffects.playTap();
    const newGrid = grid.map(row => [...row]);
    newGrid[selectedCell.r][selectedCell.c] = 0;
    setGrid(newGrid);
  };

  const handleReset = () => {
    soundEffects.playTap();
    setGrid(INITIAL_GRID.map(row => [...row]));
    setSelectedCell(null);
    setIsSolved(false);
    setErrorMsg('');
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
      background: 'radial-gradient(circle at 50% 20%, rgba(16, 185, 129, 0.2) 0%, rgba(4, 22, 16, 0.95) 100%)'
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
            <span className="badge badge-emerald">🧩 LOGIKA SUDAH SUDOKU</span>
            <span className="badge badge-gold">GAME NON-MISI</span>
          </div>
          <h2 style={{ fontSize: '1.4rem', color: '#fff', margin: '4px 0 0' }}>
            Sudoku Hijau Mini 4×4
          </h2>
        </div>

        <button onClick={handleReset} className="btn-secondary" style={{ padding: '8px 14px', fontSize: '0.85rem', gap: '6px' }}>
          <RotateCcw size={15} /> Reset
        </button>
      </div>

      <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', margin: 0, textAlign: 'center' }}>
        Isi kotak kosong dengan simbol alam: 🌳 Pohon, 💧 Air, ☀️ Matahari, atau 🍃 Daun.
        Tiap baris, kolom, dan kotak 2×2 harus memuat 4 simbol berbeda tanpa kembar!
      </p>

      {errorMsg && (
        <div style={{ background: 'rgba(244, 63, 94, 0.2)', border: '1px solid #f43f5e', borderRadius: '10px', padding: '8px 14px', color: '#fda4af', fontSize: '0.82rem', textAlign: 'center' }}>
          {errorMsg}
        </div>
      )}

      {/* 4x4 Grid Visual */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(4, 1fr)',
        gap: '6px',
        maxWidth: '340px',
        margin: '10px auto',
        padding: '12px',
        background: 'rgba(0,0,0,0.4)',
        borderRadius: '20px',
        border: '2px solid rgba(52, 211, 153, 0.4)'
      }}>
        {grid.map((row, r) =>
          row.map((cellVal, c) => {
            const isInit = isInitialCell(r, c);
            const isSelected = selectedCell?.r === r && selectedCell?.c === c;

            // Border styling to mark 2x2 quadrants
            const borderBottom = r === 1 ? '3px solid #10b981' : '1px solid rgba(255,255,255,0.1)';
            const borderRight = c === 1 ? '3px solid #10b981' : '1px solid rgba(255,255,255,0.1)';

            return (
              <button
                key={`${r}-${c}`}
                onClick={() => handleCellClick(r, c)}
                style={{
                  height: '68px',
                  background: isSelected 
                    ? 'rgba(56, 189, 248, 0.3)' 
                    : isInit 
                      ? 'rgba(255,255,255,0.06)' 
                      : cellVal !== 0 
                        ? 'rgba(16, 185, 129, 0.15)' 
                        : 'rgba(0,0,0,0.2)',
                  border: isSelected ? '2px solid #38bdf8' : '1px solid rgba(255,255,255,0.1)',
                  borderBottom,
                  borderRight,
                  borderRadius: '10px',
                  fontSize: '2rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: isInit ? 'default' : 'pointer',
                  transition: 'all 0.15s ease'
                }}
              >
                {cellVal > 0 ? ICONS[cellVal - 1] : ''}
              </button>
            );
          })
        )}
      </div>

      {/* Symbol Selector Buttons */}
      {!isSolved ? (
        <div style={{
          background: 'rgba(0,0,0,0.3)',
          borderRadius: '16px',
          padding: '16px',
          textAlign: 'center'
        }}>
          <span style={{ fontSize: '0.8rem', color: 'var(--emerald-300)', fontWeight: 700, display: 'block', marginBottom: '10px' }}>
            {selectedCell ? 'PILIH SIMBOL UNTUK KOTAK TERPILIH:' : 'PILIH KOTAK KOSONG TERLEBIH DAHULU'}
          </span>

          <div style={{ display: 'flex', justifyContent: 'center', gap: '10px', flexWrap: 'wrap' }}>
            {[1, 2, 3, 4].map(val => (
              <button
                key={val}
                onClick={() => handleSelectSymbol(val)}
                disabled={!selectedCell}
                className="btn-secondary"
                style={{
                  padding: '10px 16px',
                  fontSize: '1.6rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  opacity: selectedCell ? 1 : 0.4
                }}
              >
                <span>{ICONS[val - 1]}</span>
                <span style={{ fontSize: '0.8rem', color: '#fff' }}>{NAMES[val - 1]}</span>
              </button>
            ))}

            <button
              onClick={handleClearCell}
              disabled={!selectedCell}
              className="btn-secondary"
              style={{ padding: '10px 14px', fontSize: '0.85rem', opacity: selectedCell ? 1 : 0.4 }}
            >
              Hapus
            </button>
          </div>
        </div>
      ) : (
        <div style={{ background: 'rgba(16, 185, 129, 0.25)', border: '2px solid #34d399', borderRadius: '16px', padding: '16px', textAlign: 'center' }}>
          <CheckCircle2 size={32} color="#34d399" style={{ margin: '0 auto 6px' }} />
          <h3 style={{ fontSize: '1.25rem', color: '#fff', margin: 0 }}>
            🎉 Luar Biasa! Sudoku Hijau Berhasil Tuntas!
          </h3>
          <p style={{ fontSize: '0.85rem', color: '#a7f3d0', margin: '4px 0 0' }}>
            Logika penalaran spasial dan deduksimu sangat tajam!
          </p>
        </div>
      )}
    </div>
  );
};

import React, { useState } from 'react';
import { Play, RotateCcw, CheckCircle2, ChevronRight, Trees, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';
import { soundEffects } from '../../services/audioService';

interface PatternRound {
  sequence: (number | string)[];
  missingIdx: number;
  correctAnswer: number;
  options: number[];
  ruleDescription: string;
  context: string;
}

const PATTERN_ROUNDS: PatternRound[] = [
  {
    sequence: [3, 6, 9, '?', 15],
    missingIdx: 3,
    correctAnswer: 12,
    options: [10, 12, 14],
    ruleDescription: 'Pola lompat 3 bibit (Kelipatan 3)',
    context: 'Jarak tanam bibit cabai di bedengan organik sekolah.'
  },
  {
    sequence: [10, 20, '?', 40, 50],
    missingIdx: 2,
    correctAnswer: 30,
    options: [25, 30, 35],
    ruleDescription: 'Pola kelipatan 10',
    context: 'Jumlah daun bibit trembesi yang dipantau tiap minggu.'
  },
  {
    sequence: [4, 8, 12, 16, '?'],
    missingIdx: 4,
    correctAnswer: 20,
    options: [18, 20, 24],
    ruleDescription: 'Pola tambah 4 bibit per baris',
    context: 'Formasi pot vertikal di dinding tanaman kantin.'
  },
  {
    sequence: [50, 45, '?', 35, 30],
    missingIdx: 2,
    correctAnswer: 40,
    options: [40, 42, 38],
    ruleDescription: 'Pola pengurangan 5 liter',
    context: 'Penghematan sisa air tandon saat penyiraman sore.'
  },
  {
    sequence: [2, 4, 8, '?', 32],
    missingIdx: 3,
    correctAnswer: 16,
    options: [12, 14, 16],
    ruleDescription: 'Pola penggandaan 2 kali lipat',
    context: 'Pertumbuhan bakteri pengurai kompos aerobik.'
  }
];

export const PlantPatternGame: React.FC = () => {
  const [roundIdx, setRoundIdx] = useState<number>(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [isAnswerCorrect, setIsAnswerCorrect] = useState<boolean | null>(null);
  const [score, setScore] = useState<number>(0);
  const [isCompleted, setIsCompleted] = useState<boolean>(false);

  const round = PATTERN_ROUNDS[roundIdx];

  const handleSelectOption = (num: number) => {
    if (isAnswerCorrect !== null) return;
    setSelectedAnswer(num);

    if (num === round.correctAnswer) {
      soundEffects.playSuccess();
      setIsAnswerCorrect(true);
      setScore(prev => prev + 20);
      confetti({ particleCount: 50, spread: 60, origin: { y: 0.6 } });
    } else {
      soundEffects.playError();
      setIsAnswerCorrect(false);
    }
  };

  const handleNext = () => {
    soundEffects.playTap();
    if (roundIdx < PATTERN_ROUNDS.length - 1) {
      setRoundIdx(prev => prev + 1);
      setSelectedAnswer(null);
      setIsAnswerCorrect(null);
    } else {
      setIsCompleted(true);
    }
  };

  const handleRestart = () => {
    soundEffects.playTap();
    setRoundIdx(0);
    setSelectedAnswer(null);
    setIsAnswerCorrect(null);
    setScore(0);
    setIsCompleted(false);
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
            <span className="badge badge-emerald">🌱 POLA BILANGAN</span>
            <span className="badge badge-gold">GAME NON-MISI</span>
          </div>
          <h2 style={{ fontSize: '1.4rem', color: '#fff', margin: '4px 0 0' }}>
            Tebak Pola Tanam Bibit
          </h2>
        </div>

        <div style={{
          background: 'rgba(52, 211, 153, 0.12)',
          border: '1px solid rgba(52, 211, 153, 0.3)',
          padding: '6px 14px',
          borderRadius: '12px',
          fontSize: '0.85rem',
          color: '#34d399',
          fontWeight: 700
        }}>
          Ronde {roundIdx + 1} / {PATTERN_ROUNDS.length} • Skor: {score}
        </div>
      </div>

      {!isCompleted ? (
        <>
          <div style={{
            background: 'rgba(255,255,255,0.04)',
            border: '1px solid var(--border-subtle)',
            borderRadius: '14px',
            padding: '12px 18px',
            textAlign: 'center'
          }}>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', margin: 0 }}>
              {round.context}
            </p>
          </div>

          {/* Plant Pots Sequence Visual */}
          <div style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'flex-end',
            gap: '12px',
            margin: '24px 0',
            flexWrap: 'wrap'
          }}>
            {round.sequence.map((val, idx) => {
              const isMissing = idx === round.missingIdx;
              const displayVal = isMissing && isAnswerCorrect ? round.correctAnswer : val;

              return (
                <div key={idx} style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '6px'
                }}>
                  <div style={{ fontSize: '2.5rem', animation: 'bounce 0.5s ease' }}>
                    {isMissing && !isAnswerCorrect ? '❓' : '🪴'}
                  </div>

                  <div style={{
                    width: '60px',
                    height: '60px',
                    borderRadius: '16px',
                    background: isMissing 
                      ? (isAnswerCorrect ? 'rgba(16, 185, 129, 0.3)' : 'rgba(253, 224, 71, 0.2)') 
                      : 'rgba(255,255,255,0.08)',
                    border: isMissing 
                      ? (isAnswerCorrect ? '2px solid #34d399' : '2px dashed #fde047') 
                      : '1.5px solid rgba(255,255,255,0.15)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '1.4rem',
                    fontWeight: 900,
                    color: isMissing ? (isAnswerCorrect ? '#34d399' : '#fde047') : '#fff',
                    boxShadow: '0 6px 14px rgba(0,0,0,0.3)'
                  }}>
                    {displayVal}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Feedback Message */}
          {isAnswerCorrect !== null && (
            <div style={{
              background: isAnswerCorrect ? 'rgba(16, 185, 129, 0.2)' : 'rgba(244, 63, 94, 0.2)',
              border: `1.5px solid ${isAnswerCorrect ? '#34d399' : '#f43f5e'}`,
              borderRadius: '14px',
              padding: '12px 16px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              animation: 'fadeIn 0.2s ease'
            }}>
              <div>
                <strong style={{ color: isAnswerCorrect ? '#34d399' : '#fca5a5', display: 'block' }}>
                  {isAnswerCorrect ? 'Benar Sekali!' : 'Kurang Tepat!'}
                </strong>
                <span style={{ fontSize: '0.85rem', color: '#fff' }}>
                  Aturan: {round.ruleDescription}
                </span>
              </div>

              {isAnswerCorrect ? (
                <button onClick={handleNext} className="btn-primary" style={{ padding: '8px 18px', fontSize: '0.85rem', gap: '6px' }}>
                  Lanjut <ChevronRight size={16} />
                </button>
              ) : (
                <button onClick={() => { setSelectedAnswer(null); setIsAnswerCorrect(null); }} className="btn-secondary" style={{ padding: '8px 14px', fontSize: '0.85rem' }}>
                  Coba Lagi
                </button>
              )}
            </div>
          )}

          {/* Options */}
          {isAnswerCorrect === null && (
            <div>
              <span style={{ fontSize: '0.8rem', color: 'var(--emerald-300)', fontWeight: 700, display: 'block', textAlign: 'center', marginBottom: '10px' }}>
                PILIH ANGKA YANG SESUAI POLA:
              </span>
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, 1fr)',
                gap: '12px',
                maxWidth: '420px',
                margin: '0 auto'
              }}>
                {round.options.map(opt => (
                  <button
                    key={opt}
                    onClick={() => handleSelectOption(opt)}
                    className="btn-secondary"
                    style={{
                      padding: '16px',
                      fontSize: '1.4rem',
                      fontWeight: 800,
                      justifyContent: 'center',
                      borderColor: 'rgba(56, 189, 248, 0.4)'
                    }}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          )}
        </>
      ) : (
        <div style={{ padding: '36px 20px', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
          <div style={{ fontSize: '3.5rem' }}>🏆</div>
          <div>
            <h3 style={{ fontSize: '1.5rem', color: '#fff', margin: 0 }}>
              Hebat! Semua Pola Tanam Berhasil Ditebak!
            </h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '6px' }}>
              Skor akhirmu: <strong>{score} Poin</strong>. Kamu adalah detektif pola bilangan yang handal!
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

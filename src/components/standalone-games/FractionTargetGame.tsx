import React, { useState } from 'react';
import { Target, RotateCcw, CheckCircle2, ChevronRight, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';
import { soundEffects } from '../../services/audioService';

interface FractionBubble {
  id: number;
  numerator: number;
  denominator: number;
  isEquivalent: boolean;
}

interface TargetRound {
  targetNumerator: number;
  targetDenominator: number;
  targetDecimal: number;
  bubbles: FractionBubble[];
  requiredPops: number; // number of correct bubbles needed
}

const ROUNDS: TargetRound[] = [
  {
    targetNumerator: 1,
    targetDenominator: 2,
    targetDecimal: 0.5,
    requiredPops: 3,
    bubbles: [
      { id: 1, numerator: 2, denominator: 4, isEquivalent: true },
      { id: 2, numerator: 1, denominator: 3, isEquivalent: false },
      { id: 3, numerator: 3, denominator: 6, isEquivalent: true },
      { id: 4, numerator: 2, denominator: 5, isEquivalent: false },
      { id: 5, numerator: 5, denominator: 10, isEquivalent: true },
      { id: 6, numerator: 3, denominator: 8, isEquivalent: false }
    ]
  },
  {
    targetNumerator: 1,
    targetDenominator: 3,
    targetDecimal: 1 / 3,
    requiredPops: 3,
    bubbles: [
      { id: 7, numerator: 2, denominator: 6, isEquivalent: true },
      { id: 8, numerator: 1, denominator: 4, isEquivalent: false },
      { id: 9, numerator: 3, denominator: 9, isEquivalent: true },
      { id: 10, numerator: 4, denominator: 10, isEquivalent: false },
      { id: 11, numerator: 4, denominator: 12, isEquivalent: true },
      { id: 12, numerator: 2, denominator: 8, isEquivalent: false }
    ]
  },
  {
    targetNumerator: 3,
    targetDenominator: 4,
    targetDecimal: 0.75,
    requiredPops: 3,
    bubbles: [
      { id: 13, numerator: 6, denominator: 8, isEquivalent: true },
      { id: 14, numerator: 2, denominator: 3, isEquivalent: false },
      { id: 15, numerator: 9, denominator: 12, isEquivalent: true },
      { id: 16, numerator: 5, denominator: 8, isEquivalent: false },
      { id: 17, numerator: 15, denominator: 20, isEquivalent: true },
      { id: 18, numerator: 7, denominator: 10, isEquivalent: false }
    ]
  }
];

export const FractionTargetGame: React.FC = () => {
  const [roundIdx, setRoundIdx] = useState<number>(0);
  const [poppedMap, setPoppedMap] = useState<Record<number, boolean>>({});
  const [correctPops, setCorrectPops] = useState<number>(0);
  const [feedback, setFeedback] = useState<string>('');
  const [isRoundWon, setIsRoundWon] = useState<boolean>(false);
  const [isFinished, setIsFinished] = useState<boolean>(false);

  const round = ROUNDS[roundIdx];

  const handlePop = (bubble: FractionBubble) => {
    if (poppedMap[bubble.id] || isRoundWon) return;

    setPoppedMap(prev => ({ ...prev, [bubble.id]: true }));

    if (bubble.isEquivalent) {
      soundEffects.playSuccess();
      const nextCorrect = correctPops + 1;
      setCorrectPops(nextCorrect);
      setFeedback(`Tepat! ${bubble.numerator}/${bubble.denominator} senilai dengan ${round.targetNumerator}/${round.targetDenominator}`);

      if (nextCorrect >= round.requiredPops) {
        setIsRoundWon(true);
        confetti({ particleCount: 60, spread: 60, origin: { y: 0.6 } });
      }
    } else {
      soundEffects.playError();
      setFeedback(`Kurang tepat! ${bubble.numerator}/${bubble.denominator} TIDAK senilai dengan ${round.targetNumerator}/${round.targetDenominator}`);
    }
  };

  const handleNextRound = () => {
    soundEffects.playTap();
    if (roundIdx < ROUNDS.length - 1) {
      setRoundIdx(prev => prev + 1);
      setPoppedMap({});
      setCorrectPops(0);
      setFeedback('');
      setIsRoundWon(false);
    } else {
      setIsFinished(true);
    }
  };

  const handleRestart = () => {
    soundEffects.playTap();
    setRoundIdx(0);
    setPoppedMap({});
    setCorrectPops(0);
    setFeedback('');
    setIsRoundWon(false);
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
      background: 'radial-gradient(circle at 50% 20%, rgba(234, 88, 12, 0.25) 0%, rgba(4, 22, 16, 0.95) 100%)'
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
            <span className="badge badge-gold">🎯 PECAHAN SENILAI</span>
            <span className="badge badge-emerald">GAME NON-MISI</span>
          </div>
          <h2 style={{ fontSize: '1.4rem', color: '#fff', margin: '4px 0 0' }}>
            Sasaran Gelembung Pecahan Senilai
          </h2>
        </div>

        <div style={{
          background: 'rgba(253, 186, 116, 0.15)',
          border: '1px solid rgba(253, 186, 116, 0.3)',
          padding: '6px 14px',
          borderRadius: '12px',
          fontSize: '0.85rem',
          color: '#fdba74',
          fontWeight: 700
        }}>
          Ronde {roundIdx + 1} / {ROUNDS.length}
        </div>
      </div>

      {!isFinished ? (
        <>
          {/* Target Banner */}
          <div style={{
            background: 'rgba(0,0,0,0.3)',
            borderRadius: '16px',
            padding: '16px',
            textAlign: 'center',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '16px'
          }}>
            <Target size={36} color="#fb923c" />
            <div>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>TARGET PECAHAN SENILAI:</span>
              <div style={{ fontSize: '2.2rem', fontWeight: 900, color: '#fff', lineHeight: 1 }}>
                {round.targetNumerator}/{round.targetDenominator}
              </div>
            </div>
            <div style={{ fontSize: '0.85rem', color: '#fed7aa', borderLeft: '1px solid rgba(255,255,255,0.1)', paddingLeft: '14px' }}>
              Letuskan <strong>3 gelembung</strong> yang senilai! ({correctPops}/3)
            </div>
          </div>

          {feedback && (
            <div style={{
              background: feedback.includes('Tepat!') ? 'rgba(16, 185, 129, 0.2)' : 'rgba(244, 63, 94, 0.2)',
              border: `1px solid ${feedback.includes('Tepat!') ? '#34d399' : '#f43f5e'}`,
              borderRadius: '12px',
              padding: '10px 16px',
              fontSize: '0.85rem',
              color: '#fff',
              textAlign: 'center'
            }}>
              {feedback}
            </div>
          )}

          {/* Bubbles Grid */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '14px',
            margin: '12px 0'
          }}>
            {round.bubbles.map(bubble => {
              const isPopped = poppedMap[bubble.id];
              const isCorrectPop = isPopped && bubble.isEquivalent;

              return (
                <button
                  key={bubble.id}
                  onClick={() => handlePop(bubble)}
                  disabled={isPopped}
                  style={{
                    height: '110px',
                    borderRadius: '50%',
                    background: isCorrectPop 
                      ? 'rgba(16, 185, 129, 0.3)' 
                      : isPopped 
                        ? 'rgba(244, 63, 94, 0.2)' 
                        : 'radial-gradient(circle at 35% 35%, rgba(251, 146, 60, 0.4), rgba(234, 88, 12, 0.15))',
                    border: isCorrectPop ? '2px solid #34d399' : isPopped ? '1px solid #f43f5e' : '2px solid rgba(251, 146, 60, 0.5)',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#fff',
                    cursor: isPopped ? 'default' : 'pointer',
                    opacity: isPopped && !bubble.isEquivalent ? 0.35 : 1,
                    boxShadow: isPopped ? 'none' : '0 8px 20px rgba(234, 88, 12, 0.25)',
                    transition: 'all 0.2s ease'
                  }}
                >
                  <span style={{ fontSize: '1.7rem', fontWeight: 900 }}>
                    {bubble.numerator}/{bubble.denominator}
                  </span>
                  <span style={{ fontSize: '0.72rem', opacity: 0.8 }}>
                    {isPopped ? (bubble.isEquivalent ? '✓ Senilai' : '✕ Beda') : 'Sentuh'}
                  </span>
                </button>
              );
            })}
          </div>

          {isRoundWon && (
            <div style={{
              background: 'rgba(16, 185, 129, 0.25)',
              border: '2px solid #34d399',
              borderRadius: '16px',
              padding: '14px 20px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center'
            }}>
              <span style={{ color: '#fff', fontWeight: 700, fontSize: '0.95rem' }}>
                🎉 Target {round.targetNumerator}/{round.targetDenominator} Berhasil Diselesaikan!
              </span>
              <button onClick={handleNextRound} className="btn-primary" style={{ padding: '8px 18px', fontSize: '0.85rem', gap: '6px' }}>
                Ronde Berikutnya <ChevronRight size={16} />
              </button>
            </div>
          )}
        </>
      ) : (
        <div style={{ padding: '36px 20px', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
          <div style={{ fontSize: '3.5rem' }}>🎯</div>
          <div>
            <h3 style={{ fontSize: '1.5rem', color: '#fff', margin: 0 }}>
              Semua Sasaran Pecahan Senilai Tuntas!
            </h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '6px' }}>
              Kamu telah menguasai pecahan senilai dan rasio formula bahan alami dengan hebat.
            </p>
          </div>
          <button onClick={handleRestart} className="btn-primary" style={{ padding: '12px 28px', fontSize: '1rem', gap: '8px' }}>
            <RotateCcw size={18} /> Main Lagi
          </button>
        </div>
      )}
    </div>
  );
};

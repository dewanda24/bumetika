import React, { useState } from 'react';
import { RotateCcw, CheckCircle2, ChevronRight, Compass } from 'lucide-react';
import confetti from 'canvas-confetti';
import { soundEffects } from '../../services/audioService';

interface ClockQuestion {
  timeStr: string;
  hourAngle: number;
  minuteAngle: number;
  angleDegrees: number;
  angleType: 'Lancip' | 'Siku-siku' | 'Tumpul' | 'Lurus';
  context: string;
  options: number[];
}

const CLOCK_QUESTIONS: ClockQuestion[] = [
  {
    timeStr: 'Pukul 03.00',
    hourAngle: 90,
    minuteAngle: 0,
    angleDegrees: 90,
    angleType: 'Siku-siku',
    context: 'Jam mematikan AC kelas untuk menghemat energi listrik harian.',
    options: [60, 90, 120]
  },
  {
    timeStr: 'Pukul 02.00',
    hourAngle: 60,
    minuteAngle: 0,
    angleDegrees: 60,
    angleType: 'Lancip',
    context: 'Jadwal penyiraman bibit sayur organik di kebun sekolah.',
    options: [45, 60, 75]
  },
  {
    timeStr: 'Pukul 04.00',
    hourAngle: 120,
    minuteAngle: 0,
    angleDegrees: 120,
    angleType: 'Tumpul',
    context: 'Jam penutupan keran tandon air utama sekolah.',
    options: [100, 120, 150]
  },
  {
    timeStr: 'Pukul 06.00',
    hourAngle: 180,
    minuteAngle: 0,
    angleDegrees: 180,
    angleType: 'Lurus',
    context: 'Pagi hari saat matahari mulai menyinari panel surya atap.',
    options: [150, 180, 210]
  },
  {
    timeStr: 'Pukul 01.00',
    hourAngle: 30,
    minuteAngle: 0,
    angleDegrees: 30,
    angleType: 'Lancip',
    context: 'Pemeriksaan rutin ventilasi udara segar perpustakaan.',
    options: [30, 45, 60]
  }
];

export const ClockAngleGame: React.FC = () => {
  const [qIdx, setQIdx] = useState<number>(0);
  const [selectedAngle, setSelectedAngle] = useState<number | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [score, setScore] = useState<number>(0);
  const [isFinished, setIsFinished] = useState<boolean>(false);

  const currentQ = CLOCK_QUESTIONS[qIdx];

  const handleSelectOption = (deg: number) => {
    if (isCorrect !== null) return;
    setSelectedAngle(deg);

    if (deg === currentQ.angleDegrees) {
      soundEffects.playSuccess();
      setIsCorrect(true);
      setScore(prev => prev + 20);
      confetti({ particleCount: 50, spread: 60, origin: { y: 0.6 } });
    } else {
      soundEffects.playError();
      setIsCorrect(false);
    }
  };

  const handleNext = () => {
    soundEffects.playTap();
    if (qIdx < CLOCK_QUESTIONS.length - 1) {
      setQIdx(prev => prev + 1);
      setSelectedAngle(null);
      setIsCorrect(null);
    } else {
      setIsFinished(true);
    }
  };

  const handleRestart = () => {
    soundEffects.playTap();
    setQIdx(0);
    setSelectedAngle(null);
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
      background: 'radial-gradient(circle at 50% 20%, rgba(37, 99, 235, 0.25) 0%, rgba(4, 22, 16, 0.95) 100%)'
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
            <span className="badge badge-sky">📐 PENGUKURAN SUDUT</span>
            <span className="badge badge-gold">GAME NON-MISI</span>
          </div>
          <h2 style={{ fontSize: '1.4rem', color: '#fff', margin: '4px 0 0' }}>
            Sudut Jam Hemat Energi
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
          Ronde {qIdx + 1} / {CLOCK_QUESTIONS.length}
        </div>
      </div>

      {!isFinished ? (
        <>
          <div style={{ textAlign: 'center', background: 'rgba(255,255,255,0.04)', padding: '12px', borderRadius: '12px' }}>
            <strong style={{ fontSize: '1.2rem', color: '#fff', display: 'block' }}>
              {currentQ.timeStr}
            </strong>
            <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
              {currentQ.context}
            </span>
          </div>

          {/* SVG Analog Clock Visual */}
          <div style={{ display: 'flex', justifyContent: 'center', margin: '14px 0' }}>
            <div style={{
              width: '200px',
              height: '200px',
              borderRadius: '50%',
              background: '#041610',
              border: '4px solid #38bdf8',
              boxShadow: '0 8px 24px rgba(56, 189, 248, 0.25)',
              position: 'relative',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              {/* Center point */}
              <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#38bdf8', zIndex: 10 }} />

              {/* 12, 3, 6, 9 markers */}
              <span style={{ position: 'absolute', top: '8px', color: '#a7f3d0', fontWeight: 700 }}>12</span>
              <span style={{ position: 'absolute', right: '12px', color: '#a7f3d0', fontWeight: 700 }}>3</span>
              <span style={{ position: 'absolute', bottom: '8px', color: '#a7f3d0', fontWeight: 700 }}>6</span>
              <span style={{ position: 'absolute', left: '12px', color: '#a7f3d0', fontWeight: 700 }}>9</span>

              {/* Minute Hand (points at 12 o'clock / 0 deg) */}
              <div style={{
                position: 'absolute',
                bottom: '100px',
                width: '4px',
                height: '70px',
                background: '#34d399',
                borderRadius: '2px',
                transformOrigin: 'bottom center',
                transform: `rotate(${currentQ.minuteAngle}deg)`,
                zIndex: 5
              }} />

              {/* Hour Hand */}
              <div style={{
                position: 'absolute',
                bottom: '100px',
                width: '6px',
                height: '50px',
                background: '#fde047',
                borderRadius: '3px',
                transformOrigin: 'bottom center',
                transform: `rotate(${currentQ.hourAngle}deg)`,
                zIndex: 6
              }} />
            </div>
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
                  {isCorrect ? 'Tepat Sekali!' : 'Belum Tepat!'}
                </strong>
                <span style={{ fontSize: '0.85rem', color: '#fff' }}>
                  Besar sudut: <strong>{currentQ.angleDegrees}° ({currentQ.angleType})</strong>
                </span>
              </div>

              {isCorrect ? (
                <button onClick={handleNext} className="btn-primary" style={{ padding: '8px 18px', fontSize: '0.85rem', gap: '6px' }}>
                  Lanjut <ChevronRight size={16} />
                </button>
              ) : (
                <button onClick={() => { setSelectedAngle(null); setIsCorrect(null); }} className="btn-secondary" style={{ padding: '8px 14px', fontSize: '0.85rem' }}>
                  Coba Lagi
                </button>
              )}
            </div>
          )}

          {/* Options */}
          {isCorrect === null && (
            <div>
              <span style={{ fontSize: '0.8rem', color: 'var(--emerald-300)', fontWeight: 700, display: 'block', textAlign: 'center', marginBottom: '8px' }}>
                BERAPA DERAJAT SUDUT TERKECIL ANTARA DUA JARUM JAM INI?
              </span>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px', maxWidth: '420px', margin: '0 auto' }}>
                {currentQ.options.map(deg => (
                  <button
                    key={deg}
                    onClick={() => handleSelectOption(deg)}
                    className="btn-secondary"
                    style={{ padding: '14px', fontSize: '1.3rem', fontWeight: 800, justifyContent: 'center' }}
                  >
                    {deg}°
                  </button>
                ))}
              </div>
            </div>
          )}
        </>
      ) : (
        <div style={{ padding: '36px 20px', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
          <div style={{ fontSize: '3.5rem' }}>🎯</div>
          <div>
            <h3 style={{ fontSize: '1.5rem', color: '#fff', margin: 0 }}>
              Hebat! Kamu Menguasai Sudut Derajat Jam!
            </h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '6px' }}>
              Skor: <strong>{score} Poin</strong>. Kamu siap membaca busur derajat dalam kehidupan nyata.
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

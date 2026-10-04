import React, { useState } from 'react';
import { RotateCcw, CheckCircle2, ChevronRight, Thermometer } from 'lucide-react';
import confetti from 'canvas-confetti';
import { soundEffects } from '../../services/audioService';

interface TempCase {
  placeName: string;
  tempPagi: number;
  tempSiang: number;
  diff: number;
  options: number[];
  story: string;
}

const CASES: TempCase[] = [
  {
    placeName: 'Halaman Beton Tanpa Pohon',
    tempPagi: 25,
    tempSiang: 36,
    diff: 11,
    options: [9, 11, 13],
    story: 'Lahan parkir semen tanpa peneduh pohon menyerap panas terik matahari.'
  },
  {
    placeName: 'Hutan Kota Bawah Pohon Rindang',
    tempPagi: 24,
    tempSiang: 29,
    diff: 5,
    options: [4, 5, 7],
    story: 'Kanal kanopi daun trembesi menahan panas matahari sehingga udara tetap sejuk.'
  },
  {
    placeName: 'Greenhouse Tanaman Organik',
    tempPagi: 22,
    tempSiang: 30,
    diff: 8,
    options: [6, 8, 10],
    story: 'Suhu stabil di dalam rumah kaca menjaga bibit cabai tumbuh optimal.'
  },
  {
    placeName: 'Atap Panel Surya Sekolah',
    tempPagi: 26,
    tempSiang: 38,
    diff: 12,
    options: [10, 12, 14],
    story: 'Permukaan panel surya memanas saat mengubah sinar matahari menjadi listrik.'
  },
  {
    placeName: 'Kolam Ikan & Kolam Resapan',
    tempPagi: 23,
    tempSiang: 27,
    diff: 4,
    options: [3, 4, 6],
    story: 'Kapasitas kalor air menjaga kolam tetap teduh bagi ekosistem ikan.'
  }
];

export const ClimateThermometerGame: React.FC = () => {
  const [caseIdx, setCaseIdx] = useState<number>(0);
  const [selectedDiff, setSelectedDiff] = useState<number | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [score, setScore] = useState<number>(0);
  const [isFinished, setIsFinished] = useState<boolean>(false);

  const currentCase = CASES[caseIdx];

  const handleSelect = (val: number) => {
    if (isCorrect !== null) return;
    setSelectedDiff(val);

    if (val === currentCase.diff) {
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
    if (caseIdx < CASES.length - 1) {
      setCaseIdx(prev => prev + 1);
      setSelectedDiff(null);
      setIsCorrect(null);
    } else {
      setIsFinished(true);
    }
  };

  const handleRestart = () => {
    soundEffects.playTap();
    setCaseIdx(0);
    setSelectedDiff(null);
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
      background: 'radial-gradient(circle at 50% 20%, rgba(220, 38, 38, 0.25) 0%, rgba(4, 22, 16, 0.95) 100%)'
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
            <span className="badge badge-sky">🌡️ SUHU & SELISIH</span>
            <span className="badge badge-gold">GAME NON-MISI</span>
          </div>
          <h2 style={{ fontSize: '1.4rem', color: '#fff', margin: '4px 0 0' }}>
            Termometer Cuaca & Suhu
          </h2>
        </div>

        <div style={{
          background: 'rgba(244, 63, 94, 0.15)',
          border: '1px solid rgba(244, 63, 94, 0.3)',
          padding: '6px 14px',
          borderRadius: '12px',
          fontSize: '0.85rem',
          color: '#fda4af',
          fontWeight: 700
        }}>
          Kasus {caseIdx + 1} / {CASES.length}
        </div>
      </div>

      {!isFinished ? (
        <>
          <div style={{
            background: 'rgba(255,255,255,0.04)',
            border: '1px solid var(--border-subtle)',
            borderRadius: '14px',
            padding: '12px 18px',
            textAlign: 'center'
          }}>
            <h4 style={{ fontSize: '1.1rem', color: '#fff', margin: '0 0 4px' }}>
              📍 Lokasi: {currentCase.placeName}
            </h4>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', margin: 0 }}>
              {currentCase.story}
            </p>
          </div>

          {/* Dual Thermometer Visual */}
          <div style={{
            display: 'flex',
            justifyContent: 'space-around',
            alignItems: 'center',
            margin: '16px 0'
          }}>
            {/* Thermometer 1: Pagi */}
            <div style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
              <span style={{ fontSize: '0.82rem', color: '#38bdf8', fontWeight: 700 }}>🌅 Pagi Hari (07.00)</span>
              <div style={{
                width: '36px',
                height: '140px',
                background: '#041610',
                border: '2px solid #38bdf8',
                borderRadius: '18px',
                padding: '4px',
                position: 'relative',
                display: 'flex',
                alignItems: 'flex-end',
                justifyContent: 'center'
              }}>
                <div style={{
                  width: '18px',
                  height: `${(currentCase.tempPagi / 50) * 100}%`,
                  background: 'linear-gradient(180deg, #38bdf8, #0284c7)',
                  borderRadius: '10px',
                  transition: 'height 0.5s ease'
                }} />
              </div>
              <strong style={{ fontSize: '1.3rem', color: '#fff' }}>{currentCase.tempPagi}°C</strong>
            </div>

            <div style={{ fontSize: '1.5rem', color: 'var(--text-dim)', fontWeight: 800 }}>→</div>

            {/* Thermometer 2: Siang */}
            <div style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
              <span style={{ fontSize: '0.82rem', color: '#f43f5e', fontWeight: 700 }}>☀️ Siang Hari (12.30)</span>
              <div style={{
                width: '36px',
                height: '140px',
                background: '#041610',
                border: '2px solid #f43f5e',
                borderRadius: '18px',
                padding: '4px',
                position: 'relative',
                display: 'flex',
                alignItems: 'flex-end',
                justifyContent: 'center'
              }}>
                <div style={{
                  width: '18px',
                  height: `${(currentCase.tempSiang / 50) * 100}%`,
                  background: 'linear-gradient(180deg, #f43f5e, #be123c)',
                  borderRadius: '10px',
                  transition: 'height 0.5s ease'
                }} />
              </div>
              <strong style={{ fontSize: '1.3rem', color: '#fff' }}>{currentCase.tempSiang}°C</strong>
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
                  {isCorrect ? 'Benar Sekali!' : 'Belum Tepat!'}
                </strong>
                <span style={{ fontSize: '0.85rem', color: '#fff' }}>
                  Kenaikan suhu: {currentCase.tempSiang}°C - {currentCase.tempPagi}°C = <strong>{currentCase.diff}°C</strong>
                </span>
              </div>

              {isCorrect ? (
                <button onClick={handleNext} className="btn-primary" style={{ padding: '8px 18px', fontSize: '0.85rem', gap: '6px' }}>
                  Lanjut <ChevronRight size={16} />
                </button>
              ) : (
                <button onClick={() => { setSelectedDiff(null); setIsCorrect(null); }} className="btn-secondary" style={{ padding: '8px 14px', fontSize: '0.85rem' }}>
                  Coba Lagi
                </button>
              )}
            </div>
          )}

          {/* Options */}
          {isCorrect === null && (
            <div>
              <span style={{ fontSize: '0.8rem', color: 'var(--emerald-300)', fontWeight: 700, display: 'block', textAlign: 'center', marginBottom: '8px' }}>
                BERAPA DERAJAT CELSIUS KENAIKAN SUHUNYA?
              </span>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px', maxWidth: '420px', margin: '0 auto' }}>
                {currentCase.options.map(val => (
                  <button
                    key={val}
                    onClick={() => handleSelect(val)}
                    className="btn-secondary"
                    style={{ padding: '14px', fontSize: '1.25rem', fontWeight: 800, justifyContent: 'center' }}
                  >
                    +{val}°C
                  </button>
                ))}
              </div>
            </div>
          )}
        </>
      ) : (
        <div style={{ padding: '36px 20px', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
          <div style={{ fontSize: '3.5rem' }}>🌡️</div>
          <div>
            <h3 style={{ fontSize: '1.5rem', color: '#fff', margin: 0 }}>
              Semua Kasus Suhu Iklim Berhasil Dianalisis!
            </h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '6px' }}>
              Skor: <strong>{score} Poin</strong>. Kamu memahami bagaimana pohon membantu mendinginkan suhu lingkungan sekolah.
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

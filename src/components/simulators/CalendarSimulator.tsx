import React, { useState } from 'react';
import { Calendar, CheckCircle2, RotateCcw, Sparkles, Droplets, Users, ArrowRight } from 'lucide-react';
import { soundEffects } from '../../services/audioService';

interface CalendarSimulatorProps {
  onValidated: (isValid: boolean) => void;
  config?: any;
}

interface CalendarTeamRound {
  teamName: string;
  teamIcon: string;
  plantA: { name: string; interval: number; color: string };
  plantB: { name: string; interval: number; color: string };
  targetKpk: number;
  description: string;
}

const TEAM_ROUNDS: CalendarTeamRound[] = [
  {
    teamName: 'Regu Trembesi',
    teamIcon: '🌳',
    plantA: { name: 'Bibit Cabai Rawit', interval: 2, color: '#38bdf8' },
    plantB: { name: 'Pohon Tomat Cherry', interval: 3, color: '#f59e0b' },
    targetKpk: 6,
    description: 'Cabai disiram setiap 2 hari sekali, Tomat setiap 3 hari sekali. Hari ke berapa air disiram bersamaan?'
  },
  {
    teamName: 'Regu Mahoni',
    teamIcon: '🌲',
    plantA: { name: 'Bedeng Kangkung', interval: 3, color: '#10b981' },
    plantB: { name: 'Bedeng Bayam Hijau', interval: 4, color: '#a855f7' },
    targetKpk: 12,
    description: 'Kangkung disiram tiap 3 hari, Bayam tiap 4 hari. Temukan tanggal temu pertama mereka!'
  },
  {
    teamName: 'Regu Beringin',
    teamIcon: '🌿',
    plantA: { name: 'Pohon Terong Ungu', interval: 4, color: '#c084fc' },
    plantB: { name: 'Bibit Jeruk Nipis', interval: 6, color: '#facc15' },
    targetKpk: 12,
    description: 'Terong butuh air tiap 4 hari, Jeruk tiap 6 hari. Di hari ke berapa penyiraman dilakukan serempak?'
  },
  {
    teamName: 'Regu Cemara',
    teamIcon: '🌱',
    plantA: { name: 'Bunga Lidah Buaya', interval: 5, color: '#34d399' },
    plantB: { name: 'Taman Bunga Mawar', interval: 10, color: '#f43f5e' },
    targetKpk: 10,
    description: 'Lidah buaya hemat air (5 hari), Mawar disiram tiap 10 hari. Kapan relawan menyiram keduanya bersama?'
  }
];

export const CalendarSimulator: React.FC<CalendarSimulatorProps> = ({ onValidated }) => {
  const [roundIdx, setRoundIdx] = useState<number>(0);
  const currentRound = TEAM_ROUNDS[roundIdx];

  const [userGuessKpk, setUserGuessKpk] = useState<number | ''>('');
  const [isAnswerCorrect, setIsAnswerCorrect] = useState<boolean | null>(null);

  const days = Array.from({ length: 30 }, (_, i) => i + 1);

  const handleVerifyKpk = () => {
    soundEffects.playTap();
    if (Number(userGuessKpk) === currentRound.targetKpk) {
      setIsAnswerCorrect(true);
      soundEffects.playSuccess();
      onValidated(true);
    } else {
      setIsAnswerCorrect(false);
      soundEffects.playError();
    }
  };

  const handleNextRound = () => {
    soundEffects.playTap();
    const next = (roundIdx + 1) % TEAM_ROUNDS.length;
    setRoundIdx(next);
    setUserGuessKpk('');
    setIsAnswerCorrect(null);
  };

  const handleReset = () => {
    soundEffects.playTap();
    setUserGuessKpk('');
    setIsAnswerCorrect(null);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      {/* 4 Teams Round Selector Tabs */}
      <div style={{
        display: 'flex',
        gap: '8px',
        background: 'rgba(0,0,0,0.3)',
        padding: '6px',
        borderRadius: '14px',
        border: '1px solid rgba(255,255,255,0.08)',
        overflowX: 'auto'
      }}>
        {TEAM_ROUNDS.map((rnd, idx) => {
          const isActive = idx === roundIdx;
          return (
            <button
              key={idx}
              onClick={() => {
                soundEffects.playTap();
                setRoundIdx(idx);
                setUserGuessKpk('');
                setIsAnswerCorrect(null);
              }}
              style={{
                flex: '1',
                minWidth: '150px',
                padding: '10px 14px',
                borderRadius: '10px',
                background: isActive ? 'linear-gradient(135deg, #0284c7, #0369a1)' : 'transparent',
                border: isActive ? '1px solid #38bdf8' : 'none',
                color: isActive ? '#fff' : 'var(--text-muted)',
                fontWeight: isActive ? 700 : 500,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                transition: 'all 0.2s ease'
              }}
            >
              <span>{rnd.teamIcon}</span>
              <span>{rnd.teamName}</span>
            </button>
          );
        })}
      </div>

      {/* Round Header / Scenario */}
      <div style={{
        background: 'rgba(2, 132, 199, 0.12)',
        padding: '20px',
        borderRadius: '16px',
        border: '1px solid rgba(56, 189, 248, 0.3)',
        display: 'flex',
        flexDirection: 'column',
        gap: '14px'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px' }}>
          <div>
            <span style={{ fontSize: '0.85rem', color: '#38bdf8', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.5px' }}>
              RONDE GILIRAN: {currentRound.teamName} {currentRound.teamIcon}
            </span>
            <h3 style={{ color: '#fff', fontSize: '1.35rem', marginTop: '2px' }}>
              Jadwal Siram: KPK Kelipatan ({currentRound.plantA.interval} & {currentRound.plantB.interval})
            </h3>
          </div>
          <div style={{ display: 'flex', gap: '8px' }}>
            <button
              onClick={handleReset}
              className="btn-secondary"
              style={{ padding: '8px 14px', fontSize: '0.85rem' }}
            >
              <RotateCcw size={16} /> Reset
            </button>
            <button
              onClick={handleNextRound}
              className="btn-primary"
              style={{ padding: '8px 16px', fontSize: '0.85rem' }}
            >
              Ronde Berikutnya <ArrowRight size={16} />
            </button>
          </div>
        </div>

        <p style={{ fontSize: '1.05rem', color: '#e2e8f0', lineHeight: 1.5 }}>
          {currentRound.description}
        </p>

        {/* Plant Interval Indicators */}
        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
          <div style={{
            background: 'rgba(56, 189, 248, 0.15)',
            border: `1.5px solid ${currentRound.plantA.color}`,
            borderRadius: '10px',
            padding: '8px 16px',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            color: '#fff',
            fontSize: '0.95rem'
          }}>
            <Droplets size={18} color={currentRound.plantA.color} />
            <strong>{currentRound.plantA.name}:</strong> Kelipatan {currentRound.plantA.interval} hari ({days.filter(d => d % currentRound.plantA.interval === 0).slice(0, 5).join(', ')}...)
          </div>

          <div style={{
            background: 'rgba(245, 158, 11, 0.15)',
            border: `1.5px solid ${currentRound.plantB.color}`,
            borderRadius: '10px',
            padding: '8px 16px',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            color: '#fff',
            fontSize: '0.95rem'
          }}>
            <Droplets size={18} color={currentRound.plantB.color} />
            <strong>{currentRound.plantB.name}:</strong> Kelipatan {currentRound.plantB.interval} hari ({days.filter(d => d % currentRound.plantB.interval === 0).slice(0, 5).join(', ')}...)
          </div>
        </div>
      </div>

      {/* 30-Day Interactive Calendar Grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(7, 1fr)',
        gap: '8px',
        background: 'rgba(0, 0, 0, 0.4)',
        padding: '16px',
        borderRadius: '16px',
        border: '1px solid var(--border-subtle)'
      }}>
        {['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'].map(dayName => (
          <div key={dayName} style={{ textAlign: 'center', color: 'var(--text-dim)', fontSize: '0.8rem', fontWeight: 700, paddingBottom: '4px' }}>
            {dayName}
          </div>
        ))}

        {days.map(d => {
          const isA = d % currentRound.plantA.interval === 0;
          const isB = d % currentRound.plantB.interval === 0;
          const isKpkMatch = isA && isB;
          const isFirstKpk = d === currentRound.targetKpk;

          return (
            <div
              key={d}
              onClick={() => soundEffects.playTap()}
              style={{
                height: '62px',
                borderRadius: '10px',
                background: isKpkMatch 
                  ? 'rgba(16, 185, 129, 0.35)' 
                  : isA 
                    ? 'rgba(56, 189, 248, 0.15)' 
                    : isB 
                      ? 'rgba(245, 158, 11, 0.15)' 
                      : 'rgba(255,255,255,0.03)',
                border: isFirstKpk 
                  ? '2.5px solid #34d399' 
                  : isKpkMatch 
                    ? '1.5px solid #10b981' 
                    : '1px solid rgba(255,255,255,0.06)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                padding: '6px 8px',
                cursor: 'pointer',
                position: 'relative'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '0.9rem', fontWeight: isKpkMatch ? 800 : 500, color: isKpkMatch ? '#6ee7b7' : '#fff' }}>
                  {d}
                </span>
                {isFirstKpk && (
                  <span style={{ fontSize: '0.75rem', color: '#fde047', fontWeight: 800 }}>★ KPK</span>
                )}
              </div>

              {/* Water Dots */}
              <div style={{ display: 'flex', gap: '4px' }}>
                {isA && <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: currentRound.plantA.color }} />}
                {isB && <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: currentRound.plantB.color }} />}
              </div>
            </div>
          );
        })}
      </div>

      {/* Answer Input & Verification Section */}
      <div style={{
        background: 'rgba(15, 23, 42, 0.6)',
        border: '1.5px solid var(--border-subtle)',
        borderRadius: '16px',
        padding: '20px',
        display: 'flex',
        flexDirection: 'column',
        gap: '14px'
      }}>
        <h4 style={{ color: '#fff', fontSize: '1.15rem' }}>
          Tantangan Operator IFP {currentRound.teamName}:
        </h4>
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px', flexWrap: 'wrap' }}>
          <label style={{ fontSize: '1.05rem', color: '#cbd5e1' }}>
            KPK dari {currentRound.plantA.interval} dan {currentRound.plantB.interval} adalah Hari Ke-:
          </label>
          <input
            type="number"
            value={userGuessKpk}
            onChange={(e) => setUserGuessKpk(e.target.value === '' ? '' : Number(e.target.value))}
            placeholder="Ketik angka..."
            style={{
              width: '140px',
              padding: '10px 14px',
              fontSize: '1.2rem',
              fontWeight: 700,
              textAlign: 'center',
              borderRadius: '10px',
              border: '2px solid #38bdf8',
              background: '#041610',
              color: '#fff'
            }}
          />
          <button
            onClick={handleVerifyKpk}
            disabled={userGuessKpk === ''}
            className="btn-primary"
            style={{ padding: '12px 24px', fontSize: '1.05rem' }}
          >
            Kunci & Periksa Jawaban
          </button>
        </div>

        {/* Feedback Message */}
        {isAnswerCorrect === true && (
          <div style={{
            background: 'rgba(16, 185, 129, 0.2)',
            border: '2px solid #10b981',
            borderRadius: '12px',
            padding: '14px 18px',
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            color: '#6ee7b7',
            fontSize: '1.1rem'
          }}>
            <Sparkles size={24} color="#fde047" />
            <div>
              <strong>Hebat Sekali, {currentRound.teamName}!</strong> KPK dari {currentRound.plantA.interval} dan {currentRound.plantB.interval} benar adalah <strong>{currentRound.targetKpk}</strong>. Kedua tanaman disiram serempak pada Hari ke-{currentRound.targetKpk}!
            </div>
          </div>
        )}

        {isAnswerCorrect === false && (
          <div style={{
            background: 'rgba(239, 68, 68, 0.2)',
            border: '2px solid #ef4444',
            borderRadius: '12px',
            padding: '14px 18px',
            color: '#fca5a5',
            fontSize: '1.05rem'
          }}>
            ❌ <strong>Belum tepat:</strong> Cek kembali kalender di atas. Cari hari terkecil yang memiliki kedua titik warna bersamaan!
          </div>
        )}
      </div>
    </div>
  );
};

import React, { useState } from 'react';
import { ShieldCheck, Ruler, CheckCircle2, RotateCcw, Sparkles, ArrowRight } from 'lucide-react';
import { soundEffects } from '../../services/audioService';

interface GardenBuilderProps {
  onValidated: (isValid: boolean) => void;
  config?: any;
}

interface GardenTeamRound {
  teamName: string;
  teamIcon: string;
  plotName: string;
  targetLength: number;
  targetWidth: number;
  expectedPerimeter: number;
  expectedBamboo: number; // 4 bilah per meter
}

const GARDEN_ROUNDS: GardenTeamRound[] = [
  {
    teamName: 'Regu Trembesi',
    teamIcon: '🌳',
    plotName: 'Kebun Sayur Organik',
    targetLength: 8,
    targetWidth: 5,
    expectedPerimeter: 26,
    expectedBamboo: 104
  },
  {
    teamName: 'Regu Mahoni',
    teamIcon: '🌲',
    plotName: 'Taman Tanaman Obat Keluarga (TOGA)',
    targetLength: 10,
    targetWidth: 4,
    expectedPerimeter: 28,
    expectedBamboo: 112
  },
  {
    teamName: 'Regu Beringin',
    teamIcon: '🌿',
    plotName: 'Area Rumah Bibit Hidroponik',
    targetLength: 7,
    targetWidth: 6,
    expectedPerimeter: 26,
    expectedBamboo: 104
  },
  {
    teamName: 'Regu Cemara',
    teamIcon: '🌱',
    plotName: 'Taman Bunga Ramah Kupu-Kupu & Lebah',
    targetLength: 12,
    targetWidth: 3,
    expectedPerimeter: 30,
    expectedBamboo: 120
  }
];

export const GardenBuilder: React.FC<GardenBuilderProps> = ({ onValidated }) => {
  const [roundIdx, setRoundIdx] = useState<number>(0);
  const currentRound = GARDEN_ROUNDS[roundIdx];

  const [lengthM, setLengthM] = useState<number>(currentRound.targetLength);
  const [widthM, setWidthM] = useState<number>(currentRound.targetWidth);
  const [guessPerimeter, setGuessPerimeter] = useState<number | ''>('');
  const [isAnswerCorrect, setIsAnswerCorrect] = useState<boolean | null>(null);

  const perimeter = 2 * (lengthM + widthM);
  const bambooCount = perimeter * 4;

  const handleVerify = () => {
    soundEffects.playTap();
    if (Number(guessPerimeter) === currentRound.expectedPerimeter) {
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
    const next = (roundIdx + 1) % GARDEN_ROUNDS.length;
    setRoundIdx(next);
    setLengthM(GARDEN_ROUNDS[next].targetLength);
    setWidthM(GARDEN_ROUNDS[next].targetWidth);
    setGuessPerimeter('');
    setIsAnswerCorrect(null);
  };

  const handleReset = () => {
    soundEffects.playTap();
    setLengthM(currentRound.targetLength);
    setWidthM(currentRound.targetWidth);
    setGuessPerimeter('');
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
        {GARDEN_ROUNDS.map((rnd, idx) => {
          const isActive = idx === roundIdx;
          return (
            <button
              key={idx}
              onClick={() => {
                soundEffects.playTap();
                setRoundIdx(idx);
                setLengthM(rnd.targetLength);
                setWidthM(rnd.targetWidth);
                setGuessPerimeter('');
                setIsAnswerCorrect(null);
              }}
              style={{
                flex: '1',
                minWidth: '150px',
                padding: '10px 14px',
                borderRadius: '10px',
                background: isActive ? 'linear-gradient(135deg, #10b981, #059669)' : 'transparent',
                border: isActive ? '1px solid #34d399' : 'none',
                color: isActive ? '#fff' : 'var(--text-muted)',
                fontWeight: isActive ? 700 : 500,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px'
              }}
            >
              <span>{rnd.teamIcon}</span>
              <span>{rnd.teamName}</span>
            </button>
          );
        })}
      </div>

      {/* Header Info */}
      <div style={{
        background: 'rgba(16, 185, 129, 0.12)',
        padding: '20px',
        borderRadius: '16px',
        border: '1px solid rgba(52, 211, 153, 0.3)',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '12px'
      }}>
        <div>
          <span style={{ fontSize: '0.85rem', color: '#6ee7b7', fontWeight: 700, textTransform: 'uppercase' }}>
            GILIRAN ARSITEK KEBUN: {currentRound.teamName} {currentRound.teamIcon}
          </span>
          <h3 style={{ color: '#fff', fontSize: '1.35rem', marginTop: '2px' }}>
            {currentRound.plotName} (p = {currentRound.targetLength}m, l = {currentRound.targetWidth}m)
          </h3>
        </div>
        <div style={{ display: 'flex', gap: '8px' }}>
          <button onClick={handleReset} className="btn-secondary" style={{ padding: '8px 14px', fontSize: '0.85rem' }}>
            <RotateCcw size={16} /> Reset
          </button>
          <button onClick={handleNextRound} className="btn-primary" style={{ padding: '8px 16px', fontSize: '0.85rem' }}>
            Ronde Berikutnya <ArrowRight size={16} />
          </button>
        </div>
      </div>

      {/* Interactive Visual Blueprint Canvas */}
      <div style={{
        background: 'rgba(0,0,0,0.4)',
        padding: '28px',
        borderRadius: '16px',
        border: '1px solid var(--border-subtle)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '20px'
      }}>
        {/* Dynamic SVG Blueprint */}
        <svg width="100%" height="220" viewBox="0 0 500 220" style={{ maxWidth: '600px' }}>
          <defs>
            <pattern id="gridPattern" width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(52, 211, 153, 0.1)" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="500" height="220" fill="url(#gridPattern)" rx="12" />

          {/* Garden Plot Rectangle */}
          <rect
            x={100}
            y={35}
            width={currentRound.targetLength * 25}
            height={currentRound.targetWidth * 25}
            fill="rgba(16, 185, 129, 0.25)"
            stroke="#10b981"
            strokeWidth="3"
            strokeDasharray="6 3"
            rx="8"
          />

          {/* Dimension Labels */}
          {/* Top side (length) */}
          <text x={100 + (currentRound.targetLength * 25) / 2} y={25} fill="#6ee7b7" fontSize="14" fontWeight="bold" textAnchor="middle">
            Panjang = {currentRound.targetLength} Meter
          </text>
          {/* Right side (width) */}
          <text x={115 + (currentRound.targetLength * 25)} y={35 + (currentRound.targetWidth * 25) / 2} fill="#6ee7b7" fontSize="14" fontWeight="bold">
            Lebar = {currentRound.targetWidth} M
          </text>
          {/* Bottom side (length) */}
          <text x={100 + (currentRound.targetLength * 25) / 2} y={55 + (currentRound.targetWidth * 25)} fill="#94a3b8" fontSize="12" textAnchor="middle">
            {currentRound.targetLength} Meter
          </text>
          {/* Left side (width) */}
          <text x={85} y={35 + (currentRound.targetWidth * 25) / 2} fill="#94a3b8" fontSize="12" textAnchor="end">
            {currentRound.targetWidth} M
          </text>
        </svg>

        {/* Formula Explainer */}
        <div style={{
          background: 'rgba(255,255,255,0.04)',
          padding: '14px 20px',
          borderRadius: '12px',
          border: '1px solid rgba(255,255,255,0.1)',
          display: 'flex',
          gap: '20px',
          alignItems: 'center',
          flexWrap: 'wrap',
          justifyContent: 'center'
        }}>
          <span style={{ fontSize: '1.05rem', color: '#fff' }}>
            Rumus Keliling Persegi Panjang: <strong>K = 2 × (p + l)</strong>
          </span>
          <span style={{ color: 'var(--text-muted)' }}>|</span>
          <span style={{ fontSize: '0.95rem', color: '#cbd5e1' }}>
            Pagar Bambu: <strong>4 Bilah per 1 Meter Keliling</strong>
          </span>
        </div>
      </div>

      {/* Operator Answer Form */}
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
            Berapa Keliling Kebun ({currentRound.targetLength}m &times; {currentRound.targetWidth}m) dalam Meter?
          </label>
          <input
            type="number"
            value={guessPerimeter}
            onChange={(e) => setGuessPerimeter(e.target.value === '' ? '' : Number(e.target.value))}
            placeholder="Keliling (m)..."
            style={{
              width: '150px',
              padding: '10px 14px',
              fontSize: '1.2rem',
              fontWeight: 700,
              textAlign: 'center',
              borderRadius: '10px',
              border: '2px solid #10b981',
              background: '#041610',
              color: '#fff'
            }}
          />
          <button
            onClick={handleVerify}
            disabled={guessPerimeter === ''}
            className="btn-primary"
            style={{ padding: '12px 24px', fontSize: '1.05rem' }}
          >
            Kunci & Cek Keliling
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
              <strong>Tepat Sekali, {currentRound.teamName}!</strong> Keliling kebun adalah 2 &times; ({currentRound.targetLength} + {currentRound.targetWidth}) = <strong>{currentRound.expectedPerimeter} Meter</strong>. Kebutuhan pagar bambu = {currentRound.expectedPerimeter} &times; 4 = <strong>{currentRound.expectedBamboo} Bilah Bambu</strong>!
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
            ❌ <strong>Belum tepat:</strong> Ingat rumusnya: Jumlahkan panjang dan lebar terlebih dahulu ({currentRound.targetLength} + {currentRound.targetWidth}), kemudian kalikan 2!
          </div>
        )}
      </div>
    </div>
  );
};

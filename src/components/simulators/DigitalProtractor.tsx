import React, { useState } from 'react';
import { Compass, Droplets, CheckCircle2, RotateCcw, AlertTriangle, Play, Sparkles, ArrowRight } from 'lucide-react';
import { soundEffects } from '../../services/audioService';

interface DigitalProtractorProps {
  onValidated: (isValid: boolean) => void;
  config?: any;
}

interface AngleTeamRound {
  teamName: string;
  teamIcon: string;
  systemName: string;
  minAngle: number;
  maxAngle: number;
  description: string;
}

const ANGLE_ROUNDS: AngleTeamRound[] = [
  {
    teamName: 'Regu Trembesi',
    teamIcon: '🌳',
    systemName: 'Talang Air Atap Kelas V',
    minAngle: 15,
    maxAngle: 25,
    description: 'Atur sudut kemiringan talang antara 15° - 25° agar air hujan mengalir lancar ke bak tampungan tanpa meluap!'
  },
  {
    teamName: 'Regu Mahoni',
    teamIcon: '🌲',
    systemName: 'Pipa Limpasan Sumur Resapan',
    minAngle: 20,
    maxAngle: 30,
    description: 'Pipa resapan butuh sudut 20° - 30° agar pasir dan daun tidak menyumbat saringan air.'
  },
  {
    teamName: 'Regu Beringin',
    teamIcon: '🌿',
    systemName: 'Parit Aliran Kebun Hidroponik',
    minAngle: 25,
    maxAngle: 35,
    description: 'Aliran hidroponik butuh kecepatan konstan pada sudut 25° - 35° untuk menyuplai nutrisi akar sayur.'
  },
  {
    teamName: 'Regu Cemara',
    teamIcon: '🌱',
    systemName: 'Saluran Filtrasi Arang & Pasir Silika',
    minAngle: 30,
    maxAngle: 40,
    description: 'Zona filtrasi butuh kemiringan 30° - 40° agar air tersaring merata melewati lapisan batu zeolit.'
  }
];

export const DigitalProtractor: React.FC<DigitalProtractorProps> = ({ onValidated }) => {
  const [roundIdx, setRoundIdx] = useState<number>(0);
  const currentRound = ANGLE_ROUNDS[roundIdx];

  const [angleDeg, setAngleDeg] = useState<number>(20);
  const [isSimulatingRain, setIsSimulatingRain] = useState<boolean>(false);
  const [simulationResult, setSimulationResult] = useState<'success' | 'overflow' | 'splash' | null>(null);

  const isAngleIdeal = angleDeg >= currentRound.minAngle && angleDeg <= currentRound.maxAngle;

  let angleClassification = 'Sudut Lancip (< 90°)';
  if (angleDeg === 90) angleClassification = 'Sudut Siku-Siku (= 90°)';
  else if (angleDeg > 90) angleClassification = 'Sudut Tumpul (> 90°)';

  const handleAngleChange = (newVal: number) => {
    soundEffects.playTap();
    setAngleDeg(newVal);
    setSimulationResult(null);
  };

  const runRainSimulation = () => {
    soundEffects.playTap();
    setIsSimulatingRain(true);
    setSimulationResult(null);

    setTimeout(() => {
      setIsSimulatingRain(false);
      if (angleDeg < currentRound.minAngle) {
        setSimulationResult('overflow');
        soundEffects.playError();
        onValidated(false);
      } else if (angleDeg > currentRound.maxAngle + 20) {
        setSimulationResult('splash');
        soundEffects.playError();
        onValidated(false);
      } else if (isAngleIdeal) {
        setSimulationResult('success');
        soundEffects.playSuccess();
        onValidated(true);
      } else {
        setSimulationResult('splash');
        soundEffects.playError();
        onValidated(false);
      }
    }, 1000);
  };

  const handleNextRound = () => {
    soundEffects.playTap();
    const next = (roundIdx + 1) % ANGLE_ROUNDS.length;
    setRoundIdx(next);
    setAngleDeg(20);
    setSimulationResult(null);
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
        {ANGLE_ROUNDS.map((rnd, idx) => {
          const isActive = idx === roundIdx;
          return (
            <button
              key={idx}
              onClick={() => {
                soundEffects.playTap();
                setRoundIdx(idx);
                setAngleDeg(20);
                setSimulationResult(null);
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
        background: 'rgba(2, 132, 199, 0.12)',
        padding: '20px',
        borderRadius: '16px',
        border: '1px solid rgba(56, 189, 248, 0.3)',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '12px'
      }}>
        <div>
          <span style={{ fontSize: '0.85rem', color: '#38bdf8', fontWeight: 700, textTransform: 'uppercase' }}>
            GILIRAN IFP: {currentRound.teamName} {currentRound.teamIcon}
          </span>
          <h3 style={{ color: '#fff', fontSize: '1.35rem', marginTop: '2px' }}>
            {currentRound.systemName} (Target: {currentRound.minAngle}° - {currentRound.maxAngle}°)
          </h3>
          <p style={{ fontSize: '0.95rem', color: 'var(--text-muted)' }}>
            Jenis Sudut: <strong style={{ color: '#fff' }}>{angleClassification}</strong>
          </p>
        </div>

        <button onClick={handleNextRound} className="btn-primary" style={{ padding: '8px 16px', fontSize: '0.85rem' }}>
          Ronde Berikutnya <ArrowRight size={16} />
        </button>
      </div>

      <p style={{ fontSize: '1.05rem', color: '#cbd5e1' }}>
        {currentRound.description} Geser busur derajat digital lalu uji alirannya!
      </p>

      {/* Dynamic Digital Protractor & Water Stream Animation Canvas */}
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
        <svg width="100%" height="220" viewBox="0 0 500 220" style={{ maxWidth: '600px' }}>
          {/* Semicircle protractor guide */}
          <path d="M 50 190 A 150 150 0 0 1 350 190 Z" fill="rgba(56, 189, 248, 0.05)" stroke="rgba(56, 189, 248, 0.3)" strokeWidth="2" />
          <line x1="200" y1="190" x2="350" y2="190" stroke="#94a3b8" strokeWidth="2" />
          
          {/* Target Angle Green Arc */}
          {/* Pipe Gutter Ray */}
          <line
            x1="200"
            y1="190"
            x2={200 + 170 * Math.cos((180 - angleDeg) * (Math.PI / 180))}
            y2={190 - 170 * Math.sin((180 - angleDeg) * (Math.PI / 180))}
            stroke={isAngleIdeal ? '#10b981' : '#38bdf8'}
            strokeWidth="8"
            strokeLinecap="round"
          />

          {/* Center Point */}
          <circle cx="200" cy="190" r="6" fill="#38bdf8" />

          {/* Angle Text Badge */}
          <text x="200" y="160" fill="#fde047" fontSize="22" fontWeight="bold" textAnchor="middle">
            {angleDeg}°
          </text>
        </svg>

        {/* Angle Slider Controls */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px', width: '100%', maxWidth: '600px' }}>
          <span style={{ fontSize: '1.1rem', color: '#94a3b8' }}>0°</span>
          <input
            type="range"
            min={0}
            max={90}
            value={angleDeg}
            onChange={(e) => handleAngleChange(Number(e.target.value))}
            style={{ flex: '1', accentColor: isAngleIdeal ? '#10b981' : '#38bdf8', height: '10px' }}
          />
          <span style={{ fontSize: '1.1rem', color: '#94a3b8' }}>90° (Tegak)</span>
        </div>

        {/* Rain Simulation Trigger Button */}
        <button
          onClick={runRainSimulation}
          disabled={isSimulatingRain}
          className="btn-primary"
          style={{ padding: '14px 28px', fontSize: '1.1rem' }}
        >
          {isSimulatingRain ? '🌊 Mengalirkan Air Hujan...' : <><Play size={20} /> Uji Aliran Air Hujan</>}
        </button>

        {/* Simulation Feedback */}
        {simulationResult === 'success' && (
          <div style={{ background: 'rgba(16, 185, 129, 0.2)', border: '2px solid #10b981', padding: '14px 20px', borderRadius: '12px', color: '#6ee7b7', fontSize: '1.1rem' }}>
            <Sparkles size={22} color="#fde047" style={{ display: 'inline', marginRight: '8px' }} />
            <strong>Sempurna, {currentRound.teamName}!</strong> Sudut {angleDeg}° membuat air hujan mengalir deras dengan aman tanpa tumpah atau menggenang!
          </div>
        )}

        {simulationResult === 'overflow' && (
          <div style={{ background: 'rgba(239, 68, 68, 0.2)', border: '2px solid #ef4444', padding: '14px 20px', borderRadius: '12px', color: '#fca5a5', fontSize: '1.05rem' }}>
            ⚠️ <strong>Talang Terlalu Datar ({angleDeg}°):</strong> Air tertahan dan meluap membanjiri atap! Naikkan sudut kemiringannya!
          </div>
        )}

        {simulationResult === 'splash' && (
          <div style={{ background: 'rgba(245, 158, 11, 0.2)', border: '2px solid #f59e0b', padding: '14px 20px', borderRadius: '12px', color: '#fde047', fontSize: '1.05rem' }}>
            ⚠️ <strong>Talang Terlalu Curam ({angleDeg}°):</strong> Air meluncur terlalu kencang dan menciprat keluar bak tampungan! Turunkan sudutnya!
          </div>
        )}
      </div>
    </div>
  );
};

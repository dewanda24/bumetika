import React, { useState } from 'react';
import { Beaker, CheckCircle2, RotateCcw, Sparkles, Scale, ArrowRight } from 'lucide-react';
import { soundEffects } from '../../services/audioService';

interface FractionLabProps {
  onValidated: (isValid: boolean) => void;
  config?: any;
}

interface FractionTeamRound {
  teamName: string;
  teamIcon: string;
  title: string;
  scaleFactor: number;
  totalParts: number;
  targetMolase: number;
  targetBuah: number;
  targetAir: number;
  description: string;
}

const FRACTION_ROUNDS: FractionTeamRound[] = [
  {
    teamName: 'Regu Trembesi',
    teamIcon: '🌳',
    title: 'Batch Botol 1 Liter (14 Bagian)',
    scaleFactor: 1,
    totalParts: 14,
    targetMolase: 1,
    targetBuah: 3,
    targetAir: 10,
    description: 'Rasio baku eco-enzyme adalah 1 : 3 : 10. Pecahan molase = 1/14, kulit buah = 3/14, air = 10/14.'
  },
  {
    teamName: 'Regu Mahoni',
    teamIcon: '🌲',
    title: 'Batch Jeriken 2 Liter (Pecahan Senilai 28 Bagian)',
    scaleFactor: 2,
    totalParts: 28,
    targetMolase: 2,
    targetBuah: 6,
    targetAir: 20,
    description: 'Pecahan Senilai (x2): 1/14 menjadi 2/28 molase, 3/14 menjadi 6/28 buah, dan 10/14 menjadi 20/28 air!'
  },
  {
    teamName: 'Regu Beringin',
    teamIcon: '🌿',
    title: 'Batch Ember 42 Bagian (Pecahan Senilai 3x)',
    scaleFactor: 3,
    totalParts: 42,
    targetMolase: 3,
    targetBuah: 9,
    targetAir: 30,
    description: 'Pecahan Senilai (x3): Siapkan 3 bagian molase, 9 bagian kulit buah, dan 30 bagian air bersih.'
  },
  {
    teamName: 'Regu Cemara',
    teamIcon: '🌱',
    title: 'Batch Tabung Jumbo 56 Bagian (Pecahan Senilai 4x)',
    scaleFactor: 4,
    totalParts: 56,
    targetMolase: 4,
    targetBuah: 12,
    targetAir: 40,
    description: 'Pecahan Senilai (x4): Gandakan takaran 4 kali lipat untuk mengisi drum pupuk organik sekolah!'
  }
];

export const FractionLab: React.FC<FractionLabProps> = ({ onValidated }) => {
  const [roundIdx, setRoundIdx] = useState<number>(0);
  const currentRound = FRACTION_ROUNDS[roundIdx];

  const [activeIngredient, setActiveIngredient] = useState<'molase' | 'buah' | 'air'>('molase');
  const [filledParts, setFilledParts] = useState<{ molase: number; buah: number; air: number }>({
    molase: 0,
    buah: 0,
    air: 0
  });

  const totalFilled = filledParts.molase + filledParts.buah + filledParts.air;
  const isFormulationComplete =
    filledParts.molase === currentRound.targetMolase &&
    filledParts.buah === currentRound.targetBuah &&
    filledParts.air === currentRound.targetAir;

  const handleAddUnit = (ingredient: 'molase' | 'buah' | 'air') => {
    soundEffects.playTap();
    if (totalFilled >= currentRound.totalParts) return;

    setFilledParts(prev => {
      const next = { ...prev, [ingredient]: prev[ingredient] + 1 };
      if (
        next.molase === currentRound.targetMolase &&
        next.buah === currentRound.targetBuah &&
        next.air === currentRound.targetAir
      ) {
        soundEffects.playSuccess();
        onValidated(true);
      }
      return next;
    });
  };

  const handleNextRound = () => {
    soundEffects.playTap();
    const next = (roundIdx + 1) % FRACTION_ROUNDS.length;
    setRoundIdx(next);
    setFilledParts({ molase: 0, buah: 0, air: 0 });
  };

  const handleReset = () => {
    soundEffects.playTap();
    setFilledParts({ molase: 0, buah: 0, air: 0 });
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
        {FRACTION_ROUNDS.map((rnd, idx) => {
          const isActive = idx === roundIdx;
          return (
            <button
              key={idx}
              onClick={() => {
                soundEffects.playTap();
                setRoundIdx(idx);
                setFilledParts({ molase: 0, buah: 0, air: 0 });
              }}
              style={{
                flex: '1',
                minWidth: '150px',
                padding: '10px 14px',
                borderRadius: '10px',
                background: isActive ? 'linear-gradient(135deg, #f59e0b, #d97706)' : 'transparent',
                border: isActive ? '1px solid #fde047' : 'none',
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
        background: 'rgba(245, 158, 11, 0.12)',
        padding: '20px',
        borderRadius: '16px',
        border: '1px solid rgba(245, 158, 11, 0.3)',
        display: 'flex',
        flexDirection: 'column',
        gap: '12px'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px' }}>
          <div>
            <span style={{ fontSize: '0.85rem', color: '#fde047', fontWeight: 700, textTransform: 'uppercase' }}>
              GILIRAN IFP: {currentRound.teamName} {currentRound.teamIcon}
            </span>
            <h3 style={{ color: '#fff', fontSize: '1.35rem', marginTop: '2px' }}>
              {currentRound.title}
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

        <p style={{ fontSize: '1.05rem', color: '#cbd5e1' }}>
          {currentRound.description}
        </p>

        {/* Target Fractions Indicator */}
        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
          <div style={{ background: 'rgba(180, 83, 9, 0.25)', border: '1px solid #d97706', padding: '8px 14px', borderRadius: '10px', color: '#fff', fontSize: '0.95rem' }}>
            🍯 <strong>Molase:</strong> {currentRound.targetMolase}/{currentRound.totalParts} bagian
          </div>
          <div style={{ background: 'rgba(16, 185, 129, 0.25)', border: '1px solid #10b981', padding: '8px 14px', borderRadius: '10px', color: '#fff', fontSize: '0.95rem' }}>
            🍊 <strong>Kulit Buah:</strong> {currentRound.targetBuah}/{currentRound.totalParts} bagian
          </div>
          <div style={{ background: 'rgba(2, 132, 199, 0.25)', border: '1px solid #38bdf8', padding: '8px 14px', borderRadius: '10px', color: '#fff', fontSize: '0.95rem' }}>
            💧 <strong>Air Bersih:</strong> {currentRound.targetAir}/{currentRound.totalParts} bagian
          </div>
        </div>
      </div>

      {/* Visual Cylinder / Beaker Tube Representation */}
      <div style={{
        background: 'rgba(0,0,0,0.4)',
        padding: '24px',
        borderRadius: '16px',
        border: '1px solid var(--border-subtle)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '16px'
      }}>
        <div style={{ width: '100%', maxWidth: '500px', height: '40px', background: 'rgba(255,255,255,0.06)', borderRadius: '12px', overflow: 'hidden', display: 'flex', border: '2px solid rgba(255,255,255,0.2)' }}>
          <div style={{ width: `${(filledParts.molase / currentRound.totalParts) * 100}%`, background: '#b45309', transition: 'width 0.3s ease' }} title="Molase" />
          <div style={{ width: `${(filledParts.buah / currentRound.totalParts) * 100}%`, background: '#10b981', transition: 'width 0.3s ease' }} title="Kulit Buah" />
          <div style={{ width: `${(filledParts.air / currentRound.totalParts) * 100}%`, background: '#0284c7', transition: 'width 0.3s ease' }} title="Air" />
        </div>

        <div style={{ fontSize: '1rem', color: '#cbd5e1' }}>
          Kapasitas Tabung Terisi: <strong>{totalFilled} / {currentRound.totalParts} Bagian</strong> ({Math.round((totalFilled / currentRound.totalParts) * 100)}%)
        </div>

        {/* 3 Dispenser Buttons for Operator IFP */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '14px', width: '100%', maxWidth: '700px' }}>
          <button
            onClick={() => handleAddUnit('molase')}
            style={{
              padding: '16px',
              borderRadius: '14px',
              background: 'linear-gradient(135deg, #78350f, #92400e)',
              border: filledParts.molase === currentRound.targetMolase ? '2px solid #fde047' : '1px solid rgba(255,255,255,0.2)',
              color: '#fff',
              fontSize: '1.05rem',
              fontWeight: 700,
              cursor: 'pointer',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '6px'
            }}
          >
            <span style={{ fontSize: '1.8rem' }}>🍯</span>
            <span>+1 Bagian Molase</span>
            <span style={{ fontSize: '0.9rem', color: '#fde047' }}>{filledParts.molase} / {currentRound.targetMolase}</span>
          </button>

          <button
            onClick={() => handleAddUnit('buah')}
            style={{
              padding: '16px',
              borderRadius: '14px',
              background: 'linear-gradient(135deg, #065f46, #047857)',
              border: filledParts.buah === currentRound.targetBuah ? '2px solid #34d399' : '1px solid rgba(255,255,255,0.2)',
              color: '#fff',
              fontSize: '1.05rem',
              fontWeight: 700,
              cursor: 'pointer',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '6px'
            }}
          >
            <span style={{ fontSize: '1.8rem' }}>🍊</span>
            <span>+1 Bagian Kulit Buah</span>
            <span style={{ fontSize: '0.9rem', color: '#6ee7b7' }}>{filledParts.buah} / {currentRound.targetBuah}</span>
          </button>

          <button
            onClick={() => handleAddUnit('air')}
            style={{
              padding: '16px',
              borderRadius: '14px',
              background: 'linear-gradient(135deg, #075985, #0284c7)',
              border: filledParts.air === currentRound.targetAir ? '2px solid #38bdf8' : '1px solid rgba(255,255,255,0.2)',
              color: '#fff',
              fontSize: '1.05rem',
              fontWeight: 700,
              cursor: 'pointer',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '6px'
            }}
          >
            <span style={{ fontSize: '1.8rem' }}>💧</span>
            <span>+1 Bagian Air Bersih</span>
            <span style={{ fontSize: '0.9rem', color: '#7dd3fc' }}>{filledParts.air} / {currentRound.targetAir}</span>
          </button>
        </div>

        {/* Success Banner */}
        {isFormulationComplete && (
          <div style={{
            background: 'rgba(16, 185, 129, 0.2)',
            border: '2px solid #10b981',
            borderRadius: '14px',
            padding: '16px 20px',
            display: 'flex',
            alignItems: 'center',
            gap: '14px',
            color: '#6ee7b7',
            width: '100%',
            maxWidth: '700px'
          }}>
            <Sparkles size={28} color="#fde047" />
            <div>
              <strong style={{ fontSize: '1.15rem' }}>Formula Sempurna, {currentRound.teamName}!</strong>
              <div style={{ fontSize: '0.95rem', color: '#d1fae5', marginTop: '2px' }}>
                Rasio {currentRound.targetMolase} : {currentRound.targetBuah} : {currentRound.targetAir} ({currentRound.targetMolase}/{currentRound.totalParts}, {currentRound.targetBuah}/{currentRound.totalParts}, {currentRound.targetAir}/{currentRound.totalParts}) siap difermentasi!
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

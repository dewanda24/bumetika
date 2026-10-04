import React, { useState } from 'react';
import { AlertTriangle, CheckCircle2, RotateCcw, Sparkles, ArrowRight } from 'lucide-react';
import { soundEffects } from '../../services/audioService';

interface GridBuilderProps {
  onValidated: (isValid: boolean) => void;
  config?: any;
}

interface GridTeamRound {
  teamName: string;
  teamIcon: string;
  zoneName: string;
  minGreenPercent: number; // e.g. 60%
  description: string;
}

const GRID_ROUNDS: GridTeamRound[] = [
  {
    teamName: 'Regu Trembesi',
    teamIcon: '🌳',
    zoneName: 'Zona Lapangan Utama & Koridor',
    minGreenPercent: 60,
    description: 'Tata ruang hijau harus minimal 60 petak (60%) agar air hujan meresap sempurna dan tidak menggenangi koridor.'
  },
  {
    teamName: 'Regu Mahoni',
    teamIcon: '🌲',
    zoneName: 'Zona Kantin Sehat & Parkiran Sepeda',
    minGreenPercent: 65,
    description: 'Kantin butuh keteduhan pohon! Sisihkan minimal 65 petak (65%) untuk rumput dan biopori.'
  },
  {
    teamName: 'Regu Beringin',
    teamIcon: '🌿',
    zoneName: 'Zona Halaman Belakang & Kebun Bibit',
    minGreenPercent: 70,
    description: 'Zona resapan tinggi: Wajib minimal 70 petak (70%) lahan hijau alami untuk menampung limpasan air atap.'
  },
  {
    teamName: 'Regu Cemara',
    teamIcon: '🌱',
    zoneName: 'Zona Taman Sains & Kolam Konservasi',
    minGreenPercent: 75,
    description: 'Target konservasi maksimal: Minimal 75 petak (75%) area hijau terbuka untuk habitat capung dan burung!'
  }
];

export const GridBuilder: React.FC<GridBuilderProps> = ({ onValidated }) => {
  const [roundIdx, setRoundIdx] = useState<number>(0);
  const currentRound = GRID_ROUNDS[roundIdx];

  const [cells, setCells] = useState<boolean[]>(() => {
    return Array.from({ length: 100 }, (_, idx) => idx < 50);
  });

  const greenCount = cells.filter(Boolean).length;
  const isTargetAchieved = greenCount >= currentRound.minGreenPercent;

  const toggleCell = (idx: number) => {
    soundEffects.playTap();
    setCells(prev => {
      const next = [...prev];
      next[idx] = !next[idx];
      const count = next.filter(Boolean).length;
      if (count >= currentRound.minGreenPercent) {
        soundEffects.playSuccess();
        onValidated(true);
      }
      return next;
    });
  };

  const handleNextRound = () => {
    soundEffects.playTap();
    const next = (roundIdx + 1) % GRID_ROUNDS.length;
    setRoundIdx(next);
    setCells(Array.from({ length: 100 }, (_, idx) => idx < 50));
  };

  const handleReset = () => {
    soundEffects.playTap();
    setCells(Array.from({ length: 100 }, (_, idx) => idx < 50));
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
        {GRID_ROUNDS.map((rnd, idx) => {
          const isActive = idx === roundIdx;
          return (
            <button
              key={idx}
              onClick={() => {
                soundEffects.playTap();
                setRoundIdx(idx);
                setCells(Array.from({ length: 100 }, (_, i) => i < 50));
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

      {/* Status Bar */}
      <div style={{
        background: isTargetAchieved ? 'rgba(16, 185, 129, 0.15)' : 'rgba(239, 68, 68, 0.15)',
        border: `1.5px solid ${isTargetAchieved ? '#10b981' : '#ef4444'}`,
        padding: '18px 24px',
        borderRadius: '16px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '12px'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          {isTargetAchieved ? <CheckCircle2 size={36} color="#34d399" /> : <AlertTriangle size={36} color="#ef4444" />}
          <div>
            <span style={{ fontSize: '0.85rem', color: isTargetAchieved ? '#6ee7b7' : '#fca5a5', fontWeight: 700, textTransform: 'uppercase' }}>
              GILIRAN IFP: {currentRound.teamName} — TARGET: MINIMAL {currentRound.minGreenPercent}% RESAPAN
            </span>
            <h3 style={{ color: '#fff', fontSize: '1.35rem', marginTop: '2px' }}>
              {currentRound.zoneName}
            </h3>
          </div>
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
        {currentRound.description} Sentuh petak semen (abu-abu) di layar IFP untuk mengubahnya menjadi petak hijau resapan!
      </p>

      {/* 10x10 Grid (100 Petak) */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(10, 1fr)',
        gap: '6px',
        maxWidth: '560px',
        margin: '0 auto',
        background: 'rgba(0,0,0,0.5)',
        padding: '16px',
        borderRadius: '16px',
        border: '2px solid rgba(255,255,255,0.1)'
      }}>
        {cells.map((isGreen, idx) => (
          <button
            key={idx}
            onClick={() => toggleCell(idx)}
            style={{
              aspectRatio: '1',
              borderRadius: '6px',
              background: isGreen ? 'linear-gradient(135deg, #10b981, #059669)' : '#334155',
              border: isGreen ? '1px solid #34d399' : '1px solid #475569',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '0.75rem',
              color: '#fff',
              transition: 'all 0.15s ease'
            }}
            title={isGreen ? `Petak ${idx + 1}: Resapan Hijau (1 m²)` : `Petak ${idx + 1}: Semen Kedap Air`}
          >
            {isGreen ? '🌱' : ''}
          </button>
        ))}
      </div>

      {/* Stats Counter */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: '14px',
        background: 'rgba(15, 23, 42, 0.6)',
        padding: '16px 20px',
        borderRadius: '14px',
        border: '1px solid var(--border-subtle)'
      }}>
        <div>
          <span style={{ fontSize: '0.85rem', color: '#94a3b8' }}>Luas Lahan Hijau Resapan:</span>
          <div style={{ fontSize: '1.4rem', fontWeight: 800, color: '#34d399' }}>
            {greenCount} m² ({greenCount}%)
          </div>
        </div>
        <div>
          <span style={{ fontSize: '0.85rem', color: '#94a3b8' }}>Luas Bangunan / Paving Semen:</span>
          <div style={{ fontSize: '1.4rem', fontWeight: 800, color: '#f43f5e' }}>
            {100 - greenCount} m² ({100 - greenCount}%)
          </div>
        </div>
        <div>
          <span style={{ fontSize: '0.85rem', color: '#94a3b8' }}>Syarat Keberhasilan Regu:</span>
          <div style={{ fontSize: '1.2rem', fontWeight: 700, color: isTargetAchieved ? '#6ee7b7' : '#fde047' }}>
            {isTargetAchieved ? '✓ Target Lolos!' : `Kurang ${currentRound.minGreenPercent - greenCount} Petak Lagi`}
          </div>
        </div>
      </div>
    </div>
  );
};

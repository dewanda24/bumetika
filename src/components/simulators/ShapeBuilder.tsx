import React, { useState } from 'react';
import { Shapes, CheckCircle2, RotateCcw, Sparkles, ArrowRight } from 'lucide-react';
import { soundEffects } from '../../services/audioService';

interface ShapeBuilderProps {
  onValidated: (isValid: boolean) => void;
  config?: any;
}

interface ShapeTeamRound {
  teamName: string;
  teamIcon: string;
  facilityName: string;
  bestRoof: 'triangle' | 'trapezoid';
  bestRoofLabel: string;
  roofReason: string;
  bestBody: 'rectangle' | 'square';
  bestBodyLabel: string;
  description: string;
}

const SHAPE_ROUNDS: ShapeTeamRound[] = [
  {
    teamName: 'Regu Trembesi',
    teamIcon: '🌳',
    facilityName: 'Rumah Kompos Daun & Sampah Organik',
    bestRoof: 'triangle',
    bestRoofLabel: 'Segitiga Sama Kaki',
    roofReason: 'Kemiringan sisi segitiga membuat air hujan langsung meluncur turun agar tumpukan kompos tidak basah kuyup!',
    bestBody: 'rectangle',
    bestBodyLabel: 'Persegi Panjang',
    description: 'Rancang bangunan rumah kompos yang kokoh dan tahan rembesan air hujan.'
  },
  {
    teamName: 'Regu Mahoni',
    teamIcon: '🌲',
    facilityName: 'Gudang Pilah & Bank Sampah Mandiri',
    bestRoof: 'trapezoid',
    bestRoofLabel: 'Trapesium Terbuka',
    roofReason: 'Atap trapesium memberikan ventilasi udara di kedua sisi agar gas tidak menumpuk!',
    bestBody: 'square',
    bestBodyLabel: 'Persegi Sama Sisi',
    description: 'Bangunan bank sampah butuh ruang timbang yang luas dan simetris.'
  },
  {
    teamName: 'Regu Beringin',
    teamIcon: '🌿',
    facilityName: 'Greenhouse Rumah Bibit Hidroponik',
    bestRoof: 'triangle',
    bestRoofLabel: 'Segitiga Siku-siku Miring',
    roofReason: 'Menangkap sinar matahari pagi dari sisi timur secara optimal!',
    bestBody: 'rectangle',
    bestBodyLabel: 'Persegi Panjang Memanjang',
    description: 'Bentuk memanjang memudahkan pipa paralon hidroponik ditata rapi.'
  },
  {
    teamName: 'Regu Cemara',
    teamIcon: '🌱',
    facilityName: 'Posko Patroli Duta Hijau Sekolah',
    bestRoof: 'triangle',
    bestRoofLabel: 'Segitiga Pelindung Badai',
    roofReason: 'Bentuk segitiga adalah struktur geometri paling kaku dan stabil terhadap terpaan angin kencang.',
    bestBody: 'rectangle',
    bestBodyLabel: 'Persegi Panjang',
    description: 'Posko pengamatan siswa saat patroli kebersihan saat jam istirahat.'
  }
];

export const ShapeBuilder: React.FC<ShapeBuilderProps> = ({ onValidated }) => {
  const [roundIdx, setRoundIdx] = useState<number>(0);
  const currentRound = SHAPE_ROUNDS[roundIdx];

  const [selectedRoof, setSelectedRoof] = useState<'triangle' | 'trapezoid' | 'flat' | null>(null);
  const [selectedBody, setSelectedBody] = useState<'rectangle' | 'square' | 'circle' | null>(null);

  const isRoofCorrect = selectedRoof === currentRound.bestRoof;
  const isBodyCorrect = selectedBody === currentRound.bestBody;
  const isComplete = isRoofCorrect && isBodyCorrect;

  const handleSelectRoof = (type: 'triangle' | 'trapezoid' | 'flat') => {
    soundEffects.playTap();
    setSelectedRoof(type);
    if (type === currentRound.bestRoof && isBodyCorrect) {
      soundEffects.playSuccess();
      onValidated(true);
    }
  };

  const handleSelectBody = (type: 'rectangle' | 'square' | 'circle') => {
    soundEffects.playTap();
    setSelectedBody(type);
    if (isRoofCorrect && type === currentRound.bestBody) {
      soundEffects.playSuccess();
      onValidated(true);
    }
  };

  const handleNextRound = () => {
    soundEffects.playTap();
    const next = (roundIdx + 1) % SHAPE_ROUNDS.length;
    setRoundIdx(next);
    setSelectedRoof(null);
    setSelectedBody(null);
  };

  const handleReset = () => {
    soundEffects.playTap();
    setSelectedRoof(null);
    setSelectedBody(null);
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
        {SHAPE_ROUNDS.map((rnd, idx) => {
          const isActive = idx === roundIdx;
          return (
            <button
              key={idx}
              onClick={() => {
                soundEffects.playTap();
                setRoundIdx(idx);
                setSelectedRoof(null);
                setSelectedBody(null);
              }}
              style={{
                flex: '1',
                minWidth: '150px',
                padding: '10px 14px',
                borderRadius: '10px',
                background: isActive ? 'linear-gradient(135deg, #a855f7, #7e22ce)' : 'transparent',
                border: isActive ? '1px solid #c084fc' : 'none',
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
        background: 'rgba(139, 92, 246, 0.12)',
        padding: '20px',
        borderRadius: '16px',
        border: '1px solid rgba(139, 92, 246, 0.3)',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '12px'
      }}>
        <div>
          <span style={{ fontSize: '0.85rem', color: '#c084fc', fontWeight: 700, textTransform: 'uppercase' }}>
            GILIRAN ARSITEK BENTUK: {currentRound.teamName} {currentRound.teamIcon}
          </span>
          <h3 style={{ color: '#fff', fontSize: '1.35rem', marginTop: '2px' }}>
            {currentRound.facilityName}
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
        {currentRound.description} Tentukan bangun datar untuk atap dan dinding utama!
      </p>

      {/* Selection Options */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>
        {/* Atap Selection */}
        <div style={{ background: 'rgba(0,0,0,0.3)', padding: '20px', borderRadius: '16px', border: '1px solid var(--border-subtle)' }}>
          <h4 style={{ color: '#fff', fontSize: '1.1rem', marginBottom: '14px' }}>1. Pilih Bentuk Geometri Atap:</h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {[
              { id: 'triangle' as const, label: 'Segitiga (3 Sisi, 3 Sudut)', icon: '🔺' },
              { id: 'trapezoid' as const, label: 'Trapesium (Sepasang Sisi Sejajar)', icon: '⏢' },
              { id: 'flat' as const, label: 'Datar / Persegi Panjang', icon: '▬' }
            ].map(r => (
              <button
                key={r.id}
                onClick={() => handleSelectRoof(r.id)}
                style={{
                  padding: '14px',
                  borderRadius: '12px',
                  background: selectedRoof === r.id ? 'rgba(168, 85, 247, 0.25)' : 'rgba(255,255,255,0.04)',
                  border: selectedRoof === r.id ? '2px solid #c084fc' : '1px solid rgba(255,255,255,0.1)',
                  color: '#fff',
                  fontSize: '1rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  cursor: 'pointer',
                  textAlign: 'left'
                }}
              >
                <span style={{ fontSize: '1.4rem' }}>{r.icon}</span>
                <span>{r.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Dinding Selection */}
        <div style={{ background: 'rgba(0,0,0,0.3)', padding: '20px', borderRadius: '16px', border: '1px solid var(--border-subtle)' }}>
          <h4 style={{ color: '#fff', fontSize: '1.1rem', marginBottom: '14px' }}>2. Pilih Bentuk Geometri Dinding:</h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {[
              { id: 'rectangle' as const, label: 'Persegi Panjang (Sisi Berhadapan Sama Panjang)', icon: '▭' },
              { id: 'square' as const, label: 'Persegi (4 Sisi Sama Panjang, 4 Sudut Siku-Siku)', icon: '◻️' },
              { id: 'circle' as const, label: 'Lingkaran (Tak Berhingga Sisi Lengkung)', icon: '⚪' }
            ].map(b => (
              <button
                key={b.id}
                onClick={() => handleSelectBody(b.id)}
                style={{
                  padding: '14px',
                  borderRadius: '12px',
                  background: selectedBody === b.id ? 'rgba(52, 211, 153, 0.25)' : 'rgba(255,255,255,0.04)',
                  border: selectedBody === b.id ? '2px solid #34d399' : '1px solid rgba(255,255,255,0.1)',
                  color: '#fff',
                  fontSize: '1rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  cursor: 'pointer',
                  textAlign: 'left'
                }}
              >
                <span style={{ fontSize: '1.4rem' }}>{b.icon}</span>
                <span>{b.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Completion Banner */}
      {isComplete && (
        <div style={{
          background: 'rgba(16, 185, 129, 0.25)',
          border: '2px solid #10b981',
          borderRadius: '14px',
          padding: '18px 24px',
          display: 'flex',
          alignItems: 'center',
          gap: '16px',
          color: '#6ee7b7'
        }}>
          <Sparkles size={32} color="#fde047" />
          <div>
            <strong style={{ fontSize: '1.2rem' }}>Desain Geometri Sah, {currentRound.teamName}!</strong>
            <div style={{ fontSize: '1rem', color: '#d1fae5', marginTop: '4px' }}>
              {currentRound.roofReason}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

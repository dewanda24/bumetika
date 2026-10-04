import React, { useState } from 'react';
import { CheckCircle2, RotateCcw, Sparkles, Shuffle } from 'lucide-react';
import { soundEffects } from '../../services/audioService';

interface SensusBuilderProps {
  onValidated: (isValid: boolean) => void;
  config?: {
    targetNumber?: number;
    contextLabel?: string;
  };
}

interface SensusChallenge {
  number: number;
  label: string;
  digits: number[];
  solution: {
    puluhRibuan: number;
    ribuan: number;
    ratusan: number;
    puluhan: number;
    satuan: number;
  };
}

const CHALLENGES: SensusChallenge[] = [
  {
    number: 26932,
    label: 'Total Daun Bibit & Aset Hijau: 26.932',
    digits: [2, 6, 9, 3, 2],
    solution: { puluhRibuan: 2, ribuan: 6, ratusan: 9, puluhan: 3, satuan: 2 }
  },
  {
    number: 48715,
    label: 'Total Benih Sayur Organik: 48.715',
    digits: [4, 8, 7, 1, 5],
    solution: { puluhRibuan: 4, ribuan: 8, ratusan: 7, puluhan: 1, satuan: 5 }
  },
  {
    number: 53902,
    label: 'Sensus Tumbler & Botol Daur Ulang: 53.902',
    digits: [5, 3, 9, 0, 2],
    solution: { puluhRibuan: 5, ribuan: 3, ratusan: 9, puluhan: 0, satuan: 2 }
  },
  {
    number: 81450,
    label: 'Koleksi Biji Pohon Pelindung: 81.450',
    digits: [8, 1, 4, 5, 0],
    solution: { puluhRibuan: 8, ribuan: 1, ratusan: 4, puluhan: 5, satuan: 0 }
  }
];

export const SensusBuilder: React.FC<SensusBuilderProps> = ({ onValidated, config }) => {
  const [challengeIdx, setChallengeIdx] = useState<number>(() => {
    if (config?.targetNumber) {
      const idx = CHALLENGES.findIndex(c => c.number === config.targetNumber);
      return idx >= 0 ? idx : 0;
    }
    return 0;
  });
  const currentChallenge = React.useMemo(() => {
    if (config?.targetNumber) {
      const match = CHALLENGES.find(c => c.number === config.targetNumber);
      if (match) return match;
      const numStr = String(config.targetNumber).padStart(5, '0');
      const digits = numStr.split('').map(Number);
      return {
        number: config.targetNumber,
        label: config.contextLabel || `Total Aset Hijau: ${config.targetNumber.toLocaleString('id-ID')}`,
        digits: [...digits].sort(() => Math.random() - 0.5),
        solution: {
          puluhRibuan: digits[0],
          ribuan: digits[1],
          ratusan: digits[2],
          puluhan: digits[3],
          satuan: digits[4]
        }
      };
    }
    return CHALLENGES[challengeIdx];
  }, [config, challengeIdx]);

  const [placedSlots, setPlacedSlots] = useState<{
    puluhRibuan: number | null;
    ribuan: number | null;
    ratusan: number | null;
    puluhan: number | null;
    satuan: number | null;
  }>({
    puluhRibuan: null,
    ribuan: null,
    ratusan: null,
    puluhan: null,
    satuan: null
  });

  const [usedIndices, setUsedIndices] = useState<number[]>([]);
  const [selectedDigitIdx, setSelectedDigitIdx] = useState<number | null>(null);

  const handleSelectDigit = (idx: number) => {
    if (usedIndices.includes(idx)) return;
    soundEffects.playTap();
    setSelectedDigitIdx(idx);
  };

  const handlePlaceInSlot = (slotKey: keyof typeof placedSlots) => {
    if (selectedDigitIdx === null) return;
    soundEffects.playTap();
    
    const digitVal = currentChallenge.digits[selectedDigitIdx];
    const newPlaced = { ...placedSlots, [slotKey]: digitVal };

    setPlacedSlots(newPlaced);
    setUsedIndices(prev => [...prev, selectedDigitIdx]);
    setSelectedDigitIdx(null);

    // Verify
    const sol = currentChallenge.solution;
    if (
      newPlaced.puluhRibuan === sol.puluhRibuan &&
      newPlaced.ribuan === sol.ribuan &&
      newPlaced.ratusan === sol.ratusan &&
      newPlaced.puluhan === sol.puluhan &&
      newPlaced.satuan === sol.satuan
    ) {
      soundEffects.playSuccess();
      onValidated(true);
    }
  };

  const handleReset = () => {
    soundEffects.playTap();
    setPlacedSlots({
      puluhRibuan: null,
      ribuan: null,
      ratusan: null,
      puluhan: null,
      satuan: null
    });
    setUsedIndices([]);
    setSelectedDigitIdx(null);
    onValidated(false);
  };

  const nextChallenge = () => {
    soundEffects.playTap();
    const nextIdx = (challengeIdx + 1) % CHALLENGES.length;
    setChallengeIdx(nextIdx);
    setPlacedSlots({
      puluhRibuan: null,
      ribuan: null,
      ratusan: null,
      puluhan: null,
      satuan: null
    });
    setUsedIndices([]);
    setSelectedDigitIdx(null);
    onValidated(false);
  };

  const isComplete = 
    placedSlots.puluhRibuan === currentChallenge.solution.puluhRibuan &&
    placedSlots.ribuan === currentChallenge.solution.ribuan &&
    placedSlots.ratusan === currentChallenge.solution.ratusan &&
    placedSlots.puluhan === currentChallenge.solution.puluhan &&
    placedSlots.satuan === currentChallenge.solution.satuan;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <div style={{
        background: 'rgba(16, 185, 129, 0.1)',
        padding: '16px 20px',
        borderRadius: 'var(--radius-md)',
        border: '1px solid rgba(52, 211, 153, 0.3)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '12px'
      }}>
        <div>
          <span style={{ fontSize: '0.85rem', color: 'var(--emerald-300)', fontWeight: 700 }}>
            TANTANGAN PUTARAN {challengeIdx + 1} DARI {CHALLENGES.length}:
          </span>
          <h2 style={{ fontSize: '2.2rem', color: '#fff', letterSpacing: '4px' }}>
            {currentChallenge.number.toLocaleString('id-ID')}
          </h2>
          <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
            {currentChallenge.label}
          </p>
        </div>

        <div style={{ display: 'flex', gap: '8px' }}>
          <button onClick={nextChallenge} className="btn-accent" style={{ padding: '8px 14px', fontSize: '0.85rem' }}>
            <Shuffle size={16} /> Ganti Angka Regu Lain ({challengeIdx + 1}/4)
          </button>
          <button onClick={handleReset} className="btn-secondary" style={{ padding: '8px 14px', fontSize: '0.85rem' }}>
            <RotateCcw size={16} /> Reset
          </button>
        </div>
      </div>

      {/* Available Digits Tray */}
      <div>
        <label style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '8px', display: 'block' }}>
          Operator IFP: Sentuh kartu digit di bawah, lalu sentuh kotak nilai tempat yang tepat:
        </label>
        <div style={{ display: 'flex', gap: '12px', justifyContent: 'center' }}>
          {currentChallenge.digits.map((digit, idx) => {
            const isUsed = usedIndices.includes(idx);
            const isSelected = selectedDigitIdx === idx;
            return (
              <button
                key={idx}
                disabled={isUsed}
                onClick={() => handleSelectDigit(idx)}
                style={{
                  width: '64px',
                  height: '64px',
                  borderRadius: '16px',
                  fontSize: '1.8rem',
                  fontWeight: 800,
                  background: isSelected 
                    ? 'linear-gradient(135deg, #fde047 0%, #f59e0b 100%)' 
                    : isUsed 
                      ? 'rgba(255,255,255,0.05)' 
                      : 'linear-gradient(135deg, rgba(52,211,153,0.3) 0%, rgba(16,185,129,0.15) 100%)',
                  color: isSelected ? '#000' : isUsed ? 'rgba(255,255,255,0.2)' : '#fff',
                  border: isSelected ? '2px solid #fef08a' : isUsed ? '1px dashed rgba(255,255,255,0.1)' : '1px solid var(--border-active)',
                  boxShadow: isSelected ? '0 0 20px rgba(245, 158, 11, 0.6)' : 'none',
                  transform: isSelected ? 'translateY(-4px) scale(1.05)' : 'none',
                  cursor: isUsed ? 'not-allowed' : 'pointer'
                }}
              >
                {digit}
              </button>
            );
          })}
        </div>
      </div>

      {/* Place Value Slots */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(110px, 1fr))',
        gap: '12px',
        marginTop: '10px'
      }}>
        {[
          { key: 'puluhRibuan' as const, label: 'Puluh Ribuan', mult: '× 10.000', color: '#10b981' },
          { key: 'ribuan' as const, label: 'Ribuan', mult: '× 1.000', color: '#06b6d4' },
          { key: 'ratusan' as const, label: 'Ratusan', mult: '× 100', color: '#8b5cf6' },
          { key: 'puluhan' as const, label: 'Puluhan', mult: '× 10', color: '#f59e0b' },
          { key: 'satuan' as const, label: 'Satuan', mult: '× 1', color: '#ec4899' },
        ].map(slot => {
          const val = placedSlots[slot.key];
          return (
            <div
              key={slot.key}
              onClick={() => handlePlaceInSlot(slot.key)}
              style={{
                background: 'rgba(255, 255, 255, 0.03)',
                border: `2px dashed ${val !== null ? slot.color : 'rgba(255, 255, 255, 0.15)'}`,
                borderRadius: 'var(--radius-md)',
                padding: '16px 8px',
                textAlign: 'center',
                cursor: selectedDigitIdx !== null ? 'pointer' : 'default',
                transition: 'all 0.2s ease',
                minHeight: '140px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between'
              }}
            >
              <div>
                <span style={{ fontSize: '0.8rem', fontWeight: 800, color: slot.color, textTransform: 'uppercase' }}>
                  {slot.label}
                </span>
                <div style={{ fontSize: '0.7rem', color: 'var(--text-dim)' }}>{slot.mult}</div>
              </div>

              <div style={{
                fontSize: '2.4rem',
                fontWeight: 900,
                color: val !== null ? '#fff' : 'rgba(255,255,255,0.1)',
                margin: '8px 0'
              }}>
                {val !== null ? val : '—'}
              </div>

              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                {val !== null ? (val * (slot.key === 'puluhRibuan' ? 10000 : slot.key === 'ribuan' ? 1000 : slot.key === 'ratusan' ? 100 : slot.key === 'puluhan' ? 10 : 1)).toLocaleString('id-ID') : 'Kosong'}
              </div>
            </div>
          );
        })}
      </div>

      {/* Success Notification */}
      {isComplete && (
        <div style={{
          background: 'rgba(16, 185, 129, 0.2)',
          border: '2px solid var(--emerald-400)',
          borderRadius: 'var(--radius-md)',
          padding: '16px',
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          color: '#fff'
        }}>
          <CheckCircle2 size={32} color="#34d399" />
          <div style={{ flex: 1 }}>
            <strong style={{ display: 'block', color: 'var(--emerald-300)', fontSize: '1.05rem' }}>
              Hebat! Regu Berhasil Menyusun Nilai Tempat dengan Tepat!
            </strong>
            <span style={{ fontSize: '0.9rem' }}>
              Nilai tempat {currentChallenge.number.toLocaleString('id-ID')} terkonfirmasi benar. Siap untuk putaran kelompok berikutnya!
            </span>
          </div>
          <button onClick={nextChallenge} className="btn-primary" style={{ padding: '10px 16px', fontSize: '0.85rem' }}>
            Putaran Berikutnya <Shuffle size={14} />
          </button>
        </div>
      )}
    </div>
  );
};

import React, { useState } from 'react';
import { RotateCcw, Sparkles, Volume2, Award, X } from 'lucide-react';
import confetti from 'canvas-confetti';

interface MysteryWheelProps {
  teams: { name: string; icon: string }[];
  onResult: (selected: string) => void;
  onClose: () => void;
}

export const MysteryWheel: React.FC<MysteryWheelProps> = ({ teams, onResult, onClose }) => {
  const [isSpinning, setIsSpinning] = useState<boolean>(false);
  const [rotationDeg, setRotationDeg] = useState<number>(0);
  const [winner, setWinner] = useState<string | null>(null);

  const items = teams.length > 0 ? teams : [
    { name: 'Regu Trembesi', icon: '🌳' },
    { name: 'Regu Mahoni', icon: '🌲' },
    { name: 'Regu Beringin', icon: '🌿' },
    { name: 'Regu Cemara', icon: '🌱' }
  ];

  const sliceAngle = 360 / items.length;

  const spinWheel = () => {
    if (isSpinning) return;
    setIsSpinning(true);
    setWinner(null);

    // Pick target winning slice fairly
    const targetSlice = Math.floor(Math.random() * items.length);
    const sliceCenter = targetSlice * sliceAngle + sliceAngle / 2;
    
    // We want the wheel's sliceCenter to end up at 12 o'clock (0 deg)
    // When wheel rotates by R deg, angle θ moves to (θ + R) % 360.
    // So for sliceCenter to align with top indicator (0 deg), R % 360 must equal (360 - sliceCenter) % 360.
    const desiredMod = (360 - (sliceCenter % 360) + 360) % 360;
    const currentMod = rotationDeg % 360;
    const forwardDistance = (desiredMod - currentMod + 360) % 360;
    
    // Add 5 to 8 full turns (1800 to 2880 deg)
    const extraSpins = 360 * (5 + Math.floor(Math.random() * 4));
    const nextRotation = rotationDeg + extraSpins + forwardDistance;

    setRotationDeg(nextRotation);

    setTimeout(() => {
      setIsSpinning(false);
      const chosenItem = items[targetSlice];
      setWinner(`${chosenItem.icon} ${chosenItem.name}`);
      onResult(chosenItem.name);
      confetti({ particleCount: 70, spread: 80, origin: { y: 0.5 } });
    }, 3200);
  };

  const colors = ['#10b981', '#0284c7', '#f59e0b', '#8b5cf6', '#ec4899', '#14b8a6'];

  return (
    <div style={{
      position: 'fixed',
      top: 0, left: 0, right: 0, bottom: 0,
      background: 'rgba(0, 0, 0, 0.85)',
      backdropFilter: 'blur(10px)',
      zIndex: 100,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px'
    }}>
      <div className="glass-panel-elevated" style={{
        maxWidth: '560px',
        width: '100%',
        padding: '32px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '20px',
        position: 'relative'
      }}>
        {/* Close Button */}
        <button
          onClick={onClose}
          style={{
            position: 'absolute',
            top: '16px', right: '16px',
            background: 'rgba(255,255,255,0.1)',
            border: 'none',
            borderRadius: '50%',
            width: '36px', height: '36px',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: '#fff', cursor: 'pointer'
          }}
        >
          <X size={20} />
        </button>

        <div style={{ textAlign: 'center' }}>
          <span className="badge badge-gold">RODA KEBERUNTUNGAN IFP</span>
          <h2 style={{ fontSize: '1.8rem', color: '#fff', marginTop: '6px' }}>Mystery Wheel Kelas</h2>
          <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
            Putar roda untuk menentukan giliran kelompok atau giliran operator IFP secara adil!
          </p>
        </div>

        {/* Wheel Container */}
        <div style={{ position: 'relative', width: '280px', height: '280px', margin: '10px 0' }}>
          {/* Top Indicator Arrow */}
          <div style={{
            position: 'absolute',
            top: '-16px', left: '50%',
            transform: 'translateX(-50%)',
            width: 0, height: 0,
            borderLeft: '14px solid transparent',
            borderRight: '14px solid transparent',
            borderTop: '24px solid #fde047',
            zIndex: 10,
            filter: 'drop-shadow(0 4px 6px rgba(0,0,0,0.5))'
          }} />

          {/* SVG Rotating Disc */}
          <svg
            viewBox="0 0 300 300"
            style={{
              width: '100%',
              height: '100%',
              borderRadius: '50%',
              boxShadow: '0 0 30px rgba(16, 185, 129, 0.4), 0 0 1px 4px #34d399',
              transform: `rotate(${rotationDeg}deg)`,
              transition: isSpinning ? 'transform 3.2s cubic-bezier(0.15, 0.9, 0.25, 1)' : 'none'
            }}
          >
            {items.map((item, idx) => {
              const startAngle = idx * sliceAngle;
              const endAngle = (idx + 1) * sliceAngle;
              const x1 = 150 + 140 * Math.cos((Math.PI * (startAngle - 90)) / 180);
              const y1 = 150 + 140 * Math.sin((Math.PI * (startAngle - 90)) / 180);
              const x2 = 150 + 140 * Math.cos((Math.PI * (endAngle - 90)) / 180);
              const y2 = 150 + 140 * Math.sin((Math.PI * (endAngle - 90)) / 180);
              const midAngle = startAngle + sliceAngle / 2;
              const tx = 150 + 85 * Math.cos((Math.PI * (midAngle - 90)) / 180);
              const ty = 150 + 85 * Math.sin((Math.PI * (midAngle - 90)) / 180);

              return (
                <g key={idx}>
                  <path
                    d={`M 150,150 L ${x1},${y1} A 140,140 0 0,1 ${x2},${y2} Z`}
                    fill={colors[idx % colors.length]}
                    stroke="#041610"
                    strokeWidth="3"
                  />
                  <text
                    x={tx}
                    y={ty}
                    fill="#fff"
                    fontSize="13"
                    fontWeight="800"
                    textAnchor="middle"
                    dominantBaseline="middle"
                    transform={`rotate(${midAngle}, ${tx}, ${ty})`}
                  >
                    {item.icon} {item.name.replace('Regu ', '')}
                  </text>
                </g>
              );
            })}
            {/* Center Cap */}
            <circle cx="150" cy="150" r="28" fill="#062017" stroke="#34d399" strokeWidth="4" />
            <circle cx="150" cy="150" r="12" fill="#fde047" />
          </svg>
        </div>

        {/* Winner Announcement Card */}
        {winner && (
          <div style={{
            background: 'rgba(245, 158, 11, 0.2)',
            border: '2px solid #fde047',
            padding: '12px 24px',
            borderRadius: '16px',
            display: 'flex',
            alignItems: 'center',
            gap: '12px'
          }}>
            <Sparkles size={24} color="#fde047" />
            <strong style={{ fontSize: '1.25rem', color: '#fff' }}>
              Giliran Terpilih: {winner}!
            </strong>
          </div>
        )}

        {/* Spin Action Button */}
        <button
          onClick={spinWheel}
          disabled={isSpinning}
          className="btn-primary"
          style={{
            padding: '16px 36px',
            fontSize: '1.2rem',
            width: '100%',
            opacity: isSpinning ? 0.6 : 1
          }}
        >
          {isSpinning ? 'Sedang Memutar Roda...' : '🎲 PUTAR RODA SEKARANG!'}
        </button>
      </div>
    </div>
  );
};

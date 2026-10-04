import React, { useState } from 'react';
import { DollarSign, CheckCircle2, AlertCircle, ShoppingBag, Plus, Minus, RotateCcw, Sparkles, ArrowRight } from 'lucide-react';
import { soundEffects } from '../../services/audioService';

interface BudgetBuilderProps {
  onValidated: (isValid: boolean) => void;
  config?: any;
}

interface BudgetTeamRound {
  teamName: string;
  teamIcon: string;
  packageTitle: string;
  mainItemA: { name: string; cost: number };
  mainItemB: { name: string; cost: number };
  unitItem: { name: string; costPerUnit: number };
  targetUnits: number;
  description: string;
}

const BUDGET_ROUNDS: BudgetTeamRound[] = [
  {
    teamName: 'Regu Trembesi',
    teamIcon: '🌳',
    packageTitle: 'Paket Pohon Kanopi & Komposter Sekolah',
    mainItemA: { name: '20 Bibit Pohon Pelindung', cost: 625000 },
    mainItemB: { name: 'Drum Komposter Bio-Aktif', cost: 350000 },
    unitItem: { name: 'Sachet Benih Sayur Organik', costPerUnit: 5000 },
    targetUnits: 5,
    description: 'Habiskan dana stimulus tepat Rp1.000.000 tanpa sisa dan tanpa defisit untuk pohon dan pupuk organik!'
  },
  {
    teamName: 'Regu Mahoni',
    teamIcon: '🌲',
    packageTitle: 'Paket Kebun Bibit & Rak Hidroponik Vertikal',
    mainItemA: { name: 'Bibit Pohon Buah Langka', cost: 450000 },
    mainItemB: { name: 'Instalasi Rak Pipa Hidroponik', cost: 400000 },
    unitItem: { name: 'Botol Nutrisi AB Mix', costPerUnit: 5000 },
    targetUnits: 30,
    description: 'Alokasikan belanja modal Rp450.000 + Rp400.000, lalu belanjakan sisanya untuk nutrisi @Rp5.000 hingga pas Rp1.000.000!'
  },
  {
    teamName: 'Regu Beringin',
    teamIcon: '🌿',
    packageTitle: 'Paket Konservasi Pemanenan Air Hujan',
    mainItemA: { name: 'Toren Filter Pasir & Arang Silika', cost: 550000 },
    mainItemB: { name: 'Saluran Talang & Pipa Biopori', cost: 300000 },
    unitItem: { name: 'Bibit Tanaman Resapan Air', costPerUnit: 5000 },
    targetUnits: 30,
    description: 'Sistem panen air hujan butuh Rp550.000 + Rp300.000. Sisa saldo kas dipakai membeli bibit tanaman resapan!'
  },
  {
    teamName: 'Regu Cemara',
    teamIcon: '🌱',
    packageTitle: 'Paket Bank Sampah & Tempat Sampah 4 Pilah',
    mainItemA: { name: 'Timbangan Digital Bank Sampah', cost: 380000 },
    mainItemB: { name: 'Set Tempat Sampah 4 Pilah Warna', cost: 520000 },
    unitItem: { name: 'Sarung Tangan Kain Relawan', costPerUnit: 5000 },
    targetUnits: 20,
    description: 'Anggaran belanja Bank Sampah Rp380.000 + Rp520.000. Sisanya untuk sarung tangan relawan @Rp5.000 agar genap Rp1.000.000!'
  }
];

export const BudgetBuilder: React.FC<BudgetBuilderProps> = ({ onValidated }) => {
  const TOTAL_BUDGET = 1000000;
  const [roundIdx, setRoundIdx] = useState<number>(0);
  const currentRound = BUDGET_ROUNDS[roundIdx];

  const [includeA, setIncludeA] = useState<boolean>(true);
  const [includeB, setIncludeB] = useState<boolean>(true);
  const [units, setUnits] = useState<number>(0);

  const costA = includeA ? currentRound.mainItemA.cost : 0;
  const costB = includeB ? currentRound.mainItemB.cost : 0;
  const costUnits = units * currentRound.unitItem.costPerUnit;

  const totalSpent = costA + costB + costUnits;
  const remaining = TOTAL_BUDGET - totalSpent;

  const isOptimal = includeA && includeB && units === currentRound.targetUnits && remaining === 0;

  React.useEffect(() => {
    if (isOptimal) {
      soundEffects.playSuccess();
      onValidated(true);
    }
  }, [isOptimal, onValidated]);

  const handleNextRound = () => {
    soundEffects.playTap();
    const next = (roundIdx + 1) % BUDGET_ROUNDS.length;
    setRoundIdx(next);
    setIncludeA(true);
    setIncludeB(true);
    setUnits(0);
  };

  const handleReset = () => {
    soundEffects.playTap();
    setIncludeA(true);
    setIncludeB(true);
    setUnits(0);
  };

  const formatRupiah = (val: number) => {
    return 'Rp' + val.toLocaleString('id-ID');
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
        {BUDGET_ROUNDS.map((rnd, idx) => {
          const isActive = idx === roundIdx;
          return (
            <button
              key={idx}
              onClick={() => {
                soundEffects.playTap();
                setRoundIdx(idx);
                setIncludeA(true);
                setIncludeB(true);
                setUnits(0);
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

      {/* Budget Summary Banner */}
      <div style={{
        background: 'rgba(234, 179, 8, 0.12)',
        border: '1.5px solid rgba(250, 204, 21, 0.3)',
        borderRadius: '16px',
        padding: '20px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '12px'
      }}>
        <div>
          <span style={{ fontSize: '0.85rem', color: '#fde047', fontWeight: 700, textTransform: 'uppercase' }}>
            GILIRAN BENDAHARA HIJAU: {currentRound.teamName} {currentRound.teamIcon}
          </span>
          <h3 style={{ color: '#fff', fontSize: '1.35rem', marginTop: '2px' }}>
            {currentRound.packageTitle}
          </h3>
          <p style={{ fontSize: '0.95rem', color: '#cbd5e1' }}>
            Total Plafon Anggaran: <strong>Rp1.000.000 (Satu Juta Rupiah)</strong>
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          <div style={{ textAlign: 'right' }}>
            <span style={{ fontSize: '0.85rem', color: '#94a3b8' }}>Sisa Saldo Kas:</span>
            <div style={{
              fontSize: '1.6rem',
              fontWeight: 900,
              color: remaining < 0 ? '#ef4444' : remaining === 0 ? '#34d399' : '#fde047'
            }}>
              {formatRupiah(remaining)}
            </div>
          </div>

          <button onClick={handleNextRound} className="btn-primary" style={{ padding: '10px 16px', fontSize: '0.9rem' }}>
            Ronde Berikutnya <ArrowRight size={16} />
          </button>
        </div>
      </div>

      <p style={{ fontSize: '1.05rem', color: '#cbd5e1' }}>
        {currentRound.description}
      </p>

      {/* Item Selection Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '16px' }}>
        {/* Item A */}
        <div style={{
          background: includeA ? 'rgba(16, 185, 129, 0.15)' : 'rgba(255,255,255,0.03)',
          border: includeA ? '2px solid #10b981' : '1px solid var(--border-subtle)',
          borderRadius: '16px',
          padding: '20px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          gap: '12px'
        }}>
          <div>
            <span style={{ fontSize: '1.8rem' }}>📦</span>
            <h4 style={{ color: '#fff', fontSize: '1.15rem', marginTop: '6px' }}>{currentRound.mainItemA.name}</h4>
            <div style={{ fontSize: '1.25rem', fontWeight: 800, color: '#6ee7b7' }}>
              {formatRupiah(currentRound.mainItemA.cost)}
            </div>
          </div>
          <button
            onClick={() => {
              soundEffects.playTap();
              setIncludeA(!includeA);
            }}
            className={includeA ? 'btn-primary' : 'btn-secondary'}
            style={{ width: '100%', padding: '10px' }}
          >
            {includeA ? '✓ Masuk Keranjang' : '+ Beli Item Ini'}
          </button>
        </div>

        {/* Item B */}
        <div style={{
          background: includeB ? 'rgba(56, 189, 248, 0.15)' : 'rgba(255,255,255,0.03)',
          border: includeB ? '2px solid #38bdf8' : '1px solid var(--border-subtle)',
          borderRadius: '16px',
          padding: '20px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          gap: '12px'
        }}>
          <div>
            <span style={{ fontSize: '1.8rem' }}>🛠️</span>
            <h4 style={{ color: '#fff', fontSize: '1.15rem', marginTop: '6px' }}>{currentRound.mainItemB.name}</h4>
            <div style={{ fontSize: '1.25rem', fontWeight: 800, color: '#38bdf8' }}>
              {formatRupiah(currentRound.mainItemB.cost)}
            </div>
          </div>
          <button
            onClick={() => {
              soundEffects.playTap();
              setIncludeB(!includeB);
            }}
            className={includeB ? 'btn-primary' : 'btn-secondary'}
            style={{ width: '100%', padding: '10px' }}
          >
            {includeB ? '✓ Masuk Keranjang' : '+ Beli Item Ini'}
          </button>
        </div>

        {/* Unit Item with Plus / Minus */}
        <div style={{
          background: 'rgba(245, 158, 11, 0.15)',
          border: '2px solid #f59e0b',
          borderRadius: '16px',
          padding: '20px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          gap: '12px'
        }}>
          <div>
            <span style={{ fontSize: '1.8rem' }}>🌱</span>
            <h4 style={{ color: '#fff', fontSize: '1.15rem', marginTop: '6px' }}>{currentRound.unitItem.name}</h4>
            <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
              Harga Satuan: {formatRupiah(currentRound.unitItem.costPerUnit)}
            </div>
            <div style={{ fontSize: '1.25rem', fontWeight: 800, color: '#fde047', marginTop: '4px' }}>
              Subtotal: {formatRupiah(costUnits)}
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
            <button
              onClick={() => {
                soundEffects.playTap();
                setUnits(Math.max(0, units - 1));
              }}
              className="btn-secondary"
              style={{ width: '44px', height: '44px', padding: 0 }}
            >
              <Minus size={18} />
            </button>

            <span style={{ fontSize: '1.4rem', fontWeight: 900, color: '#fff' }}>
              {units} Unit
            </span>

            <button
              onClick={() => {
                soundEffects.playTap();
                setUnits(units + 1);
              }}
              className="btn-primary"
              style={{ width: '44px', height: '44px', padding: 0 }}
            >
              <Plus size={18} />
            </button>
          </div>
        </div>
      </div>

      {/* Target Achievement Banner */}
      {isOptimal && (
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
            <strong style={{ fontSize: '1.2rem' }}>Alokasi Anggaran Sempurna, {currentRound.teamName}!</strong>
            <div style={{ fontSize: '1rem', color: '#d1fae5', marginTop: '4px' }}>
              Total Pembelian: {formatRupiah(totalSpent)} (Tepat Rp1.000.000). Seluruh dana terserap 100% untuk lingkungan sekolah tanpa defisit!
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

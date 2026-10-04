import React, { useState } from 'react';
import { RotateCcw, CheckCircle2, ChevronRight, DollarSign, ShoppingBag } from 'lucide-react';
import confetti from 'canvas-confetti';
import { soundEffects } from '../../services/audioService';

interface Transaction {
  items: { name: string; price: number; icon: string }[];
  paidAmount: number;
  expectedChange: number;
  options: number[];
}

const TRANSACTIONS: Transaction[] = [
  {
    items: [
      { name: 'Pisang Kukus Organik', price: 3000, icon: '🍌' },
      { name: 'Jus Buah Segar Botol Kaca', price: 4000, icon: '🧃' }
    ],
    paidAmount: 10000,
    expectedChange: 3000,
    options: [2000, 3000, 4000]
  },
  {
    items: [
      { name: 'Roti Gandum Utuh', price: 5000, icon: '🍞' },
      { name: 'Susu Kedelai Hangat', price: 3500, icon: '🥛' }
    ],
    paidAmount: 10000,
    expectedChange: 1500,
    options: [1500, 2000, 2500]
  },
  {
    items: [
      { name: 'Tumbler Stainless Refill', price: 12000, icon: '🍶' },
      { name: 'Salad Buah Mangkok Daun', price: 6000, icon: '🥗' }
    ],
    paidAmount: 20000,
    expectedChange: 2000,
    options: [2000, 3000, 4000]
  },
  {
    items: [
      { name: 'Jasuke Jagung Manis', price: 4500, icon: '🌽' },
      { name: 'Air Kelapa Murni', price: 5500, icon: '🥥' }
    ],
    paidAmount: 20000,
    expectedChange: 10000,
    options: [8000, 10000, 12000]
  },
  {
    items: [
      { name: 'Kue Lemper Daun Pisang', price: 2500, icon: '🍙' },
      { name: 'Ubi Rebus Manis', price: 3500, icon: '🍠' }
    ],
    paidAmount: 10000,
    expectedChange: 4000,
    options: [3000, 4000, 5000]
  }
];

export const CanteenCashierGame: React.FC = () => {
  const [trxIdx, setTrxIdx] = useState<number>(0);
  const [selectedChange, setSelectedChange] = useState<number | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [score, setScore] = useState<number>(0);
  const [isFinished, setIsFinished] = useState<boolean>(false);

  const trx = TRANSACTIONS[trxIdx];
  const totalPrice = trx.items.reduce((sum, item) => sum + item.price, 0);

  const handleSelect = (val: number) => {
    if (isCorrect !== null) return;
    setSelectedChange(val);

    if (val === trx.expectedChange) {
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
    if (trxIdx < TRANSACTIONS.length - 1) {
      setTrxIdx(prev => prev + 1);
      setSelectedChange(null);
      setIsCorrect(null);
    } else {
      setIsFinished(true);
    }
  };

  const handleRestart = () => {
    soundEffects.playTap();
    setTrxIdx(0);
    setSelectedChange(null);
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
      background: 'radial-gradient(circle at 50% 20%, rgba(217, 119, 6, 0.25) 0%, rgba(4, 22, 16, 0.95) 100%)'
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
            <span className="badge badge-gold">💰 NILAI UANG & HITUNG</span>
            <span className="badge badge-emerald">GAME NON-MISI</span>
          </div>
          <h2 style={{ fontSize: '1.4rem', color: '#fff', margin: '4px 0 0' }}>
            Kasir Cilik Kantin Sehat
          </h2>
        </div>

        <div style={{
          background: 'rgba(253, 224, 71, 0.12)',
          border: '1px solid rgba(253, 224, 71, 0.3)',
          padding: '6px 14px',
          borderRadius: '12px',
          fontSize: '0.85rem',
          color: '#fde047',
          fontWeight: 700
        }}>
          Transaksi {trxIdx + 1} / {TRANSACTIONS.length}
        </div>
      </div>

      {!isFinished ? (
        <>
          {/* Receipt Card */}
          <div style={{
            background: 'rgba(255,255,255,0.05)',
            border: '1px solid var(--border-subtle)',
            borderRadius: '16px',
            padding: '16px 20px',
            display: 'flex',
            flexDirection: 'column',
            gap: '10px'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--emerald-400)', fontWeight: 700, fontSize: '0.85rem' }}>
              <ShoppingBag size={16} /> STRUK BELANJA KANTIN BEBAS SAMPAH PLASTIK:
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {trx.items.map((item, idx) => (
                <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.95rem', color: '#fff' }}>
                  <span>{item.icon} {item.name}</span>
                  <strong>Rp {item.price.toLocaleString('id-ID')}</strong>
                </div>
              ))}
            </div>

            <div style={{ height: '1px', background: 'rgba(255,255,255,0.1)', margin: '4px 0' }} />

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '1.05rem', color: '#fde047' }}>
              <span>Total Belanja:</span>
              <strong>Rp {totalPrice.toLocaleString('id-ID')}</strong>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.95rem', color: '#38bdf8' }}>
              <span>Uang Pembeli:</span>
              <strong>Rp {trx.paidAmount.toLocaleString('id-ID')}</strong>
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
                  {isCorrect ? 'Hitungan Tepat!' : 'Kurang Tepat!'}
                </strong>
                <span style={{ fontSize: '0.85rem', color: '#fff' }}>
                  Kembalian = Rp {trx.paidAmount.toLocaleString('id-ID')} - Rp {totalPrice.toLocaleString('id-ID')} = <strong>Rp {trx.expectedChange.toLocaleString('id-ID')}</strong>
                </span>
              </div>

              {isCorrect ? (
                <button onClick={handleNext} className="btn-primary" style={{ padding: '8px 18px', fontSize: '0.85rem', gap: '6px' }}>
                  Lanjut <ChevronRight size={16} />
                </button>
              ) : (
                <button onClick={() => { setSelectedChange(null); setIsCorrect(null); }} className="btn-secondary" style={{ padding: '8px 14px', fontSize: '0.85rem' }}>
                  Coba Lagi
                </button>
              )}
            </div>
          )}

          {/* Options */}
          {isCorrect === null && (
            <div>
              <span style={{ fontSize: '0.8rem', color: 'var(--emerald-300)', fontWeight: 700, display: 'block', textAlign: 'center', marginBottom: '8px' }}>
                BERAPA UANG KEMBALIAN YANG HARUS DIBERIKAN KASIR?
              </span>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px', maxWidth: '460px', margin: '0 auto' }}>
                {trx.options.map(val => (
                  <button
                    key={val}
                    onClick={() => handleSelect(val)}
                    className="btn-secondary"
                    style={{ padding: '14px', fontSize: '1.05rem', fontWeight: 800, justifyContent: 'center' }}
                  >
                    Rp {val.toLocaleString('id-ID')}
                  </button>
                ))}
              </div>
            </div>
          )}
        </>
      ) : (
        <div style={{ padding: '36px 20px', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
          <div style={{ fontSize: '3.5rem' }}>🛒</div>
          <div>
            <h3 style={{ fontSize: '1.5rem', color: '#fff', margin: 0 }}>
              Semua Transaksi Kantin Tuntas Sempurna!
            </h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '6px' }}>
              Skor kasir: <strong>{score} Poin</strong>. Kamu adalah bendahara cilik kantin yang teliti dan jujur!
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

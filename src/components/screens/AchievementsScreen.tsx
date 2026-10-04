import React from 'react';
import { UserProgress } from '../../types/mission';
import { Award, Sparkles, CheckCircle2, Shield } from 'lucide-react';

interface AchievementsScreenProps {
  userProgress: UserProgress;
}

export const AchievementsScreen: React.FC<AchievementsScreenProps> = ({ userProgress }) => {
  const pilars = [
    {
      id: 'eksplorasi',
      title: 'Eksplorasi Lingkungan',
      icon: '🌱',
      score: userProgress.scores.eksplorasi,
      desc: 'Keaktifan mengamati objek nyata, menjelajah denah sekolah, dan mencoba berbagai simulasi.',
      color: '#34d399',
      border: 'rgba(52, 211, 153, 0.4)'
    },
    {
      id: 'pemahaman',
      title: 'Pemahaman Konsep Numerasi',
      icon: '⭐',
      score: userProgress.scores.pemahaman,
      desc: 'Kecakapan memahami nilai tempat, KPK/FPB, pecahan senilai, luas kisi, busur sudut, dan data.',
      color: '#fde047',
      border: 'rgba(253, 224, 71, 0.4)'
    },
    {
      id: 'strategi',
      title: 'Strategi & Penalaran',
      icon: '🧠',
      score: userProgress.scores.strategi,
      desc: 'Kemampuan memilih solusi efektif dalam tantangan kebocoran talang, efisiensi bambu, dan mitigasi banjir.',
      color: '#38bdf8',
      border: 'rgba(56, 189, 248, 0.4)'
    },
    {
      id: 'kolaborasi',
      title: 'Kolaborasi & Kerja Tim',
      icon: '🤝',
      score: userProgress.scores.kolaborasi,
      desc: 'Keterlibatan dalam aktivitas fisik unplugged bersama regu kelas (pembagian peran & sensus lapangan).',
      color: '#c4b5fd',
      border: 'rgba(196, 181, 253, 0.4)'
    },
    {
      id: 'aksi',
      title: 'Aksi Nyata Sekolah',
      icon: '🌍',
      score: userProgress.scores.aksi,
      desc: 'Komitmen nyata pembuatan eco-enzyme, penanaman pohon, biopori, kampanye tumbler, dan pengelolaan kas hijau.',
      color: '#f43f5e',
      border: 'rgba(244, 63, 94, 0.4)'
    }
  ];

  const badges = [
    { title: 'Sensus Hijau', chapter: 1, icon: '🌳', earned: !!userProgress.completedSteps['b1-s10'] },
    { title: 'Manajer Kebun', chapter: 2, icon: '🔄', earned: !!userProgress.completedSteps['b2-s10'] },
    { title: 'Laboran Takaran', chapter: 3, icon: '🍊', earned: !!userProgress.completedSteps['b3-s10'] },
    { title: 'Pelindung Pagar', chapter: 4, icon: '📏', earned: !!userProgress.completedSteps['b4-s10'] },
    { title: 'Penyelamat Lahan', chapter: 5, icon: '🌱', earned: !!userProgress.completedSteps['b5-s10'] },
    { title: 'Penakluk Sudut Air', chapter: 6, icon: '💧', earned: !!userProgress.completedSteps['b6-s10'] },
    { title: 'Master Arsitek Hijau', chapter: 7, icon: '🔺', earned: !!userProgress.completedSteps['b7-s10'] },
    { title: 'Detektif Sampah Flagship', chapter: 8, icon: '♻️', earned: !!userProgress.completedSteps['b8-s12'] },
    { title: 'Pahlawan Satu Juta Kebaikan', chapter: 9, icon: '💰', earned: !!userProgress.completedSteps['b9-s10'] },
  ];

  return (
    <div style={{
      maxWidth: '960px',
      margin: '0 auto',
      padding: '24px 16px 80px',
      display: 'flex',
      flexDirection: 'column',
      gap: '24px'
    }}>
      <div>
        <span className="badge badge-gold" style={{ marginBottom: '6px' }}>SISTEM REWARD HOLISTIK</span>
        <h1 style={{ fontSize: '2.2rem', color: '#fff' }}>Prestasi 5 Pilar BUMETIKA</h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
          Penghargaan di BUMETIKA dinilai dari proses eksplorasi, kedalaman logika, kolaborasi tim, hingga aksi nyata menyelamatkan bumi.
        </p>
      </div>

      {/* 5 Pillars Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '14px' }}>
        {pilars.map(pilar => (
          <div
            key={pilar.id}
            className="glass-panel"
            style={{
              padding: '20px',
              border: `1px solid ${pilar.border}`,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: '12px'
            }}
          >
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '2rem' }}>{pilar.icon}</span>
                <div style={{
                  fontSize: '1.6rem',
                  fontWeight: 900,
                  color: pilar.color
                }}>
                  {pilar.score} <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Poin</span>
                </div>
              </div>
              <h3 style={{ fontSize: '1.15rem', color: '#fff', marginTop: '10px' }}>{pilar.title}</h3>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '4px', lineHeight: 1.5 }}>
                {pilar.desc}
              </p>
            </div>

            <div style={{ height: '6px', background: 'rgba(255,255,255,0.08)', borderRadius: '3px', overflow: 'hidden' }}>
              <div style={{
                width: `${Math.min(100, (pilar.score / 150) * 100)}%`,
                height: '100%',
                background: pilar.color
              }} />
            </div>
          </div>
        ))}
      </div>

      {/* Chapter Badges */}
      <div>
        <h3 style={{ fontSize: '1.25rem', color: '#fff', marginBottom: '14px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Award size={22} color="#fde047" /> Lencana Misi Bab Selesai
        </h3>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(130px, 1fr))', gap: '12px' }}>
          {badges.map(b => (
            <div
              key={b.chapter}
              style={{
                background: b.earned ? 'rgba(16, 185, 129, 0.15)' : 'rgba(255, 255, 255, 0.03)',
                border: b.earned ? '1px solid #34d399' : '1px dashed rgba(255, 255, 255, 0.15)',
                borderRadius: 'var(--radius-md)',
                padding: '16px 10px',
                textAlign: 'center',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '8px',
                opacity: b.earned ? 1 : 0.4
              }}
            >
              <div style={{ fontSize: '2.4rem' }}>{b.icon}</div>
              <strong style={{ fontSize: '0.8rem', color: '#fff', lineHeight: 1.2 }}>
                {b.title}
              </strong>
              <span style={{ fontSize: '0.7rem', color: b.earned ? 'var(--emerald-300)' : 'var(--text-dim)' }}>
                {b.earned ? '✓ Terbuka' : 'Terkunci'}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

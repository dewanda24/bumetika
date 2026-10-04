import React from 'react';
import { UserProgress, Mission } from '../../types/mission';
import { Sparkles, Compass, Play, Award, Trees, Droplet, Sun, ArrowRight, ShieldCheck, Lock, Gamepad2 } from 'lucide-react';

interface HomeScreenProps {
  missions: Mission[];
  userProgress: UserProgress;
  onSelectMission: (missionId: number) => void;
  onNavigateTab: (tab: 'missions' | 'arcade' | 'achievements' | 'progress' | 'teacher') => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({
  missions,
  userProgress,
  onSelectMission,
  onNavigateTab
}) => {
  // Find current active mission (first unlocked mission with incomplete steps, or chapter 1)
  const activeChapterId = userProgress.currentChapterId || 1;
  const activeMission = missions.find(m => m.chapter === activeChapterId) || missions[0];
  const activeStepIdx = userProgress.activeStepPerChapter[activeMission.chapter] ?? 0;

  const totalPoints = 
    userProgress.scores.eksplorasi +
    userProgress.scores.pemahaman +
    userProgress.scores.strategi +
    userProgress.scores.kolaborasi +
    userProgress.scores.aksi;

  return (
    <div style={{
      maxWidth: '960px',
      margin: '0 auto',
      padding: '24px 16px 80px',
      display: 'flex',
      flexDirection: 'column',
      gap: '24px'
    }}>
      {/* Hero Welcome Banner */}
      <div className="glass-panel-elevated" style={{
        padding: '32px 24px',
        position: 'relative',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        gap: '16px'
      }}>
        {/* Glow corner */}
        <div style={{
          position: 'absolute',
          top: '-60px',
          right: '-60px',
          width: '200px',
          height: '200px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(52, 211, 153, 0.35), transparent 70%)',
          pointerEvents: 'none'
        }} />

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span className="badge badge-emerald">BUMETIKA v2 — EDISI 2026</span>
          <span className="badge badge-gold">PWA & APK READY</span>
        </div>

        <div>
          <h1 style={{ fontSize: '2.4rem', color: '#fff', lineHeight: 1.2 }}>
            Selamat Datang, <span style={{ color: 'var(--emerald-400)' }}>Penjaga Bumi!</span>
          </h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.05rem', marginTop: '6px', maxWidth: '600px' }}>
            Matematika adalah kekuatanmu untuk menyelamatkan sekolah dan bumi. Jelajahi 9 misi numerasi kontekstual lingkungan hidup.
          </p>
        </div>

        {/* Quick Resume Active Mission Card */}
        <div style={{
          background: 'rgba(255, 255, 255, 0.05)',
          border: '1px solid var(--border-active)',
          borderRadius: 'var(--radius-lg)',
          padding: '20px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '16px',
          marginTop: '8px'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div style={{
              width: '56px',
              height: '56px',
              borderRadius: '16px',
              background: activeMission.gradient,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '2rem'
            }}>
              {activeMission.icon}
            </div>
            <div>
              <span style={{ fontSize: '0.75rem', color: 'var(--emerald-300)', fontWeight: 700, textTransform: 'uppercase' }}>
                MISI SEDANG BERLANGSUNG
              </span>
              <h3 style={{ fontSize: '1.2rem', color: '#fff' }}>
                Bab {activeMission.chapter}: {activeMission.title}
              </h3>
              <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                Tahap {activeStepIdx + 1} dari {activeMission.steps.length}: {activeMission.steps[activeStepIdx]?.title}
              </span>
            </div>
          </div>

          <button
            onClick={() => onSelectMission(activeMission.id)}
            className="btn-primary"
            style={{ padding: '14px 24px', fontSize: '1rem' }}
          >
            <Play size={18} fill="#fff" /> Lanjutkan Misi Ini
          </button>
        </div>
      </div>

      {/* Arcade Playground Quick Banner */}
      <div 
        onClick={() => onNavigateTab('arcade')}
        className="glass-panel"
        style={{
          padding: '18px 24px',
          background: 'linear-gradient(135deg, rgba(56, 189, 248, 0.12), rgba(16, 185, 129, 0.15))',
          border: '1.5px solid rgba(56, 189, 248, 0.4)',
          borderRadius: '20px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '16px',
          cursor: 'pointer',
          transition: 'all 0.2s ease'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{
            width: '52px',
            height: '52px',
            borderRadius: '16px',
            background: 'linear-gradient(135deg, #0284c7, #10b981)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '1.8rem',
            boxShadow: '0 8px 18px rgba(0,0,0,0.3)'
          }}>
            🎮
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span className="badge badge-sky" style={{ fontSize: '0.7rem' }}>FITUR BARU</span>
              <span className="badge badge-gold" style={{ fontSize: '0.7rem' }}>9 MINI GAME</span>
            </div>
            <h3 style={{ fontSize: '1.15rem', color: '#fff', margin: '4px 0 2px' }}>
              Arena Simulator Matematika Bebas
            </h3>
            <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
              Mainkan simulator Bab 1–9 langsung tanpa batas alur cerita misi!
            </span>
          </div>
        </div>

        <button
          className="btn-primary"
          style={{ padding: '10px 20px', fontSize: '0.9rem', gap: '6px' }}
        >
          <Gamepad2 size={16} /> Buka Arena <ArrowRight size={14} />
        </button>
      </div>

      {/* 5 Pilar Reward Summary */}
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
          <h3 style={{ fontSize: '1.2rem', color: '#fff', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Award size={20} color="#fde047" /> Skor Capaian 5 Pilar Bumi
          </h3>
          <button
            onClick={() => onNavigateTab('achievements')}
            style={{ background: 'none', color: 'var(--emerald-400)', fontSize: '0.85rem', fontWeight: 600 }}
          >
            Lihat Detail <ArrowRight size={14} />
          </button>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '10px' }}>
          {[
            { label: 'Eksplorasi', icon: '🌱', score: userProgress.scores.eksplorasi, color: '#34d399' },
            { label: 'Pemahaman', icon: '⭐', score: userProgress.scores.pemahaman, color: '#fde047' },
            { label: 'Strategi', icon: '🧠', score: userProgress.scores.strategi, color: '#38bdf8' },
            { label: 'Kolaborasi', icon: '🤝', score: userProgress.scores.kolaborasi, color: '#c4b5fd' },
            { label: 'Aksi Nyata', icon: '🌍', score: userProgress.scores.aksi, color: '#f43f5e' },
          ].map(pilar => (
            <div
              key={pilar.label}
              className="glass-panel"
              style={{
                padding: '16px',
                textAlign: 'center',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '4px'
              }}
            >
              <span style={{ fontSize: '1.6rem' }}>{pilar.icon}</span>
              <strong style={{ fontSize: '1.4rem', color: '#fff' }}>{pilar.score}</strong>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{pilar.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Featured Chapters Spotlight */}
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
          <h3 style={{ fontSize: '1.2rem', color: '#fff', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Compass size={20} color="#34d399" /> Misi Pilihan Utama
          </h3>
          <button
            onClick={() => onNavigateTab('missions')}
            style={{ background: 'none', color: 'var(--emerald-400)', fontSize: '0.85rem', fontWeight: 600 }}
          >
            Buka Semua 9 Bab <ArrowRight size={14} />
          </button>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '14px' }}>
          {/* Bab 1 */}
          {(() => {
            const isUnlocked = userProgress.unlockedChapters.includes(1);
            return (
              <div
                className="glass-panel"
                onClick={() => isUnlocked && onSelectMission(1)}
                style={{ 
                  padding: '20px', 
                  cursor: isUnlocked ? 'pointer' : 'not-allowed', 
                  transition: 'transform 0.2s ease',
                  opacity: isUnlocked ? 1 : 0.65
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                  <span className="badge badge-emerald">BAB 1 • SENSUS</span>
                  {!isUnlocked && <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '4px' }}><Lock size={12} /> Terkunci</span>}
                </div>
                <h4 style={{ fontSize: '1.1rem', color: '#fff', margin: '6px 0' }}>🌳 Sensus Hijau</h4>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                  Menyusun dan membandingkan data aset sekolah s.d. 100.000 dengan Sensus Builder.
                </p>
              </div>
            );
          })()}

          {/* Bab 3 */}
          {(() => {
            const isUnlocked = userProgress.unlockedChapters.includes(3);
            return (
              <div
                className="glass-panel"
                onClick={() => {
                  if (isUnlocked) {
                    onSelectMission(3);
                  } else {
                    onNavigateTab('missions');
                  }
                }}
                style={{ 
                  padding: '20px', 
                  cursor: isUnlocked ? 'pointer' : 'not-allowed', 
                  transition: 'transform 0.2s ease',
                  opacity: isUnlocked ? 1 : 0.65,
                  position: 'relative'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                  <span className="badge badge-gold">BAB 3 • PECAHAN INTI</span>
                  {!isUnlocked && (
                    <span style={{ fontSize: '0.75rem', color: '#fca5a5', display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <Lock size={12} /> Selesaikan Bab 2
                    </span>
                  )}
                </div>
                <h4 style={{ fontSize: '1.1rem', color: '#fff', margin: '6px 0' }}>🍊 Laboratorium Takaran</h4>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                  Formula eco-enzyme 1:3:10 dan pecahan senilai pada tabung Fraction Lab.
                </p>
              </div>
            );
          })()}

          {/* Bab 8 */}
          {(() => {
            const isUnlocked = userProgress.unlockedChapters.includes(8);
            return (
              <div
                className="glass-panel"
                onClick={() => {
                  if (isUnlocked) {
                    onSelectMission(8);
                  } else {
                    onNavigateTab('missions');
                  }
                }}
                style={{ 
                  padding: '20px', 
                  cursor: isUnlocked ? 'pointer' : 'not-allowed', 
                  transition: 'transform 0.2s ease',
                  opacity: isUnlocked ? 1 : 0.65,
                  position: 'relative'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                  <span className="badge badge-sky">BAB 8 • FLAGSHIP 12 TAHAP</span>
                  {!isUnlocked && (
                    <span style={{ fontSize: '0.75rem', color: '#fca5a5', display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <Lock size={12} /> Selesaikan Bab 7
                    </span>
                  )}
                </div>
                <h4 style={{ fontSize: '1.1rem', color: '#fff', margin: '6px 0' }}>♻️ Detektif Sampah</h4>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                  Observasi → Tebakan → AI Camera Scan → Turus → Bar Chart → Kebijakan Kantin.
                </p>
              </div>
            );
          })()}
        </div>
      </div>
    </div>
  );
};

import React, { useState } from 'react';
import { Mission, UserProgress } from '../../types/mission';
import { Lock, CheckCircle2, ChevronRight, Sparkles, Play, Filter } from 'lucide-react';

interface MissionsScreenProps {
  missions: Mission[];
  userProgress: UserProgress;
  onSelectMission: (missionId: number) => void;
}

export const MissionsScreen: React.FC<MissionsScreenProps> = ({
  missions,
  userProgress,
  onSelectMission
}) => {
  const [filter, setFilter] = useState<'all' | 'unlocked' | 'completed'>('all');

  const filteredMissions = missions.filter(mission => {
    const isUnlocked = userProgress.unlockedChapters.includes(mission.chapter);
    const activeStepIdx = userProgress.activeStepPerChapter[mission.chapter] ?? 0;
    const totalSteps = mission.steps.length;
    const isCompleted = activeStepIdx >= totalSteps - 1 && userProgress.completedSteps[`${mission.steps[totalSteps - 1]?.id}`];

    if (filter === 'unlocked') return isUnlocked && !isCompleted;
    if (filter === 'completed') return isCompleted;
    return true;
  });

  return (
    <div style={{
      maxWidth: '960px',
      margin: '0 auto',
      padding: '24px 16px 80px',
      display: 'flex',
      flexDirection: 'column',
      gap: '24px'
    }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '16px' }}>
        <div>
          <span className="badge badge-emerald" style={{ marginBottom: '6px' }}>PETA MISI BUMI</span>
          <h1 style={{ fontSize: '2.2rem', color: '#fff' }}>9 Bab Misi Numerasi Utuh</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
            Setiap bab dirancang dengan alur investigasi mandiri dan simulasi matematika kontekstual.
          </p>
        </div>

        {/* Filter Pills (GAP-13) */}
        <div style={{ display: 'flex', gap: '8px', background: 'rgba(255,255,255,0.05)', padding: '4px', borderRadius: '12px', border: '1px solid var(--border-subtle)' }}>
          <button
            onClick={() => setFilter('all')}
            style={{
              padding: '6px 14px',
              fontSize: '0.85rem',
              borderRadius: '8px',
              border: 'none',
              background: filter === 'all' ? 'var(--emerald-500)' : 'transparent',
              color: filter === 'all' ? '#fff' : 'var(--text-muted)',
              cursor: 'pointer',
              fontWeight: 600
            }}
          >
            Semua ({missions.length})
          </button>
          <button
            onClick={() => setFilter('unlocked')}
            style={{
              padding: '6px 14px',
              fontSize: '0.85rem',
              borderRadius: '8px',
              border: 'none',
              background: filter === 'unlocked' ? 'var(--emerald-500)' : 'transparent',
              color: filter === 'unlocked' ? '#fff' : 'var(--text-muted)',
              cursor: 'pointer',
              fontWeight: 600
            }}
          >
            Misi Terbuka
          </button>
          <button
            onClick={() => setFilter('completed')}
            style={{
              padding: '6px 14px',
              fontSize: '0.85rem',
              borderRadius: '8px',
              border: 'none',
              background: filter === 'completed' ? 'var(--emerald-500)' : 'transparent',
              color: filter === 'completed' ? '#fff' : 'var(--text-muted)',
              cursor: 'pointer',
              fontWeight: 600
            }}
          >
            Selesai
          </button>
        </div>
      </div>

      {/* 9 Missions Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '16px' }}>
        {filteredMissions.map(mission => {
          const isUnlocked = userProgress.unlockedChapters.includes(mission.chapter);
          const activeStepIdx = userProgress.activeStepPerChapter[mission.chapter] ?? 0;
          const totalSteps = mission.steps.length;
          const progressPercent = Math.min(100, Math.round((activeStepIdx / totalSteps) * 100));
          const isCompleted = activeStepIdx >= totalSteps - 1 && userProgress.completedSteps[`${mission.steps[totalSteps - 1]?.id}`];

          return (
            <div
              key={mission.id}
              className="glass-panel"
              onClick={() => {
                if (isUnlocked) onSelectMission(mission.id);
              }}
              style={{
                padding: '24px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '16px',
                cursor: isUnlocked ? 'pointer' : 'not-allowed',
                opacity: isUnlocked ? 1 : 0.6,
                position: 'relative',
                overflow: 'hidden',
                transition: 'transform 0.2s ease, border-color 0.2s ease'
              }}
            >
              {/* Subtle accent bar on top */}
              <div style={{
                position: 'absolute',
                top: 0, left: 0, right: 0, height: '4px',
                background: isUnlocked ? mission.gradient : 'rgba(255,255,255,0.1)'
              }} />

              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <span className="badge badge-emerald" style={{ fontSize: '0.7rem' }}>
                    BAB {mission.chapter} • {mission.mathBadge}
                  </span>
                  {!isUnlocked ? (
                    <Lock size={18} color="#64748b" />
                  ) : isCompleted ? (
                    <CheckCircle2 size={20} color="#34d399" />
                  ) : null}
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginTop: '10px' }}>
                  <span style={{ fontSize: '2rem' }}>{mission.icon}</span>
                  <div>
                    <h3 style={{ fontSize: '1.25rem', color: '#fff', lineHeight: 1.2 }}>{mission.title}</h3>
                    <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{mission.subtitle}</span>
                  </div>
                </div>

                <p style={{ fontSize: '0.85rem', color: '#cbd5e1', marginTop: '12px', lineHeight: 1.5 }}>
                  {mission.problemStatement.slice(0, 110)}...
                </p>
              </div>

              {/* Progress Tracker */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem' }}>
                  <span style={{ color: 'var(--text-dim)' }}>
                    {isCompleted ? 'Selesai Sempurna' : `${activeStepIdx}/${totalSteps} Tahap`}
                  </span>
                  <strong style={{ color: isCompleted ? '#34d399' : 'var(--emerald-400)' }}>
                    {isCompleted ? '100%' : `${progressPercent}%`}
                  </strong>
                </div>

                <div style={{ height: '6px', background: 'rgba(255,255,255,0.08)', borderRadius: '3px', overflow: 'hidden' }}>
                  <div style={{
                    width: isCompleted ? '100%' : `${progressPercent}%`,
                    height: '100%',
                    background: mission.gradient
                  }} />
                </div>

                <button
                  disabled={!isUnlocked}
                  className={isCompleted ? 'btn-secondary' : 'btn-primary'}
                  style={{
                    width: '100%',
                    padding: '10px',
                    fontSize: '0.9rem',
                    marginTop: '4px'
                  }}
                >
                  {isUnlocked ? (
                    <>
                      <Play size={16} /> {isCompleted ? 'Ulangi Misi' : activeStepIdx > 0 ? 'Lanjutkan Misi' : 'Mulai Misi'}
                    </>
                  ) : (
                    'Selesaikan Bab Sebelumnya'
                  )}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

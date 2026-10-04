import React from 'react';
import { Mission, UserProgress } from '../../types/mission';
import { CheckCircle2, Circle, ArrowRight, Play, BookOpen, Heart, Award } from 'lucide-react';

interface ProgressScreenProps {
  missions: Mission[];
  userProgress: UserProgress;
  onSelectMission: (missionId: number) => void;
}

export const ProgressScreen: React.FC<ProgressScreenProps> = ({
  missions,
  userProgress,
  onSelectMission
}) => {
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
        <span className="badge badge-emerald" style={{ marginBottom: '6px' }}>LOG PERJALANAN BELAJAR</span>
        <h1 style={{ fontSize: '2.2rem', color: '#fff' }}>Perkembangan & Catatan Siswa</h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
          Pantau setiap langkah detail dari 9 bab dan baca kembali jurnal refleksi serta aksi lingkunganmu.
        </p>
      </div>

      {/* Chapters Detailed Step Progress */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        {missions.map(mission => {
          const activeStepIdx = userProgress.activeStepPerChapter[mission.chapter] ?? 0;
          const totalSteps = mission.steps.length;
          const progressPercent = Math.min(100, Math.round((activeStepIdx / totalSteps) * 100));

          return (
            <div
              key={mission.id}
              className="glass-panel"
              style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '16px' }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <span style={{ fontSize: '2rem' }}>{mission.icon}</span>
                  <div>
                    <h3 style={{ fontSize: '1.2rem', color: '#fff' }}>
                      Bab {mission.chapter}: {mission.title}
                    </h3>
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                      Topik: {mission.mathTopic}
                    </span>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <strong style={{ fontSize: '1.2rem', color: 'var(--emerald-400)' }}>
                    {progressPercent}%
                  </strong>
                  <button
                    onClick={() => onSelectMission(mission.id)}
                    className="btn-primary"
                    style={{ padding: '8px 16px', fontSize: '0.85rem' }}
                  >
                    <Play size={14} fill="#fff" /> Lanjutkan Bab Ini
                  </button>
                </div>
              </div>

              {/* Progress bar */}
              <div style={{ height: '8px', background: 'rgba(255,255,255,0.08)', borderRadius: '4px', overflow: 'hidden' }}>
                <div style={{ width: `${progressPercent}%`, height: '100%', background: mission.gradient }} />
              </div>

              {/* Step by Step Breakdown list (UX Spesifik yang diminta) */}
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
                gap: '8px',
                background: 'rgba(0,0,0,0.25)',
                padding: '12px',
                borderRadius: 'var(--radius-md)'
              }}>
                {mission.steps.map((st, idx) => {
                  const isDone = idx < activeStepIdx || userProgress.completedSteps[st.id];
                  const isCurrent = idx === activeStepIdx;

                  return (
                    <div
                      key={st.id}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        fontSize: '0.8rem',
                        color: isDone ? '#fff' : isCurrent ? '#fde047' : 'var(--text-dim)'
                      }}
                    >
                      {isDone ? (
                        <CheckCircle2 size={15} color="#34d399" />
                      ) : (
                        <Circle size={15} color={isCurrent ? '#fde047' : 'rgba(255,255,255,0.2)'} />
                      )}
                      <span style={{ fontWeight: isCurrent ? 700 : 400 }}>
                        {st.type === 'plug_interactive' ? (st.simulatorType?.replace('_', ' ') || 'Simulator') : st.type.replace('_', ' ')}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

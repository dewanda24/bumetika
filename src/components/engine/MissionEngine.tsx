import React, { useState, useEffect } from 'react';
import { Mission, MissionStep, UserProgress } from '../../types/mission';
import { StepRenderer } from './StepRenderer';
import { markStepCompleted, saveReflectionNote, saveActionNote } from '../../services/storage';
import { ArrowLeft, ChevronLeft, ChevronRight, Award, Compass, Sparkles, CheckCircle2 } from 'lucide-react';

interface MissionEngineProps {
  mission: Mission;
  userProgress: UserProgress;
  onBackToMissions: () => void;
  onProgressUpdated: (updated: UserProgress) => void;
}

export const MissionEngine: React.FC<MissionEngineProps> = ({
  mission,
  userProgress,
  onBackToMissions,
  onProgressUpdated
}) => {
  // Check if student has already started this chapter
  const savedStepIndex = userProgress.activeStepPerChapter[mission.chapter] ?? 0;
  
  // State for Briefing screen vs Step screen
  // If active step is 0 and no steps completed yet in this chapter, show briefing first
  const hasStarted = userProgress.completedSteps[`${mission.steps[0]?.id}`] || savedStepIndex > 0;
  const [showBriefing, setShowBriefing] = useState<boolean>(!hasStarted);

  // Active step index
  const [currentStepIdx, setCurrentStepIdx] = useState<number>(savedStepIndex);

  // When mission changes, restore step
  useEffect(() => {
    const idx = userProgress.activeStepPerChapter[mission.chapter] ?? 0;
    setCurrentStepIdx(idx);
    const started = userProgress.completedSteps[`${mission.steps[0]?.id}`] || idx > 0;
    setShowBriefing(!started);
  }, [mission.chapter]);

  const currentStep = mission.steps[currentStepIdx] || mission.steps[0];
  const totalSteps = mission.steps.length;
  const progressPercent = Math.round(((currentStepIdx + 1) / totalSteps) * 100);

  const handleStepComplete = () => {
    // If we're at the last step (complete), return to missions hub and mark chapter complete
    const isCompleted = currentStep.type === 'complete' || currentStepIdx >= totalSteps - 1;
    if (isCompleted) {
      const updated = markStepCompleted(mission.chapter, currentStep.id, currentStep.reward, currentStepIdx, true);
      onProgressUpdated(updated);
      onBackToMissions();
      return;
    }

    const nextIdx = currentStepIdx + 1;
    const updated = markStepCompleted(mission.chapter, currentStep.id, currentStep.reward, nextIdx, false);
    onProgressUpdated(updated);
    setCurrentStepIdx(nextIdx);
  };

  const handlePrevStep = () => {
    if (currentStepIdx > 0) {
      setCurrentStepIdx(prev => prev - 1);
    }
  };

  const handleSaveReflection = (text: string) => {
    saveReflectionNote(currentStep.id, text);
  };

  const handleSaveAction = (text: string) => {
    saveActionNote(currentStep.id, text);
  };

  // ========================================================
  // VIEW A: MISSION BRIEFING CARD (UX Baru Yang Diminta)
  // ========================================================
  if (showBriefing) {
    return (
      <div style={{
        maxWidth: '680px',
        width: '100%',
        margin: '0 auto',
        padding: '24px 16px',
        display: 'flex',
        flexDirection: 'column',
        gap: '20px'
      }}>
        <button
          onClick={onBackToMissions}
          className="btn-secondary"
          style={{ alignSelf: 'flex-start', padding: '8px 14px', fontSize: '0.85rem' }}
        >
          <ArrowLeft size={16} /> Kembali ke Peta Misi
        </button>

        {/* The Briefing Card */}
        <div className="glass-panel-elevated" style={{
          padding: '32px 28px',
          display: 'flex',
          flexDirection: 'column',
          gap: '20px',
          position: 'relative',
          overflow: 'hidden'
        }}>
          {/* Subtle top gradient glow */}
          <div style={{
            position: 'absolute',
            top: 0, left: 0, right: 0, height: '6px',
            background: mission.gradient
          }} />

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '16px' }}>
            <div>
              <span className="badge badge-emerald" style={{ marginBottom: '8px' }}>
                BAB {mission.chapter} — {mission.mathBadge}
              </span>
              <h1 style={{ fontSize: '2rem', color: '#fff', margin: '4px 0' }}>
                {mission.icon} {mission.title}
              </h1>
              <span style={{ fontSize: '1rem', color: 'var(--text-muted)' }}>
                {mission.subtitle}
              </span>
            </div>
            <div style={{
              width: '64px',
              height: '64px',
              borderRadius: '20px',
              background: 'rgba(255,255,255,0.06)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '2.4rem',
              border: '1px solid var(--border-subtle)'
            }}>
              {mission.icon}
            </div>
          </div>

          <div style={{
            background: 'rgba(255, 255, 255, 0.04)',
            borderLeft: '4px solid var(--emerald-400)',
            padding: '16px 20px',
            borderRadius: '0 12px 12px 0',
            fontSize: '1.05rem',
            fontStyle: 'italic',
            color: '#e2e8f0',
            lineHeight: 1.6
          }}>
            "{mission.storyIntro}"
          </div>

          <div>
            <span style={{ fontSize: '0.85rem', color: 'var(--emerald-400)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              🎯 TARGET MISI BUMETIKA
            </span>
            <p style={{ color: '#fff', fontSize: '0.95rem', marginTop: '6px', lineHeight: 1.6 }}>
              {mission.problemStatement}
            </p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 600 }}>
              Capaian Numerasi & Aksi:
            </span>
            {mission.learningGoals.map((goal, idx) => (
              <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.85rem', color: '#cbd5e1' }}>
                <CheckCircle2 size={16} color="#34d399" />
                <span>{goal}</span>
              </div>
            ))}
          </div>

          {/* Progress bar info */}
          <div style={{ marginTop: '10px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: 'var(--text-dim)', marginBottom: '6px' }}>
              <span>Status Misi:</span>
              <span>{savedStepIndex}/{totalSteps} Tahap ({Math.round((savedStepIndex / totalSteps) * 100)}%)</span>
            </div>
            <div style={{ height: '8px', background: 'rgba(255,255,255,0.08)', borderRadius: '4px', overflow: 'hidden' }}>
              <div style={{ width: `${(savedStepIndex / totalSteps) * 100}%`, height: '100%', background: mission.gradient }} />
            </div>
          </div>

          <button
            onClick={() => setShowBriefing(false)}
            className="btn-primary"
            style={{
              padding: '16px',
              fontSize: '1.1rem',
              width: '100%',
              marginTop: '10px',
              boxShadow: '0 8px 24px rgba(16, 185, 129, 0.4)'
            }}
          >
            <Sparkles size={20} />
            {savedStepIndex > 0 ? `Lanjutkan Tahap ${savedStepIndex + 1}` : 'Mulai Misi Bab Ini!'}
          </button>
        </div>
      </div>
    );
  }

  // ========================================================
  // VIEW B: STEP SCREEN (StepRenderer Single Step Flow)
  // ========================================================
  return (
    <div style={{ width: '100%', display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      {/* Sticky Mission Engine Header */}
      <header style={{
        position: 'sticky',
        top: 0,
        zIndex: 50,
        background: 'rgba(7, 25, 19, 0.95)',
        backdropFilter: 'blur(16px)',
        borderBottom: '1px solid var(--border-subtle)',
        padding: '12px 20px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '16px'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <button
            onClick={() => setShowBriefing(true)}
            className="btn-secondary"
            style={{ padding: '8px 12px', fontSize: '0.85rem' }}
          >
            <ArrowLeft size={16} /> Briefing
          </button>
          <div>
            <h4 style={{ fontSize: '0.95rem', color: '#fff', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <span>{mission.icon}</span> Bab {mission.chapter}: {mission.title}
            </h4>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
              Tahap {currentStepIdx + 1} dari {totalSteps} ({progressPercent}%)
            </span>
          </div>
        </div>

        {/* Mini Step Progress Bar */}
        <div style={{ width: '140px', display: 'none' }} className="desktop-progress">
          <div style={{ height: '6px', background: 'rgba(255,255,255,0.1)', borderRadius: '3px', overflow: 'hidden' }}>
            <div style={{ width: `${progressPercent}%`, height: '100%', background: mission.gradient }} />
          </div>
        </div>

        {/* Step Nav Jump buttons */}
        <div style={{ display: 'flex', gap: '6px' }}>
          <button
            onClick={handlePrevStep}
            disabled={currentStepIdx === 0}
            className="btn-secondary"
            style={{ padding: '8px', opacity: currentStepIdx === 0 ? 0.3 : 1 }}
            title="Langkah Sebelumnya"
          >
            <ChevronLeft size={18} />
          </button>
          <button
            onClick={onBackToMissions}
            className="btn-secondary"
            style={{ padding: '8px 12px', fontSize: '0.8rem' }}
          >
            Keluar Misi
          </button>
        </div>
      </header>

      {/* Main Dynamic Step Content */}
      <main style={{ flex: 1, padding: '24px 16px', display: 'flex', justifyContent: 'center' }}>
        <StepRenderer
          step={currentStep}
          chapterNumber={mission.chapter}
          onStepComplete={handleStepComplete}
          onSaveReflection={handleSaveReflection}
          onSaveAction={handleSaveAction}
        />
      </main>
    </div>
  );
};

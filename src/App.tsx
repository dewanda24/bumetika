import React, { useState, useEffect } from 'react';
import { BUMETIKA_MISSIONS } from './data/missions';
import { UserProgress } from './types/mission';
import { getStoredProgress, setCurrentChapter } from './services/storage';

// Screens
import { HomeScreen } from './components/screens/HomeScreen';
import { MissionsScreen } from './components/screens/MissionsScreen';
import { AchievementsScreen } from './components/screens/AchievementsScreen';
import { ProgressScreen } from './components/screens/ProgressScreen';
import { TeacherScreen } from './components/screens/TeacherScreen';
import { ArcadeScreen } from './components/screens/ArcadeScreen';
import { MissionEngine } from './components/engine/MissionEngine';
import { ClassroomSessionEngine } from './components/classroom/ClassroomSessionEngine';

// Icons
import { Home, Compass, Award, BarChart2, Users, Lock, ShieldCheck, Play, X, Monitor, Gamepad2 } from 'lucide-react';
import { soundEffects } from './services/audioService';
import { CHAPTER_CLASSROOM_DATA } from './data/classroomCurriculum';

export function App() {
  const [activeTab, setActiveTab] = useState<'home' | 'missions' | 'arcade' | 'achievements' | 'progress' | 'teacher'>('home');
  const [selectedMissionId, setSelectedMissionId] = useState<number | null>(null);
  const [activeClassroomChapter, setActiveClassroomChapter] = useState<number | null>(null);
  const [userProgress, setUserProgress] = useState<UserProgress>(getStoredProgress());

  // IFP Launcher Modal with PIN Verification
  const [showIfpModal, setShowIfpModal] = useState<boolean>(false);
  const [isTeacherAuthed, setIsTeacherAuthed] = useState<boolean>(() => {
    return sessionStorage.getItem('bumetika_teacher_auth') === 'true';
  });
  const [ifpEnteredPin, setIfpEnteredPin] = useState<string>('');
  const [ifpPinError, setIfpPinError] = useState<string>('');
  const [selectedIfpChapter, setSelectedIfpChapter] = useState<number>(1);

  const correctPin = localStorage.getItem('bumetika_teacher_pin') || '1234';

  const handleOpenIfpModal = () => {
    soundEffects.playTap();
    const isAuthed = sessionStorage.getItem('bumetika_teacher_auth') === 'true';
    setIsTeacherAuthed(isAuthed);
    setIfpEnteredPin('');
    setIfpPinError('');
    setShowIfpModal(true);
  };

  const handleVerifyIfpPin = (pinToTest?: string) => {
    const pin = pinToTest !== undefined ? pinToTest : ifpEnteredPin;
    if (pin === correctPin) {
      soundEffects.playSuccess();
      setIsTeacherAuthed(true);
      sessionStorage.setItem('bumetika_teacher_auth', 'true');
      setIfpPinError('');
    } else {
      soundEffects.playError();
      setIfpPinError('PIN salah! Silakan masukkan 4-digit PIN guru.');
      setIfpEnteredPin('');
    }
  };

  const handleIfpKeypadPress = (val: string) => {
    soundEffects.playTap();
    setIfpPinError('');
    if (val === 'C') {
      setIfpEnteredPin('');
    } else if (val === 'OK') {
      handleVerifyIfpPin();
    } else {
      if (ifpEnteredPin.length < 6) {
        const next = ifpEnteredPin + val;
        setIfpEnteredPin(next);
        if (next.length === 4) {
          handleVerifyIfpPin(next);
        }
      }
    }
  };

  const handleLaunchIfpSession = (chapterId: number) => {
    soundEffects.playSuccess();
    setShowIfpModal(false);
    setActiveClassroomChapter(chapterId);
  };

  // Listen to hash changes if any
  useEffect(() => {
    const handleHash = () => {
      const hash = window.location.hash;
      if (hash === '#misi' || hash === '#missions') {
        setActiveTab('missions');
      } else if (hash === '#arcade' || hash === '#game' || hash === '#games') {
        setActiveTab('arcade');
      } else if (hash === '#bab8') {
        setSelectedMissionId(8);
      } else if (hash === '#ifp' || hash === '#kelas') {
        handleOpenIfpModal();
      }
    };
    handleHash();
    window.addEventListener('hashchange', handleHash);
    return () => window.removeEventListener('hashchange', handleHash);
  }, []);

  const handleSelectMission = (missionId: number) => {
    setSelectedMissionId(missionId);
    const mission = BUMETIKA_MISSIONS.find(m => m.id === missionId);
    if (mission) {
      const updated = setCurrentChapter(mission.chapter);
      setUserProgress(updated);
    }
  };

  const handleBackToMissions = () => {
    setSelectedMissionId(null);
    setActiveTab('missions');
  };

  const handleProgressUpdated = (updated: UserProgress) => {
    setUserProgress(updated);
  };

  // If Classroom 80-min Session is actively launched on IFP
  if (activeClassroomChapter !== null) {
    return (
      <ClassroomSessionEngine
        initialChapterId={activeClassroomChapter}
        onExitSession={() => setActiveClassroomChapter(null)}
      />
    );
  }

  // If a mission is actively opened by student, delegate whole screen to MissionEngine
  const selectedMission = BUMETIKA_MISSIONS.find(m => m.id === selectedMissionId);
  if (selectedMission) {
    return (
      <MissionEngine
        mission={selectedMission}
        userProgress={userProgress}
        onBackToMissions={handleBackToMissions}
        onProgressUpdated={handleProgressUpdated}
      />
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', position: 'relative' }}>
      {/* ========================================================
          MODAL: IFP CLASSROOM LAUNCHER WITH PIN GATE
      ======================================================== */}
      {showIfpModal && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(0, 0, 0, 0.82)',
          backdropFilter: 'blur(10px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 100,
          padding: '16px'
        }}>
          <div className="glass-panel-elevated" style={{
            maxWidth: '480px',
            width: '100%',
            padding: '28px 24px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
            gap: '16px',
            border: '2px solid var(--border-active)',
            borderRadius: '24px',
            boxShadow: '0 20px 50px rgba(0,0,0,0.7)',
            position: 'relative'
          }}>
            {/* Close Button */}
            <button
              onClick={() => setShowIfpModal(false)}
              style={{
                position: 'absolute',
                top: '16px',
                right: '16px',
                background: 'rgba(255,255,255,0.06)',
                border: '1px solid var(--border-subtle)',
                borderRadius: '50%',
                width: '36px',
                height: '36px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--text-muted)',
                cursor: 'pointer'
              }}
            >
              <X size={18} />
            </button>

            {!isTeacherAuthed ? (
              // ================= STEP 1: PIN AUTHENTICATION =================
              <>
                <div style={{
                  width: '64px',
                  height: '64px',
                  borderRadius: '20px',
                  background: 'rgba(16, 185, 129, 0.15)',
                  border: '1.5px solid var(--emerald-400)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  <Lock size={32} color="#34d399" />
                </div>

                <div>
                  <span className="badge badge-sky" style={{ marginBottom: '8px' }}>
                    🔒 OTORITAS GURU DIBUTUHKAN
                  </span>
                  <h2 style={{ fontSize: '1.4rem', color: '#fff', margin: '6px 0' }}>
                    Akses Sesi Kelas IFP
                  </h2>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: 1.4 }}>
                    Sesi IFP 80 Menit adalah orkestrator pembelajaran terpandu guru. Masukkan 4-digit PIN Guru untuk memulai.
                  </p>
                </div>

                {/* PIN Dots indicator */}
                <div style={{ display: 'flex', gap: '14px', margin: '4px 0' }}>
                  {[0, 1, 2, 3].map(idx => (
                    <div
                      key={idx}
                      style={{
                        width: '18px',
                        height: '18px',
                        borderRadius: '50%',
                        border: '2px solid var(--emerald-400)',
                        background: ifpEnteredPin.length > idx ? 'var(--emerald-400)' : 'transparent',
                        transition: 'all 0.2s ease'
                      }}
                    />
                  ))}
                </div>

                {ifpPinError && (
                  <div style={{
                    color: '#fda4af',
                    fontSize: '0.82rem',
                    background: 'rgba(244,63,94,0.15)',
                    padding: '6px 14px',
                    borderRadius: '8px',
                    border: '1px solid rgba(244,63,94,0.3)'
                  }}>
                    {ifpPinError}
                  </div>
                )}

                {/* Keypad */}
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(3, 1fr)',
                  gap: '8px',
                  width: '100%',
                  maxWidth: '260px'
                }}>
                  {['1', '2', '3', '4', '5', '6', '7', '8', '9', 'C', '0', 'OK'].map(key => (
                    <button
                      key={key}
                      onClick={() => handleIfpKeypadPress(key)}
                      className={key === 'OK' ? 'btn-primary' : 'btn-secondary'}
                      style={{
                        height: '48px',
                        fontSize: '1.2rem',
                        fontWeight: 700,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        padding: 0
                      }}
                    >
                      {key}
                    </button>
                  ))}
                </div>

                <span style={{ fontSize: '0.75rem', color: 'var(--text-dim)' }}>
                  💡 PIN Bawaan: <strong>1234</strong>
                </span>
              </>
            ) : (
              // ================= STEP 2: CHAPTER SELECTOR & LAUNCH =================
              <>
                <div style={{
                  width: '64px',
                  height: '64px',
                  borderRadius: '20px',
                  background: 'linear-gradient(135deg, rgba(56, 189, 248, 0.2), rgba(16, 185, 129, 0.2))',
                  border: '1.5px solid var(--sky-blue)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  <Monitor size={32} color="#38bdf8" />
                </div>

                <div>
                  <span className="badge badge-emerald" style={{ marginBottom: '8px' }}>
                    <ShieldCheck size={12} /> AKSES TERVERIFIKASI
                  </span>
                  <h2 style={{ fontSize: '1.4rem', color: '#fff', margin: '6px 0' }}>
                    Pilih Bab Sesi IFP Kelas
                  </h2>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                    Alokasi 80 Menit • 9 Fase Interaktif • Dual Timer • Polling Diagnostik
                  </p>
                </div>

                {/* Chapter Select List */}
                <div style={{ width: '100%', textAlign: 'left' }}>
                  <label style={{ fontSize: '0.8rem', color: 'var(--emerald-300)', fontWeight: 600, display: 'block', marginBottom: '6px' }}>
                    Materi Pembelajaran Hari Ini:
                  </label>
                  <select
                    value={selectedIfpChapter}
                    onChange={(e) => setSelectedIfpChapter(Number(e.target.value))}
                    style={{
                      width: '100%',
                      background: '#041610',
                      border: '1.5px solid var(--border-active)',
                      borderRadius: '12px',
                      padding: '12px 14px',
                      color: '#fff',
                      fontSize: '0.95rem',
                      fontFamily: 'inherit',
                      outline: 'none',
                      cursor: 'pointer'
                    }}
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9].map(ch => {
                      const data = CHAPTER_CLASSROOM_DATA[ch];
                      return (
                        <option key={ch} value={ch} style={{ background: '#071f16', color: '#fff' }}>
                          Bab {ch} — {data?.chapterTitle || `Misi Bab ${ch}`}
                        </option>
                      );
                    })}
                  </select>
                </div>

                {/* Chapter Highlight Box */}
                {(() => {
                  const chData = CHAPTER_CLASSROOM_DATA[selectedIfpChapter];
                  return (
                    <div style={{
                      width: '100%',
                      background: 'rgba(255, 255, 255, 0.04)',
                      border: '1px solid var(--border-subtle)',
                      borderRadius: '12px',
                      padding: '12px 16px',
                      textAlign: 'left'
                    }}>
                      <div style={{ fontSize: '0.78rem', color: 'var(--emerald-400)', fontWeight: 700 }}>
                        FOKUS MATEMATIKA & LINGKUNGAN:
                      </div>
                      <div style={{ fontSize: '0.9rem', color: '#fff', marginTop: '4px', fontWeight: 600 }}>
                        {chData?.chapterTitle}
                      </div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '4px' }}>
                        Tersedia 3 Soal Pre-Test, Roda Misteri, Simulator IFP, dan LKPD Meja.
                      </div>
                    </div>
                  );
                })()}

                {/* Actions */}
                <div style={{ display: 'flex', gap: '10px', width: '100%', marginTop: '8px' }}>
                  <button
                    onClick={() => setShowIfpModal(false)}
                    className="btn-secondary"
                    style={{ flex: 1, padding: '12px' }}
                  >
                    Batal
                  </button>
                  <button
                    onClick={() => handleLaunchIfpSession(selectedIfpChapter)}
                    className="btn-primary"
                    style={{ flex: 2, padding: '12px', fontSize: '1rem' }}
                  >
                    <Play size={18} fill="#fff" /> Luncurkan di IFP
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* Top Application Header */}
      <header style={{
        position: 'sticky',
        top: 0,
        zIndex: 40,
        background: 'rgba(7, 25, 19, 0.92)',
        backdropFilter: 'blur(16px)',
        borderBottom: '1px solid var(--border-subtle)',
        padding: '14px 20px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }} onClick={() => setActiveTab('home')}>
          <div style={{
            width: '38px',
            height: '38px',
            borderRadius: '10px',
            background: 'linear-gradient(135deg, #10b981, #059669)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '1.3rem'
          }}>
            🌱
          </div>
          <div>
            <h2 style={{ fontSize: '1.2rem', color: '#fff', letterSpacing: '-0.02em', lineHeight: 1 }}>
              BUMETIKA <span style={{ fontSize: '0.75rem', color: 'var(--emerald-400)' }}>v2</span>
            </h2>
            <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
              Numerasi Lingkungan Hidup
            </span>
          </div>
        </div>

        {/* Top Actions: Arena Game, IFP Quick Trigger, and Score */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
          <button
            onClick={() => setActiveTab('arcade')}
            className="btn-secondary"
            style={{
              padding: '6px 12px',
              fontSize: '0.8rem',
              gap: '6px',
              borderColor: activeTab === 'arcade' ? 'var(--emerald-400)' : 'rgba(52, 211, 153, 0.4)',
              background: activeTab === 'arcade' ? 'rgba(16, 185, 129, 0.25)' : 'rgba(255, 255, 255, 0.04)'
            }}
            title="Buka 22 Game Numerasi Lingkungan"
          >
            <Gamepad2 size={15} color="#34d399" />
            <span style={{ color: activeTab === 'arcade' ? '#fff' : 'var(--emerald-300)', fontWeight: 700 }}>
              Arena Game (22)
            </span>
          </button>

          <button
            onClick={handleOpenIfpModal}
            className="btn-secondary"
            style={{ padding: '6px 12px', fontSize: '0.8rem', gap: '4px', borderColor: 'rgba(56, 189, 248, 0.4)' }}
            title="Buka Sesi Kelas 80 Menit di IFP (Akses Guru)"
          >
            🖥️ <span style={{ color: 'var(--sky-blue)' }}>Sesi IFP</span>
          </button>

          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            background: 'rgba(255,255,255,0.06)',
            border: '1px solid var(--border-subtle)',
            padding: '6px 14px',
            borderRadius: 'var(--radius-full)'
          }}>
            <span style={{ fontSize: '0.85rem' }}>⭐</span>
            <span style={{ fontSize: '0.85rem', fontWeight: 700, color: '#fde047' }}>
              {userProgress.scores.eksplorasi +
                userProgress.scores.pemahaman +
                userProgress.scores.strategi +
                userProgress.scores.kolaborasi +
                userProgress.scores.aksi} Poin
            </span>
          </div>
        </div>
      </header>

      {/* Main Tab Screen Content */}
      <main style={{ flex: 1 }}>
        {activeTab === 'home' && (
          <HomeScreen
            missions={BUMETIKA_MISSIONS}
            userProgress={userProgress}
            onSelectMission={handleSelectMission}
            onNavigateTab={(tab) => setActiveTab(tab)}
          />
        )}
        {activeTab === 'missions' && (
          <MissionsScreen
            missions={BUMETIKA_MISSIONS}
            userProgress={userProgress}
            onSelectMission={handleSelectMission}
          />
        )}
        {activeTab === 'arcade' && (
          <ArcadeScreen
            onBackToHome={() => setActiveTab('home')}
          />
        )}
        {activeTab === 'achievements' && (
          <AchievementsScreen
            userProgress={userProgress}
          />
        )}
        {activeTab === 'progress' && (
          <ProgressScreen
            missions={BUMETIKA_MISSIONS}
            userProgress={userProgress}
            onSelectMission={handleSelectMission}
          />
        )}
        {activeTab === 'teacher' && (
          <TeacherScreen
            userProgress={userProgress}
            onProgressReset={(fresh) => setUserProgress(fresh)}
            onLaunchClassroomSession={(chapterId) => setActiveClassroomChapter(chapterId)}
          />
        )}
      </main>

      {/* Floating Bottom Navigation Bar (PWA Mobile-First + IFP Friendly) */}
      <nav style={{
        position: 'fixed',
        bottom: 0,
        left: 0,
        right: 0,
        width: '100%',
        maxWidth: '760px',
        margin: '0 auto',
        zIndex: 50,
        background: 'rgba(7, 25, 19, 0.96)',
        backdropFilter: 'blur(20px)',
        borderTop: '1px solid var(--border-subtle)',
        display: 'flex',
        justifyContent: 'space-around',
        padding: '8px 10px 12px',
        borderTopLeftRadius: '24px',
        borderTopRightRadius: '24px',
        boxShadow: '0 -10px 30px rgba(0,0,0,0.5)'
      }}>
        {[
          { key: 'home' as const, label: 'Beranda', icon: Home },
          { key: 'missions' as const, label: '9 Misi', icon: Compass },
          { key: 'arcade' as const, label: 'Arena Game', icon: Gamepad2 },
          { key: 'achievements' as const, label: 'Prestasi', icon: Award },
          { key: 'progress' as const, label: 'Kemajuan', icon: BarChart2 },
          { key: 'teacher' as const, label: 'Guru & IFP', icon: Users },
        ].map(tab => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.key;

          return (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              style={{
                flex: 1,
                background: 'none',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '4px',
                padding: '6px 4px',
                color: isActive ? 'var(--emerald-400)' : 'var(--text-dim)',
                transition: 'all 0.2s ease',
                position: 'relative'
              }}
            >
              {isActive && (
                <div style={{
                  position: 'absolute',
                  top: '-8px',
                  width: '24px',
                  height: '3px',
                  background: 'var(--emerald-400)',
                  borderRadius: '2px'
                }} />
              )}
              <Icon size={22} color={isActive ? '#34d399' : '#64748b'} />
              <span style={{
                fontSize: '0.72rem',
                fontWeight: isActive ? 700 : 500,
                letterSpacing: '-0.01em'
              }}>
                {tab.label}
              </span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}

export default App;

import React, { useState, useEffect } from 'react';
import { 
  ClassroomPhaseId, ClassroomPhase, StudentTeam, 
  ClassroomSessionState 
} from '../../types/classroom';
import { CLASSROOM_PHASES, CHAPTER_CLASSROOM_DATA } from '../../data/classroomCurriculum';
import { BUMETIKA_MISSIONS } from '../../data/missions';
import { soundEffects } from '../../services/audioService';
import { saveClassroomSession, getClassroomSession, clearClassroomSession } from '../../services/storage';

// Icons
import { 
  Play, Pause, RotateCcw, ChevronLeft, ChevronRight, 
  Users, Award, Sparkles, CheckCircle2, Maximize, Minimize, 
  Volume2, Clock, ThumbsUp, Heart, Smile, HelpCircle, 
  BookOpen, UserCheck, Flame, X, Printer, TrendingUp, Shuffle, Plus, Minus
} from 'lucide-react';
import confetti from 'canvas-confetti';

// Special IFP Classroom Tools
import { MysteryWheel } from './MysteryWheel';
import { ClassPuzzleChallenge } from './ClassPuzzleChallenge';
import { PrintableClassroomMaterials } from './PrintableClassroomMaterials';

// Simulators for Main Game phase
import { SensusBuilder } from '../simulators/SensusBuilder';
import { CalendarSimulator } from '../simulators/CalendarSimulator';
import { FractionLab } from '../simulators/FractionLab';
import { GardenBuilder } from '../simulators/GardenBuilder';
import { GridBuilder } from '../simulators/GridBuilder';
import { DigitalProtractor } from '../simulators/DigitalProtractor';
import { ShapeBuilder } from '../simulators/ShapeBuilder';
import { WasteDetective } from '../simulators/WasteDetective';
import { BudgetBuilder } from '../simulators/BudgetBuilder';

interface ClassroomSessionEngineProps {
  initialChapterId: number;
  onExitSession: () => void;
}

const DEFAULT_STUDENT_ROSTER = [
  'Aisyah', 'Budi', 'Cantika', 'Dafa', 'Edo',
  'Farel', 'Gita', 'Hafiz', 'Intan', 'Joko',
  'Kirana', 'Lutfi', 'Maya', 'Nabil', 'Olivia',
  'Panji', 'Qori', 'Rizky', 'Siti', 'Taufik'
];

const ECO_TEAM_PRESETS: StudentTeam[] = [
  {
    id: 't1',
    name: 'Regu Trembesi',
    icon: '🌳',
    roles: { reader: 'Aisyah', recorder: 'Budi', strategist: 'Cantika', operator: 'Dafa', presenter: 'Edo' },
    score: 10,
    missionCompleted: false
  },
  {
    id: 't2',
    name: 'Regu Mahoni',
    icon: '🌲',
    roles: { reader: 'Farel', recorder: 'Gita', strategist: 'Hafiz', operator: 'Intan', presenter: 'Joko' },
    score: 10,
    missionCompleted: false
  },
  {
    id: 't3',
    name: 'Regu Beringin',
    icon: '🌿',
    roles: { reader: 'Kirana', recorder: 'Lutfi', strategist: 'Maya', operator: 'Nabil', presenter: 'Olivia' },
    score: 10,
    missionCompleted: false
  },
  {
    id: 't4',
    name: 'Regu Cemara',
    icon: '🌱',
    roles: { reader: 'Panji', recorder: 'Qori', strategist: 'Rizky', operator: 'Siti', presenter: 'Taufik' },
    score: 10,
    missionCompleted: false
  },
  {
    id: 't5',
    name: 'Regu Bambu',
    icon: '🎋',
    roles: { reader: 'Umar', recorder: 'Vina', strategist: 'Wawan', operator: 'Xenia', presenter: 'Yusuf' },
    score: 10,
    missionCompleted: false
  },
  {
    id: 't6',
    name: 'Regu Palem',
    icon: '🌴',
    roles: { reader: 'Zahra', recorder: 'Adit', strategist: 'Bella', operator: 'Candra', presenter: 'Dewi' },
    score: 10,
    missionCompleted: false
  }
];

export const ClassroomSessionEngine: React.FC<ClassroomSessionEngineProps> = ({
  initialChapterId,
  onExitSession
}) => {
  const [selectedChapter, setSelectedChapter] = useState<number>(initialChapterId || 1);
  
  // GAP-29: Load persisted session if available
  const initialSavedSession = React.useMemo(() => getClassroomSession(initialChapterId), [initialChapterId]);

  const [currentPhaseIdx, setCurrentPhaseIdx] = useState<number>(() => initialSavedSession?.currentPhaseIdx ?? 0);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);

  // Classroom Modals
  const [showMysteryWheel, setShowMysteryWheel] = useState<boolean>(false);
  const [showClassPuzzle, setShowClassPuzzle] = useState<boolean>(false);
  const [showPrintMaterials, setShowPrintMaterials] = useState<boolean>(false);
  const [showRosterModal, setShowRosterModal] = useState<boolean>(false);

  // Default Session Timer (80 minutes = 4800 seconds)
  const [timeRemaining, setTimeRemaining] = useState<number>(() => initialSavedSession?.timeRemaining ?? 80 * 60);
  const [isTimerRunning, setIsTimerRunning] = useState<boolean>(false);

  // Phase Timer (Countdown per specific phase)
  const currentPhase = CLASSROOM_PHASES[currentPhaseIdx];
  const [phaseTimeRemaining, setPhaseTimeRemaining] = useState<number>(() => initialSavedSession?.phaseTimeRemaining ?? (currentPhase?.defaultMinutes ?? 5) * 60);

  // Chapter curriculum & assessment data fallback
  const chapterData = CHAPTER_CLASSROOM_DATA[selectedChapter] || CHAPTER_CLASSROOM_DATA[1];
  const missionInfo = BUMETIKA_MISSIONS.find(m => m.chapter === selectedChapter) || BUMETIKA_MISSIONS[0];

  // Mood Check Tally State
  const [moodVotes, setMoodVotes] = useState<{ semangat: number; penasaran: number; tenang: number; butuh_dukungan: number }>(() => initialSavedSession?.moodCounts ?? {
    semangat: 0,
    penasaran: 0,
    tenang: 0,
    butuh_dukungan: 0
  });

  // Pre-Assessment Tally (questionId -> count of students per option [A, B, C, D])
  const [preTally, setPreTally] = useState<Record<string, number[]>>(() => initialSavedSession?.preTally ?? {});
  const [showPreResults, setShowPreResults] = useState<boolean>(false);

  // Post-Assessment Tally
  const [postTally, setPostTally] = useState<Record<string, number[]>>(() => initialSavedSession?.postTally ?? {});
  const [showPostResults, setShowPostResults] = useState<boolean>(false);

  // Exit Confirmation Modal State (GAP-14)
  const [showExitConfirm, setShowExitConfirm] = useState<boolean>(false);

  // Student Roster
  const [rosterText, setRosterText] = useState<string>(DEFAULT_STUDENT_ROSTER.join(', '));

  // Teams & Roles State (GAP-11: Dynamic 3 to 6 eco-teams)
  const [teams, setTeams] = useState<StudentTeam[]>(() => initialSavedSession?.teams ?? ECO_TEAM_PRESETS.slice(0, 4));

  const [activeTeamIdx, setActiveTeamIdx] = useState<number>(0);

  // GAP-29: Auto-Save Session Progress to LocalStorage
  useEffect(() => {
    saveClassroomSession(selectedChapter, {
      chapterId: selectedChapter,
      currentPhaseIdx,
      timeRemaining,
      phaseTimeRemaining,
      moodCounts: moodVotes,
      preTally,
      postTally,
      teams,
      savedAt: new Date().toISOString()
    });
  }, [selectedChapter, currentPhaseIdx, timeRemaining, phaseTimeRemaining, moodVotes, preTally, postTally, teams]);

  // Timer Effect with School Bell Sound (GAP-20: type-safe interval)
  useEffect(() => {
    let interval: ReturnType<typeof setInterval> | null = null;
    if (isTimerRunning && timeRemaining > 0) {
      interval = setInterval(() => {
        setTimeRemaining(prev => Math.max(0, prev - 1));
        setPhaseTimeRemaining(prev => {
          if (prev === 1) {
            soundEffects.playSchoolBell();
          }
          return Math.max(0, prev - 1);
        });
      }, 1000);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isTimerRunning, timeRemaining]);

  // GAP-07: Listen to fullscreen change (sync with ESC key)
  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, []);

  // Update phase timer when phase changes
  const handleSelectPhase = (idx: number) => {
    soundEffects.playTap();
    setCurrentPhaseIdx(idx);
    setPhaseTimeRemaining(CLASSROOM_PHASES[idx].defaultMinutes * 60);
  };

  const handleNextPhase = () => {
    soundEffects.playTap();
    if (currentPhaseIdx < CLASSROOM_PHASES.length - 1) {
      handleSelectPhase(currentPhaseIdx + 1);
    } else {
      soundEffects.playSuccess();
      confetti({ particleCount: 140, spread: 90, origin: { y: 0.5 } });
      clearClassroomSession(selectedChapter);
    }
  };

  const handlePrevPhase = () => {
    soundEffects.playTap();
    if (currentPhaseIdx > 0) {
      handleSelectPhase(currentPhaseIdx - 1);
    }
  };

  // Fullscreen toggle
  const toggleFullscreen = () => {
    soundEffects.playTap();
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
      setIsFullscreen(true);
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen().catch(() => {});
      }
      setIsFullscreen(false);
    }
  };

  // Rotate Roles function (Joyful Learning Requirement)
  const rotateRoles = () => {
    soundEffects.playTap();
    setTeams(prevTeams => 
      prevTeams.map(team => ({
        ...team,
        roles: {
          reader: team.roles.presenter,
          recorder: team.roles.reader,
          strategist: team.roles.recorder,
          operator: team.roles.strategist,
          presenter: team.roles.operator
        }
      }))
    );
  };

  // Shuffle teams and roles from roster
  const handleShuffleTeams = () => {
    soundEffects.playTap();
    const names = rosterText
      .split(/[,;\n]+/)
      .map(s => s.trim())
      .filter(Boolean);

    // Shuffle names
    const shuffled = [...names];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }

    // Assign to teams with round-robin support for > 20 students (GAP-24)
    const teamMembers: string[][] = teams.map(() => []);
    shuffled.forEach((name, i) => {
      teamMembers[i % teams.length].push(name);
    });

    const newTeams = teams.map((team, idx) => {
      const members = teamMembers[idx] || [];
      return {
        ...team,
        roles: {
          reader: members[0] || `Siswa ${idx * 5 + 1}`,
          recorder: members[1] || `Siswa ${idx * 5 + 2}`,
          strategist: members.length > 5 ? `${members[2]} & ${members.slice(5).join(', ')}` : (members[2] || `Siswa ${idx * 5 + 3}`),
          operator: members[3] || `Siswa ${idx * 5 + 4}`,
          presenter: members[4] || `Siswa ${idx * 5 + 5}`
        }
      };
    });

    setTeams(newTeams);
    soundEffects.playSuccess();
    setShowRosterModal(false);
  };

  // Format time MM:SS
  const formatTime = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const rem = secs % 60;
    return `${mins.toString().padStart(2, '0')}:${rem.toString().padStart(2, '0')}`;
  };

  const activeTeam = teams[activeTeamIdx];

  // Helper to adjust tally counts for Pre/Post polling
  const adjustTally = (
    stage: 'pre' | 'post', 
    qId: string, 
    optIdx: number, 
    delta: number
  ) => {
    soundEffects.playTap();
    if (stage === 'pre') {
      setPreTally(prev => {
        const cur = prev[qId] || [0, 0, 0, 0];
        const next = [...cur];
        next[optIdx] = Math.max(0, (next[optIdx] || 0) + delta);
        return { ...prev, [qId]: next };
      });
    } else {
      setPostTally(prev => {
        const cur = prev[qId] || [0, 0, 0, 0];
        const next = [...cur];
        next[optIdx] = Math.max(0, (next[optIdx] || 0) + delta);
        return { ...prev, [qId]: next };
      });
    }
  };

  // Calculate Growth Scores (Pre vs Post Assessment)
  let totalPreCorrectVotes = 0;
  let totalPreTotalVotes = 0;
  chapterData.preAssessment.forEach(q => {
    const tally = preTally[q.id] || [0, 0, 0, 0];
    const correctCount = tally[q.correctIdx] || 0;
    const totalCount = tally.reduce((a, b) => a + b, 0);
    totalPreCorrectVotes += correctCount;
    totalPreTotalVotes += totalCount;
  });
  // GAP-15: Accurate percentage, 0 if no votes cast yet (not a fake 45%)
  const preScorePercent = totalPreTotalVotes > 0 
    ? Math.round((totalPreCorrectVotes / totalPreTotalVotes) * 100) 
    : 0;

  let totalPostCorrectVotes = 0;
  let totalPostTotalVotes = 0;
  chapterData.postAssessment.forEach(q => {
    const tally = postTally[q.id] || [0, 0, 0, 0];
    const correctCount = tally[q.correctIdx] || 0;
    const totalCount = tally.reduce((a, b) => a + b, 0);
    totalPostCorrectVotes += correctCount;
    totalPostTotalVotes += totalCount;
  });
  // GAP-15: Accurate percentage, 0 if no votes cast yet (not a fake 92%)
  const postScorePercent = totalPostTotalVotes > 0 
    ? Math.round((totalPostCorrectVotes / totalPostTotalVotes) * 100) 
    : 0;

  const growthDifference = Math.max(0, postScorePercent - preScorePercent);

  return (
    <div style={{
      width: '100%',
      minHeight: '100vh',
      background: 'radial-gradient(circle at 50% 20%, #0d3829 0%, #041610 100%)',
      color: '#fff',
      display: 'flex',
      flexDirection: 'column',
      fontFamily: 'var(--font-heading)'
    }}>
      {/* ========================================================
          MODALS: MYSTERY WHEEL, CLASS PUZZLE, PRINT MATERIALS, ROSTER
      ======================================================== */}
      {showMysteryWheel && (
        <MysteryWheel
          teams={teams.map(t => ({ name: t.name, icon: t.icon }))}
          onResult={(winner) => {
            const foundIdx = teams.findIndex(t => t.name === winner);
            if (foundIdx !== -1) setActiveTeamIdx(foundIdx);
          }}
          onClose={() => setShowMysteryWheel(false)}
        />
      )}

      {showClassPuzzle && (
        <ClassPuzzleChallenge
          chapterId={selectedChapter}
          onClose={() => setShowClassPuzzle(false)}
        />
      )}

      {showPrintMaterials && (
        <PrintableClassroomMaterials
          initialChapterId={selectedChapter}
          teams={teams}
          onClose={() => setShowPrintMaterials(false)}
        />
      )}

      {/* Roster Management Modal */}
      {showRosterModal && (
        <div style={{
          position: 'fixed',
          top: 0, left: 0, right: 0, bottom: 0,
          background: 'rgba(0,0,0,0.85)',
          backdropFilter: 'blur(8px)',
          zIndex: 130,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '20px'
        }}>
          <div className="glass-panel-elevated" style={{
            maxWidth: '650px',
            width: '100%',
            padding: '30px',
            display: 'flex',
            flexDirection: 'column',
            gap: '16px'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <Users size={28} color="#34d399" />
                <h3 style={{ fontSize: '1.4rem', color: '#fff', margin: 0 }}>
                  Daftar Absen Roster & Kocok Regu
                </h3>
              </div>
              <button onClick={() => setShowRosterModal(false)} className="btn-secondary" style={{ padding: '6px 12px' }}>
                <X size={18} />
              </button>
            </div>

            <p style={{ fontSize: '0.95rem', color: 'var(--text-muted)' }}>
              Tempel atau ketik daftar nama murid kelas V Anda (pisahkan dengan koma atau baris baru). Sistem akan membaginya secara adil ke 4 regu dan 5 peran:
            </p>

            <textarea
              value={rosterText}
              onChange={(e) => setRosterText(e.target.value)}
              rows={5}
              style={{
                width: '100%',
                background: '#041610',
                border: '1.5px solid var(--border-active)',
                borderRadius: '12px',
                padding: '14px',
                color: '#fff',
                fontSize: '1rem',
                fontFamily: 'inherit',
                lineHeight: 1.5
              }}
              placeholder="Contoh: Aisyah, Budi, Cantika, Dafa, Edo..."
            />

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
              <button
                onClick={() => setRosterText(DEFAULT_STUDENT_ROSTER.join(', '))}
                className="btn-secondary"
                style={{ padding: '10px 16px' }}
              >
                Reset Nama Standar
              </button>
              <button
                onClick={handleShuffleTeams}
                className="btn-primary"
                style={{ padding: '10px 22px', fontSize: '1rem' }}
              >
                <Shuffle size={18} /> Simpan & Kocok Regu
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================
          CLASSROOM IFP HEADER (DUAL TIMERS & CONTROLS)
      ======================================================== */}
      <header style={{
        background: 'rgba(4, 22, 16, 0.95)',
        borderBottom: '2px solid rgba(16, 185, 129, 0.3)',
        padding: '12px 24px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '12px',
        zIndex: 20
      }}>
        {/* Left: Chapter & Session Info */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <button
            onClick={() => setShowExitConfirm(true)}
            className="btn-secondary"
            style={{ padding: '8px 14px', fontSize: '0.85rem' }}
            title="Keluar dari Sesi IFP"
          >
            ← Keluar IFP
          </button>

          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span className="badge badge-emerald" style={{ fontSize: '0.75rem' }}>
                IFP MODE KELAS 80 MENIT
              </span>
              <span style={{ fontSize: '0.85rem', color: 'var(--emerald-300)', fontWeight: 600 }}>
                Bab {selectedChapter}: {chapterData.chapterTitle}
              </span>
            </div>
            <h1 style={{ fontSize: '1.25rem', color: '#fff', margin: 0 }}>
              {missionInfo.title}
            </h1>
          </div>
        </div>

        {/* Center: Dual Timers (Session & Phase) */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '16px',
          background: 'rgba(0, 0, 0, 0.4)',
          border: '1px solid var(--border-subtle)',
          padding: '6px 16px',
          borderRadius: '16px'
        }}>
          {/* Phase Countdown Timer */}
          <div style={{ textAlign: 'center' }}>
            <span style={{ fontSize: '0.7rem', color: '#34d399', textTransform: 'uppercase', letterSpacing: '0.5px', fontWeight: 800 }}>
              FASE {currentPhaseIdx + 1}:
            </span>
            <div style={{ fontSize: '1.4rem', fontWeight: 900, color: phaseTimeRemaining < 60 ? '#f43f5e' : '#fff' }}>
              {formatTime(phaseTimeRemaining)}
            </div>
          </div>

          <div style={{ width: '1px', height: '32px', background: 'rgba(255,255,255,0.1)' }} />

          {/* Total Session Timer */}
          <div style={{ textAlign: 'center' }}>
            <span style={{ fontSize: '0.7rem', color: 'var(--text-dim)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
              TOTAL SESI:
            </span>
            <div style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--text-muted)' }}>
              {formatTime(timeRemaining)}
            </div>
          </div>

          {/* Timer Play/Pause Controls */}
          <div style={{ display: 'flex', gap: '6px', marginLeft: '6px' }}>
            <button
              onClick={() => {
                soundEffects.playTap();
                setIsTimerRunning(!isTimerRunning);
              }}
              className={isTimerRunning ? 'btn-secondary' : 'btn-primary'}
              style={{ width: '38px', height: '38px', padding: 0 }}
              title={isTimerRunning ? 'Jeda Timer' : 'Jalankan Timer'}
            >
              {isTimerRunning ? <Pause size={18} /> : <Play size={18} />}
            </button>
            <button
              onClick={() => {
                soundEffects.playTap();
                setTimeRemaining(80 * 60);
                setPhaseTimeRemaining(currentPhase.defaultMinutes * 60);
              }}
              className="btn-secondary"
              style={{ width: '38px', height: '38px', padding: 0 }}
              title="Reset Timer Sesi"
            >
              <RotateCcw size={18} />
            </button>
          </div>
        </div>

        {/* Right: Gamification Tools (Wheel, Puzzle, Print, Roster) & Fullscreen */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <button
            onClick={() => {
              soundEffects.playTap();
              setShowRosterModal(true);
            }}
            className="btn-secondary"
            style={{ padding: '8px 12px', fontSize: '0.85rem', borderColor: '#a78bfa' }}
            title="Kelola Nama Siswa & Kocok Regu"
          >
            👥 <span style={{ color: '#c4b5fd' }}>Roster Murid</span>
          </button>

          <button
            onClick={() => {
              soundEffects.playTap();
              setShowMysteryWheel(true);
            }}
            className="btn-secondary"
            style={{ padding: '8px 12px', fontSize: '0.85rem', borderColor: '#fde047' }}
            title="Putar Roda Misteri untuk Pilih Tim"
          >
            🎲 <span style={{ color: '#fde047' }}>Roda Misteri</span>
          </button>

          <button
            onClick={() => {
              soundEffects.playTap();
              setShowClassPuzzle(true);
            }}
            className="btn-secondary"
            style={{ padding: '8px 12px', fontSize: '0.85rem', borderColor: '#34d399' }}
            title="Buka Misi Gembok Kelas"
          >
            🧩 <span style={{ color: '#34d399' }}>Puzzle Kelas</span>
          </button>

          <button
            onClick={() => {
              soundEffects.playTap();
              setShowPrintMaterials(true);
            }}
            className="btn-secondary"
            style={{ padding: '8px 12px', fontSize: '0.85rem', borderColor: '#38bdf8' }}
            title="Cetak Kartu Peran & LKPD"
          >
            <Printer size={16} color="#38bdf8" /> LKPD Cetak
          </button>

          <button
            onClick={toggleFullscreen}
            className="btn-secondary"
            style={{ width: '40px', height: '40px', padding: 0 }}
            title="Layar Penuh IFP"
          >
            {isFullscreen ? <Minimize size={18} /> : <Maximize size={18} />}
          </button>
        </div>
      </header>

      {/* ========================================================
          9-PHASE PROGRESSION STEPPER (LARGE FOR IFP)
      ======================================================== */}
      <nav style={{
        background: 'rgba(0, 0, 0, 0.3)',
        padding: '10px 16px',
        display: 'flex',
        gap: '8px',
        overflowX: 'auto',
        borderBottom: '1px solid rgba(255,255,255,0.06)'
      }}>
        {CLASSROOM_PHASES.map((phase, idx) => {
          const isActive = idx === currentPhaseIdx;
          const isDone = idx < currentPhaseIdx;

          return (
            <button
              key={phase.id}
              onClick={() => handleSelectPhase(idx)}
              style={{
                flex: '1',
                minWidth: '130px',
                padding: '10px 8px',
                borderRadius: '12px',
                background: isActive 
                  ? 'linear-gradient(135deg, #10b981, #059669)' 
                  : isDone 
                    ? 'rgba(52, 211, 153, 0.12)' 
                    : 'rgba(255,255,255,0.04)',
                border: isActive ? '2px solid #6ee7b7' : isDone ? '1px solid rgba(52, 211, 153, 0.3)' : '1px solid rgba(255,255,255,0.08)',
                color: isActive ? '#fff' : isDone ? '#a7f3d0' : 'var(--text-muted)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '2px',
                cursor: 'pointer',
                transition: 'all 0.2s ease'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.75rem', fontWeight: 700 }}>
                {isDone ? <CheckCircle2 size={13} color="#34d399" /> : <span>{idx + 1}.</span>}
                <span>{phase.title}</span>
              </div>
              <span style={{ fontSize: '0.68rem', opacity: 0.8 }}>
                {phase.defaultMinutes} Menit
              </span>
            </button>
          );
        })}
      </nav>

      {/* ========================================================
          MAIN STAGE: DYNAMIC 9 PHASES RENDERER
      ======================================================== */}
      <main style={{
        flex: 1,
        padding: '24px',
        maxWidth: '1300px',
        width: '100%',
        margin: '0 auto',
        display: 'flex',
        flexDirection: 'column',
        gap: '20px'
      }}>
        {/* Phase Header Card */}
        <div style={{
          background: 'rgba(16, 185, 129, 0.08)',
          border: '1px solid rgba(52, 211, 153, 0.2)',
          padding: '16px 20px',
          borderRadius: '16px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '12px'
        }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
              <span className="badge badge-emerald">FASE {currentPhaseIdx + 1} DARI 9</span>
              <span style={{ fontSize: '0.85rem', color: '#94a3b8' }}>
                Panduan Guru: {currentPhase.guideForTeacher}
              </span>
            </div>
            <h2 style={{ fontSize: '1.5rem', color: '#fff', margin: 0 }}>
              {currentPhase.objective}
            </h2>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <button
              onClick={() => soundEffects.playSchoolBell()}
              className="btn-secondary"
              style={{ padding: '8px 14px', fontSize: '0.85rem' }}
              title="Bunyikan Bel Sekolah"
            >
              🔔 Bel Kelas
            </button>
          </div>
        </div>

        {/* ====================================================
            FASE 1: WELCOME & MOOD CHECK (3 MENIT)
        ==================================================== */}
        {currentPhase.id === 'mood_check' && (
          <div className="glass-panel-elevated" style={{ padding: '36px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '24px', textAlign: 'center' }}>
            <h2 style={{ fontSize: '2.2rem', color: '#fff' }}>Bagaimana Perasaanmu Memulai Sesi Hari Ini?</h2>
            <p style={{ fontSize: '1.15rem', color: 'var(--text-muted)', maxWidth: '700px' }}>
              Siswa dapat maju bergantian menyentuh layar IFP atau mengacungkan tangan sesuai suasana hati:
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '20px', width: '100%' }}>
              {[
                { key: 'semangat' as const, label: 'Super Semangat!', icon: '🔥', count: moodVotes.semangat, color: '#f59e0b' },
                { key: 'penasaran' as const, label: 'Penasaran & Siap Misi', icon: '🧐', count: moodVotes.penasaran, color: '#10b981' },
                { key: 'tenang' as const, label: 'Tenang & Siap Belajar', icon: '🌱', count: moodVotes.tenang, color: '#38bdf8' },
                { key: 'butuh_dukungan' as const, label: 'Butuh Semangat Teman', icon: '🤝', count: moodVotes.butuh_dukungan, color: '#c4b5fd' },
              ].map(mood => (
                <button
                  key={mood.key}
                  onClick={() => {
                    soundEffects.playTap();
                    setMoodVotes(prev => ({ ...prev, [mood.key]: prev[mood.key] + 1 }));
                  }}
                  style={{
                    background: 'rgba(255,255,255,0.04)',
                    border: `2px solid ${mood.color}`,
                    borderRadius: '20px',
                    padding: '24px 16px',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '10px',
                    cursor: 'pointer',
                    transition: 'transform 0.2s ease'
                  }}
                >
                  <span style={{ fontSize: '3.5rem' }}>{mood.icon}</span>
                  <strong style={{ fontSize: '1.25rem', color: '#fff' }}>{mood.label}</strong>
                  <span style={{ fontSize: '1.8rem', fontWeight: 900, color: mood.color }}>
                    {mood.count} Siswa
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* ====================================================
            FASE 2: PRE-ASSESSMENT (POLLING SEREMPAK KELAS)
        ==================================================== */}
        {currentPhase.id === 'pre_assessment' && (
          <div className="glass-panel" style={{ padding: '32px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px' }}>
              <div>
                <h2 style={{ fontSize: '1.6rem', color: '#fff' }}>Asesmen Awal: Polling Suara Serempak Kelas</h2>
                <span style={{ fontSize: '1rem', color: 'var(--text-muted)' }}>
                  Ajak seluruh kelas angkat tangan / kartu pilihan, lalu catat cepat jumlah siswa per opsi:
                </span>
              </div>
              <button
                onClick={() => setShowPreResults(!showPreResults)}
                className="btn-secondary"
                style={{ padding: '10px 18px', fontSize: '0.95rem' }}
              >
                {showPreResults ? 'Sembunyikan Kunci' : 'Tampilkan Kunci & Penjelasan'}
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              {chapterData.preAssessment.map((q, qIdx) => {
                const questionTally = preTally[q.id] || [0, 0, 0, 0];
                const totalVotes = questionTally.reduce((a, b) => a + b, 0);

                return (
                  <div
                    key={q.id}
                    style={{
                      background: 'rgba(0,0,0,0.3)',
                      padding: '24px',
                      borderRadius: '16px',
                      border: '1px solid var(--border-subtle)'
                    }}
                  >
                    <h3 style={{ fontSize: '1.3rem', color: '#fff', marginBottom: '16px' }}>
                      {qIdx + 1}. {q.question}
                    </h3>

                    {/* 4 Options Grid with Flash Tally Counters */}
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '14px' }}>
                      {q.options.map((opt, optIdx) => {
                        const count = questionTally[optIdx] || 0;
                        const percent = totalVotes > 0 ? Math.round((count / totalVotes) * 100) : 0;
                        const isCorrect = showPreResults && optIdx === q.correctIdx;

                        return (
                          <div
                            key={optIdx}
                            style={{
                              padding: '16px',
                              borderRadius: '14px',
                              background: isCorrect 
                                ? 'rgba(16, 185, 129, 0.2)' 
                                : count > 0 
                                  ? 'rgba(56, 189, 248, 0.12)' 
                                  : 'rgba(255,255,255,0.04)',
                              border: isCorrect 
                                ? '2px solid #10b981' 
                                : count > 0 
                                  ? '1.5px solid #38bdf8' 
                                  : '1px solid rgba(255,255,255,0.1)',
                              display: 'flex',
                              flexDirection: 'column',
                              justifyContent: 'space-between',
                              gap: '12px'
                            }}
                          >
                            <div>
                              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                <span style={{ fontWeight: 800, color: '#38bdf8', fontSize: '1.1rem' }}>
                                  {String.fromCharCode(65 + optIdx)}.
                                </span>
                                <span style={{
                                  fontSize: '0.95rem',
                                  fontWeight: 800,
                                  color: isCorrect ? '#34d399' : '#fff',
                                  background: 'rgba(0,0,0,0.3)',
                                  padding: '4px 10px',
                                  borderRadius: '20px'
                                }}>
                                  {count} Siswa ({percent}%)
                                </span>
                              </div>
                              <p style={{ fontSize: '1.05rem', color: '#fff', marginTop: '6px', lineHeight: 1.4 }}>
                                {opt}
                              </p>
                            </div>

                            {/* Tally Micro Buttons for Teacher on IFP */}
                            <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
                              <button
                                onClick={() => adjustTally('pre', q.id, optIdx, -1)}
                                className="btn-secondary"
                                style={{ flex: 1, padding: '6px', fontSize: '0.85rem' }}
                                title="Kurang 1"
                              >
                                <Minus size={14} /> 1
                              </button>
                              <button
                                onClick={() => adjustTally('pre', q.id, optIdx, 1)}
                                className="btn-primary"
                                style={{ flex: 2, padding: '8px', fontSize: '0.95rem', fontWeight: 800 }}
                                title="Tambah 1 Suara Murid"
                              >
                                +1 Suara
                              </button>
                              <button
                                onClick={() => adjustTally('pre', q.id, optIdx, 5)}
                                className="btn-secondary"
                                style={{ flex: 1, padding: '6px', fontSize: '0.85rem', borderColor: '#fde047' }}
                                title="Tambah 5 Suara"
                              >
                                +5
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    {showPreResults && (
                      <div style={{ marginTop: '14px', padding: '12px 16px', background: 'rgba(16, 185, 129, 0.15)', borderRadius: '10px', color: '#6ee7b7', fontSize: '1rem' }}>
                        💡 <strong>Kunci & Konsep:</strong> Jawaban {String.fromCharCode(65 + q.correctIdx)} ({q.options[q.correctIdx]}). {q.conceptHint}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ====================================================
            FASE 3: TEAM FORMATION & 5 ROLES (5 MENIT)
        ==================================================== */}
        {currentPhase.id === 'team_formation' && (
          <div className="glass-panel" style={{ padding: '32px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
              <div>
                <h2 style={{ fontSize: '1.6rem', color: '#fff' }}>Pembagian {teams.length} Regu & Rotasi 5 Peran Siswa</h2>
                <span style={{ fontSize: '1rem', color: 'var(--text-muted)' }}>
                  Setiap murid memiliki tanggung jawab aktif yang bergiliran di setiap sesi:
                </span>
              </div>
              <div style={{ display: 'flex', gap: '10px', alignItems: 'center', flexWrap: 'wrap' }}>
                {/* GAP-11: Dynamic Team Count Selector */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', background: 'rgba(255,255,255,0.06)', padding: '4px 8px', borderRadius: '12px' }}>
                  <span style={{ fontSize: '0.8rem', color: 'var(--emerald-300)', fontWeight: 700 }}>Jumlah Regu:</span>
                  {[3, 4, 5, 6].map(count => (
                    <button
                      key={count}
                      onClick={() => {
                        soundEffects.playTap();
                        setTeams(ECO_TEAM_PRESETS.slice(0, count));
                        setActiveTeamIdx(0);
                      }}
                      style={{
                        padding: '4px 10px',
                        borderRadius: '8px',
                        border: 'none',
                        background: teams.length === count ? 'var(--emerald-500)' : 'transparent',
                        color: teams.length === count ? '#fff' : 'var(--text-muted)',
                        fontSize: '0.8rem',
                        fontWeight: 700,
                        cursor: 'pointer'
                      }}
                    >
                      {count}
                    </button>
                  ))}
                </div>

                <button
                  onClick={() => setShowRosterModal(true)}
                  className="btn-secondary"
                  style={{ padding: '10px 16px', fontSize: '0.9rem', borderColor: '#a78bfa' }}
                >
                  <Users size={16} color="#c4b5fd" /> Edit Roster Murid
                </button>
                <button
                  onClick={rotateRoles}
                  className="btn-accent"
                  style={{ padding: '10px 18px', fontSize: '0.9rem' }}
                >
                  <RotateCcw size={16} /> Putar Rotasi Peran
                </button>
              </div>
            </div>

            {/* 4 Team Cards Grid with Real Student Names */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '16px' }}>
              {teams.map((t, idx) => (
                <div
                  key={t.id}
                  onClick={() => {
                    soundEffects.playTap();
                    setActiveTeamIdx(idx);
                  }}
                  style={{
                    background: idx === activeTeamIdx ? 'rgba(16, 185, 129, 0.18)' : 'rgba(255,255,255,0.03)',
                    border: idx === activeTeamIdx ? '2px solid #34d399' : '1px solid var(--border-subtle)',
                    borderRadius: '16px',
                    padding: '20px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '12px',
                    cursor: 'pointer'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <span style={{ fontSize: '2rem' }}>{t.icon}</span>
                      <strong style={{ fontSize: '1.25rem', color: '#fff' }}>{t.name}</strong>
                    </div>
                    {idx === activeTeamIdx && <span className="badge badge-emerald">GILIRAN IFP</span>}
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '0.9rem' }}>
                    <div style={{ color: '#cbd5e1' }}>📖 <strong>Pembaca:</strong> {t.roles.reader}</div>
                    <div style={{ color: '#cbd5e1' }}>📝 <strong>Pencatat:</strong> {t.roles.recorder}</div>
                    <div style={{ color: '#cbd5e1' }}>🧠 <strong>Pemikir:</strong> {t.roles.strategist}</div>
                    <div style={{ color: '#fde047', fontWeight: 700 }}>👆 <strong>Operator IFP:</strong> {t.roles.operator}</div>
                    <div style={{ color: '#cbd5e1' }}>🗣️ <strong>Presenter:</strong> {t.roles.presenter}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ====================================================
            FASE 4: ICEBREAKER & GERAK FISIK (5 MENIT)
        ==================================================== */}
        {currentPhase.id === 'icebreaker' && (
          <div className="glass-panel-elevated" style={{ padding: '36px', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: '20px' }}>
            <div style={{ fontSize: '4.5rem' }} className="float-bounce">🤸</div>
            <span className="badge badge-gold" style={{ fontSize: '0.9rem' }}>
              {chapterData.icebreakerTask.durationText}
            </span>
            <h2 style={{ fontSize: '2.2rem', color: '#fff' }}>
              {chapterData.icebreakerTask.title}
            </h2>

            <div style={{
              background: 'rgba(0,0,0,0.35)',
              padding: '24px 32px',
              borderRadius: '20px',
              maxWidth: '800px',
              width: '100%',
              display: 'flex',
              flexDirection: 'column',
              gap: '14px',
              textAlign: 'left'
            }}>
              {chapterData.icebreakerTask.instructions.map((inst, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '14px', fontSize: '1.2rem', color: '#f1f5f9' }}>
                  <div style={{
                    width: '32px', height: '32px', borderRadius: '50%',
                    background: '#10b981', color: '#fff', display: 'flex',
                    alignItems: 'center', justifyContent: 'center', fontWeight: 800, flexShrink: 0
                  }}>
                    {i + 1}
                  </div>
                  <span>{inst}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ====================================================
            FASE 5: EXPLORE CONCEPT (12 MENIT)
        ==================================================== */}
        {currentPhase.id === 'explore_concept' && (
          <div className="glass-panel" style={{ padding: '32px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <BookOpen size={32} color="#34d399" />
              <div>
                <h2 style={{ fontSize: '1.6rem', color: '#fff' }}>
                  Eksplorasi Konsep: {missionInfo.mathTopic}
                </h2>
                <span style={{ fontSize: '1rem', color: 'var(--text-muted)' }}>
                  Ajak kelas berdialog interaktif menggunakan visual di layar:
                </span>
              </div>
            </div>

            <div style={{
              background: 'rgba(16, 185, 129, 0.1)',
              border: '2px solid rgba(52, 211, 153, 0.4)',
              padding: '24px',
              borderRadius: '16px'
            }}>
              <h3 style={{ fontSize: '1.4rem', color: '#fff', marginBottom: '8px' }}>Masalah Lingkungan Sekolah:</h3>
              <p style={{ fontSize: '1.15rem', color: '#cbd5e1', lineHeight: 1.6 }}>
                "{missionInfo.problemStatement}"
              </p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '16px' }}>
              {missionInfo.learningGoals.map((goal, idx) => (
                <div
                  key={idx}
                  style={{
                    background: 'rgba(255,255,255,0.04)',
                    padding: '20px',
                    borderRadius: '14px',
                    border: '1px solid var(--border-subtle)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px'
                  }}
                >
                  <CheckCircle2 size={24} color="#34d399" />
                  <span style={{ fontSize: '1.05rem', color: '#fff' }}>{goal}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ====================================================
            FASE 6: MAIN GAME IFP (15 MENIT)
        ==================================================== */}
        {currentPhase.id === 'main_game_ifp' && (
          <div className="glass-panel" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {/* Operator IFP Turn Banner */}
            <div style={{
              background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.25), rgba(5, 150, 105, 0.15))',
              border: '2px solid #34d399',
              padding: '16px 24px',
              borderRadius: '16px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '12px'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                <span style={{ fontSize: '2.5rem' }}>{activeTeam.icon}</span>
                <div>
                  <span style={{ fontSize: '0.8rem', color: 'var(--emerald-300)', textTransform: 'uppercase', fontWeight: 800 }}>
                    OPERATOR IFP SAAT INI DI DEPAN LAYAR:
                  </span>
                  <h3 style={{ fontSize: '1.4rem', color: '#fff' }}>
                    {activeTeam.roles.operator} ({activeTeam.name})
                  </h3>
                </div>
              </div>

              {/* Next Team Turn Button */}
              <button
                onClick={() => {
                  soundEffects.playTap();
                  setActiveTeamIdx((activeTeamIdx + 1) % teams.length);
                }}
                className="btn-accent"
                style={{ padding: '12px 20px', fontSize: '1rem' }}
              >
                Ganti Giliran Regu Berikutnya <ChevronRight size={18} />
              </button>
            </div>

            {/* Embedded Active Chapter Math Simulator */}
            <div style={{ background: 'rgba(0,0,0,0.3)', padding: '20px', borderRadius: '16px' }}>
              {selectedChapter === 1 && <SensusBuilder onValidated={() => {}} />}
              {selectedChapter === 2 && <CalendarSimulator onValidated={() => {}} />}
              {selectedChapter === 3 && <FractionLab onValidated={() => {}} />}
              {selectedChapter === 4 && <GardenBuilder onValidated={() => {}} />}
              {selectedChapter === 5 && <GridBuilder onValidated={() => {}} />}
              {selectedChapter === 6 && <DigitalProtractor onValidated={() => {}} />}
              {selectedChapter === 7 && <ShapeBuilder onValidated={() => {}} />}
              {selectedChapter === 8 && <WasteDetective subStage="tally" onValidated={() => {}} />}
              {selectedChapter === 9 && <BudgetBuilder onValidated={() => {}} />}
            </div>
          </div>
        )}

        {/* ====================================================
            FASE 7: TEAM MISSION (18 MENIT)
        ==================================================== */}
        {currentPhase.id === 'team_mission' && (
          <div className="glass-panel" style={{ padding: '32px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px' }}>
              <div>
                <span className="badge badge-sky" style={{ marginBottom: '6px' }}>MISI KERJA KELOMPOK DI MEJA</span>
                <h2 style={{ fontSize: '1.8rem', color: '#fff' }}>{chapterData.teamMissionGuide.title}</h2>
              </div>
              <button
                onClick={() => {
                  soundEffects.playTap();
                  setShowPrintMaterials(true);
                }}
                className="btn-secondary"
                style={{ padding: '10px 18px', fontSize: '0.9rem' }}
              >
                <Printer size={16} /> Buka Lembar Kerja Cetak
              </button>
            </div>

            <div style={{
              background: 'rgba(0,0,0,0.35)',
              padding: '24px',
              borderRadius: '16px',
              border: '1px solid var(--border-subtle)',
              fontSize: '1.15rem',
              color: '#f8fafc',
              lineHeight: 1.6
            }}>
              <strong>Instruksi Meja Regu:</strong> {chapterData.teamMissionGuide.missionPrompt}
            </div>

            <div>
              <h3 style={{ fontSize: '1.1rem', color: 'var(--emerald-400)', marginBottom: '10px' }}>
                Bahan & Alat Peraga yang Digunakan:
              </h3>
              <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                {chapterData.teamMissionGuide.materials.map((m, i) => (
                  <span key={i} className="badge badge-emerald" style={{ fontSize: '0.95rem', padding: '8px 14px' }}>
                    📦 {m}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h3 style={{ fontSize: '1.1rem', color: '#fde047', marginBottom: '10px' }}>
                Target Output Presentasi Kelompok:
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {chapterData.teamMissionGuide.expectedDeliverables.map((d, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '1.05rem', color: '#cbd5e1' }}>
                    <CheckCircle2 size={18} color="#34d399" />
                    <span>{d}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ====================================================
            FASE 8: SHOWTIME / PRESENTASI (7 MENIT)
        ==================================================== */}
        {currentPhase.id === 'showtime' && (
          <div className="glass-panel" style={{ padding: '32px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <h2 style={{ fontSize: '1.8rem', color: '#fff' }}>Showtime & Berbagi Strategi Kelompok</h2>
            <p style={{ fontSize: '1.1rem', color: 'var(--text-muted)' }}>
              Presenter maju ke depan kelas untuk memaparkan hasil kerja tim:
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '16px' }}>
              {teams.map((t, idx) => (
                <div
                  key={t.id}
                  style={{
                    background: 'rgba(255,255,255,0.04)',
                    padding: '20px',
                    borderRadius: '16px',
                    border: '1px solid var(--border-subtle)',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    gap: '14px'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <span style={{ fontSize: '2.5rem' }}>{t.icon}</span>
                    <div>
                      <strong style={{ fontSize: '1.2rem', color: '#fff' }}>{t.name}</strong>
                      <div style={{ fontSize: '0.9rem', color: '#fde047' }}>🗣️ {t.roles.presenter}</div>
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      soundEffects.playTap();
                      setTeams(prev => prev.map((tm, i) => i === idx ? { ...tm, missionCompleted: !tm.missionCompleted } : tm));
                    }}
                    className={t.missionCompleted ? 'btn-primary' : 'btn-secondary'}
                    style={{ width: '100%', padding: '12px' }}
                  >
                    {t.missionCompleted ? '✓ Presentasi Selesai' : 'Beri Tepuk Tangan & Sah'}
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ====================================================
            FASE 9: POST-ASSESSMENT & GROWTH ANALYTICS (8 MENIT)
        ==================================================== */}
        {currentPhase.id === 'post_assessment' && (
          <div className="glass-panel-elevated" style={{ padding: '36px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px' }}>
              <div>
                <span className="badge badge-emerald">PENUTUP SESI 80 MENIT</span>
                <h2 style={{ fontSize: '1.8rem', color: '#fff', marginTop: '4px' }}>
                  Post-Assessment: Polling Pemahaman Akhir Kelas
                </h2>
              </div>
              <button
                onClick={() => setShowPostResults(!showPostResults)}
                className="btn-secondary"
                style={{ padding: '10px 18px', fontSize: '0.95rem' }}
              >
                {showPostResults ? 'Sembunyikan Pembahasan' : 'Lihat Pembahasan Lengkap'}
              </button>
            </div>

            {/* Questions List with Tally */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              {chapterData.postAssessment.map((q, idx) => {
                const questionTally = postTally[q.id] || [0, 0, 0, 0];
                const totalVotes = questionTally.reduce((a, b) => a + b, 0);

                return (
                  <div key={q.id} style={{ background: 'rgba(0,0,0,0.3)', padding: '24px', borderRadius: '16px' }}>
                    <h3 style={{ fontSize: '1.3rem', color: '#fff', marginBottom: '14px' }}>
                      {idx + 1}. {q.question}
                    </h3>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '12px' }}>
                      {q.options.map((opt, oIdx) => {
                        const count = questionTally[oIdx] || 0;
                        const percent = totalVotes > 0 ? Math.round((count / totalVotes) * 100) : 0;
                        const isCorrect = showPostResults && oIdx === q.correctIdx;

                        return (
                          <div
                            key={oIdx}
                            style={{
                              padding: '16px',
                              borderRadius: '12px',
                              background: isCorrect 
                                ? 'rgba(16, 185, 129, 0.25)' 
                                : count > 0 
                                  ? 'rgba(56, 189, 248, 0.12)' 
                                  : 'rgba(255,255,255,0.04)',
                              border: isCorrect 
                                ? '2px solid #10b981' 
                                : count > 0 
                                  ? '1.5px solid #38bdf8' 
                                  : '1px solid rgba(255,255,255,0.1)',
                              display: 'flex',
                              flexDirection: 'column',
                              justifyContent: 'space-between',
                              gap: '12px'
                            }}
                          >
                            <div>
                              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                <span style={{ fontWeight: 800, color: '#38bdf8' }}>{String.fromCharCode(65 + oIdx)}.</span>
                                <span style={{ fontSize: '0.9rem', fontWeight: 800, color: isCorrect ? '#34d399' : '#fff' }}>
                                  {count} Siswa ({percent}%)
                                </span>
                              </div>
                              <p style={{ fontSize: '1rem', color: '#fff', marginTop: '6px' }}>
                                {opt}
                              </p>
                            </div>

                            <div style={{ display: 'flex', gap: '6px' }}>
                              <button
                                onClick={() => adjustTally('post', q.id, oIdx, -1)}
                                className="btn-secondary"
                                style={{ flex: 1, padding: '6px' }}
                              >
                                <Minus size={14} />
                              </button>
                              <button
                                onClick={() => adjustTally('post', q.id, oIdx, 1)}
                                className="btn-primary"
                                style={{ flex: 2, padding: '8px', fontWeight: 700 }}
                              >
                                +1 Suara
                              </button>
                              <button
                                onClick={() => adjustTally('post', q.id, oIdx, 5)}
                                className="btn-secondary"
                                style={{ flex: 1, padding: '6px', borderColor: '#fde047' }}
                              >
                                +5
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* ========================================================
                GROWTH ANALYTICS: PRE-ASSESSMENT VS POST-ASSESSMENT
            ======================================================== */}
            <div style={{
              background: 'rgba(0, 0, 0, 0.45)',
              border: '2px solid var(--border-active)',
              padding: '24px',
              borderRadius: '20px',
              display: 'flex',
              flexDirection: 'column',
              gap: '16px'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <TrendingUp size={24} color="#34d399" />
                <h3 style={{ fontSize: '1.3rem', color: '#fff' }}>
                  Grafik Pertumbuhan Pemahaman Konsep Kelas (Growth Metric)
                </h3>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px' }}>
                {/* Pre Score Bar */}
                <div style={{ background: 'rgba(255,255,255,0.04)', padding: '16px', borderRadius: '12px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', marginBottom: '8px' }}>
                    <span style={{ color: 'var(--text-muted)' }}>Titik Awal (Pre-Assessment):</span>
                    <strong style={{ color: '#38bdf8' }}>{preScorePercent}%</strong>
                  </div>
                  <div style={{ height: '16px', background: 'rgba(255,255,255,0.1)', borderRadius: '8px', overflow: 'hidden' }}>
                    <div style={{ width: `${preScorePercent}%`, height: '100%', background: '#0284c7' }} />
                  </div>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-dim)', marginTop: '4px', display: 'block' }}>
                    Pemahaman konsep sebelum sesi 80 menit
                  </span>
                </div>

                {/* Post Score Bar */}
                <div style={{ background: 'rgba(16, 185, 129, 0.12)', border: '1px solid #10b981', padding: '16px', borderRadius: '12px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', marginBottom: '8px' }}>
                    <span style={{ color: 'var(--emerald-300)', fontWeight: 700 }}>Hasil Akhir (Post-Assessment):</span>
                    <strong style={{ color: '#34d399', fontSize: '1.2rem' }}>{postScorePercent}%</strong>
                  </div>
                  <div style={{ height: '16px', background: 'rgba(255,255,255,0.1)', borderRadius: '8px', overflow: 'hidden' }}>
                    <div style={{ width: `${postScorePercent}%`, height: '100%', background: 'linear-gradient(90deg, #10b981, #34d399)' }} />
                  </div>
                  <span style={{ fontSize: '0.75rem', color: '#a7f3d0', marginTop: '4px', display: 'block' }}>
                    Lonjakan Pemahaman Kelas: +{growthDifference}% Growth!
                  </span>
                </div>
              </div>

              <div style={{ background: 'rgba(16, 185, 129, 0.1)', padding: '12px 16px', borderRadius: '10px', fontSize: '0.95rem', color: '#d1fae5' }}>
                💡 <strong>Catatan Evaluasi Guru:</strong> Pembelajaran aktif dengan simulator IFP dan manipulasi benda konkret berhasil meningkatkan penguasaan konsep kelas sebesar {growthDifference}%.
              </div>
            </div>

            {/* Moral Reflection Banner */}
            <div style={{
              background: 'rgba(16, 185, 129, 0.15)',
              border: '2px solid #34d399',
              padding: '20px',
              borderRadius: '16px',
              textAlign: 'center'
            }}>
              <Sparkles size={32} color="#fde047" style={{ margin: '0 auto 8px' }} />
              <h3 style={{ fontSize: '1.3rem', color: '#fff' }}>Refleksi Akhir Penjaga Bumi</h3>
              <p style={{ fontSize: '1.05rem', color: '#d1fae5', maxWidth: '750px', margin: '6px auto' }}>
                Hari ini kita telah membuktikan bahwa matematika adalah ilmu nyata untuk merawat sekolah dan bumi. Beri tepuk tangan gemuruh untuk seluruh regu!
              </p>
            </div>
          </div>
        )}

        {/* Phase Navigation Bar (Back & Next Phase) */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '12px' }}>
          <button
            onClick={handlePrevPhase}
            disabled={currentPhaseIdx === 0}
            className="btn-secondary"
            style={{ padding: '14px 24px', fontSize: '1.05rem', opacity: currentPhaseIdx === 0 ? 0.4 : 1 }}
          >
            <ChevronLeft size={20} /> Fase Sebelumnya
          </button>

          <button
            onClick={handleNextPhase}
            className="btn-primary"
            style={{ padding: '14px 32px', fontSize: '1.15rem' }}
          >
            {currentPhaseIdx < CLASSROOM_PHASES.length - 1 ? (
              <>
                Lanjut ke Fase {currentPhaseIdx + 2}: {CLASSROOM_PHASES[currentPhaseIdx + 1]?.title} <ChevronRight size={20} />
              </>
            ) : (
              '🎉 Tuntaskan Sesi Kelas 80 Menit!'
            )}
          </button>
        </div>
      </main>

      {/* Exit Confirmation Dialog (GAP-14) */}
      {showExitConfirm && (
        <div style={{
          position: 'fixed',
          top: 0, left: 0, right: 0, bottom: 0,
          background: 'rgba(0, 0, 0, 0.85)',
          backdropFilter: 'blur(8px)',
          zIndex: 200,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '20px'
        }}>
          <div className="glass-panel-elevated" style={{
            maxWidth: '460px',
            width: '100%',
            padding: '28px',
            display: 'flex',
            flexDirection: 'column',
            gap: '16px',
            textAlign: 'center'
          }}>
            <div style={{ fontSize: '2.5rem' }}>⚠️</div>
            <h3 style={{ fontSize: '1.4rem', color: '#fff', margin: 0 }}>Keluar dari Sesi IFP?</h3>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>
              Sesi kelas 80 menit sedang berjalan. Jika Anda keluar sekarang, sesi pembelajaran aktif di layar IFP akan ditutup.
            </p>
            <div style={{ display: 'flex', gap: '12px', marginTop: '8px' }}>
              <button
                onClick={() => setShowExitConfirm(false)}
                className="btn-primary"
                style={{ flex: 1, padding: '12px', fontSize: '0.9rem' }}
              >
                Lanjut Mengajar
              </button>
              <button
                onClick={onExitSession}
                style={{
                  flex: 1,
                  background: 'rgba(244, 63, 94, 0.2)',
                  border: '1px solid #f43f5e',
                  color: '#fda4af',
                  borderRadius: 'var(--radius-md)',
                  padding: '12px',
                  fontSize: '0.9rem',
                  cursor: 'pointer'
                }}
              >
                Ya, Keluar Sesi
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

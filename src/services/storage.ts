import { UserProgress, PilarReward } from '../types/mission';

const STORAGE_KEY = 'bumetika_v2_progress';

const DEFAULT_PROGRESS: UserProgress = {
  currentChapterId: 1,
  completedSteps: {},
  activeStepPerChapter: {
    1: 0,
    2: 0,
    3: 0,
    4: 0,
    5: 0,
    6: 0,
    7: 0,
    8: 0,
    9: 0
  },
  unlockedChapters: [1],
  scores: {
    eksplorasi: 0,
    pemahaman: 0,
    strategi: 0,
    kolaborasi: 0,
    aksi: 0
  },
  reflections: {},
  actionNotes: {},
  savedSimulations: {},
  badges: []
};

export const getStoredProgress = (): UserProgress => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw);
    return {
      ...DEFAULT_PROGRESS,
      ...parsed,
      scores: { ...DEFAULT_PROGRESS.scores, ...(parsed.scores || {}) },
      activeStepPerChapter: { ...DEFAULT_PROGRESS.activeStepPerChapter, ...(parsed.activeStepPerChapter || {}) },
      completedSteps: { ...(parsed.completedSteps || {}) }
    };
  } catch (e) {
    console.error('Gagal membaca storage:', e);
    return DEFAULT_PROGRESS;
  }
};

export const saveProgress = (progress: UserProgress): void => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch (e) {
    console.error('Gagal menyimpan storage:', e);
  }
};

export const markStepCompleted = (
  chapterId: number,
  stepId: string,
  reward?: { pilar: PilarReward; points: number; label: string },
  nextStepIndex?: number,
  isChapterCompleted?: boolean
): UserProgress => {
  const current = getStoredProgress();
  const alreadyCompleted = current.completedSteps[stepId];

  const updatedScores = { ...current.scores };
  if (!alreadyCompleted && reward) {
    updatedScores[reward.pilar] = (updatedScores[reward.pilar] || 0) + reward.points;
  }

  const updatedCompleted = { ...current.completedSteps, [stepId]: true };

  const updatedActiveStep = { ...current.activeStepPerChapter };
  if (typeof nextStepIndex === 'number') {
    updatedActiveStep[chapterId] = nextStepIndex;
  }

  // Jika bab selesai, buka bab selanjutnya secara robust
  const updatedUnlocked = [...current.unlockedChapters];
  const finishedChapter = Boolean(
    isChapterCompleted || 
    stepId.includes('s10') || 
    stepId.includes('s12') || 
    stepId.includes('complete')
  );

  if (finishedChapter && chapterId < 9) {
    if (!updatedUnlocked.includes(chapterId + 1)) {
      updatedUnlocked.push(chapterId + 1);
    }
  }

  const updatedCurrentChapter = finishedChapter && chapterId < 9 
    ? chapterId + 1 
    : chapterId;

  const updated: UserProgress = {
    ...current,
    currentChapterId: updatedCurrentChapter,
    scores: updatedScores,
    completedSteps: updatedCompleted,
    activeStepPerChapter: updatedActiveStep,
    unlockedChapters: updatedUnlocked
  };

  saveProgress(updated);
  return updated;
};

export const setCurrentChapter = (chapterId: number): UserProgress => {
  const current = getStoredProgress();
  const updated: UserProgress = {
    ...current,
    currentChapterId: chapterId
  };
  saveProgress(updated);
  return updated;
};

export const saveReflectionNote = (stepId: string, text: string): void => {
  const current = getStoredProgress();
  current.reflections[stepId] = text;
  saveProgress(current);
};

export const saveActionNote = (stepId: string, text: string): void => {
  const current = getStoredProgress();
  current.actionNotes[stepId] = text;
  saveProgress(current);
};

export const resetProgress = (): UserProgress => {
  localStorage.removeItem(STORAGE_KEY);
  return DEFAULT_PROGRESS;
};

// ==========================================
// CLASSROOM SESSION PERSISTENCE (GAP-29)
// ==========================================
const CLASSROOM_SESSION_KEY_PREFIX = 'bumetika_v2_classroom_session_';

export interface StoredClassroomSession {
  chapterId: number;
  currentPhaseIdx: number;
  timeRemaining: number;
  phaseTimeRemaining: number;
  moodCounts: { semangat: number; penasaran: number; tenang: number; butuh_dukungan: number };
  preTally: Record<string, number[]>;
  postTally: Record<string, number[]>;
  teams: any[];
  savedAt: string;
}

export const saveClassroomSession = (chapterId: number, data: StoredClassroomSession): void => {
  try {
    localStorage.setItem(`${CLASSROOM_SESSION_KEY_PREFIX}${chapterId}`, JSON.stringify(data));
  } catch (e) {
    console.error('Gagal menyimpan sesi kelas:', e);
  }
};

export const getClassroomSession = (chapterId: number): StoredClassroomSession | null => {
  try {
    const raw = localStorage.getItem(`${CLASSROOM_SESSION_KEY_PREFIX}${chapterId}`);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};

export const clearClassroomSession = (chapterId: number): void => {
  try {
    localStorage.removeItem(`${CLASSROOM_SESSION_KEY_PREFIX}${chapterId}`);
  } catch (e) {
    console.error('Gagal menghapus sesi kelas:', e);
  }
};


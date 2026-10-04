export type PilarReward = 'eksplorasi' | 'pemahaman' | 'strategi' | 'kolaborasi' | 'aksi';

export type StepType = 
  | 'story'
  | 'observe'
  | 'unplug'
  | 'concept'
  | 'plug_interactive'
  | 'challenge'
  | 'decision'
  | 'action'
  | 'reflection'
  | 'complete';

export type SimulatorType =
  | 'sensus_builder'
  | 'calendar_simulator'
  | 'fraction_lab'
  | 'garden_builder'
  | 'grid_builder'
  | 'digital_protractor'
  | 'shape_builder'
  | 'waste_detective'
  | 'budget_builder';

export interface StepReward {
  pilar: PilarReward;
  points: number;
  label: string;
}

export interface MissionStep {
  id: string;
  stepNumber: number;
  type: StepType;
  title: string;
  instruction: string;
  narrative?: string;
  observationItems?: { label: string; count?: number; icon: string; detail: string }[];
  unplugActivity?: {
    task: string;
    materials: string[];
    checklist: string[];
  };
  conceptHighlight?: {
    mathTopic: string;
    summary: string;
    formulaOrRule?: string;
    keyPoints: string[];
  };
  simulatorType?: SimulatorType;
  simulatorConfig?: any;
  challengeQuestion?: {
    question: string;
    options: { text: string; isCorrect: boolean; feedback: string }[];
    explanation: string;
  };
  decisionPrompt?: {
    scenario: string;
    options: { id: string; title: string; impact: string; ecoScore: number }[];
  };
  actionTask?: {
    title: string;
    description: string;
    fieldOutputs: string[];
  };
  reflectionQuestion?: {
    prompt: string;
    promptHelper: string;
  };
  reward: StepReward;
}

export interface Mission {
  id: number;
  chapter: number;
  title: string;
  subtitle: string;
  icon: string;
  color: string;
  gradient: string;
  mathTopic: string;
  mathBadge: string;
  environmentalTheme: string;
  storyIntro: string;
  problemStatement: string;
  learningGoals: string[];
  environmentGoal: string;
  steps: MissionStep[];
}

export interface UserProgress {
  currentChapterId: number;
  completedSteps: Record<string, boolean>; // e.g. "bab1-s1": true
  activeStepPerChapter: Record<number, number>; // e.g. 1: 3 (chapter 1 is at step index 3)
  unlockedChapters: number[];
  scores: Record<PilarReward, number>;
  reflections: Record<string, string>; // stepId -> student's reflection text
  actionNotes: Record<string, string>; // stepId -> student's action summary
  savedSimulations: Record<string, any>;
  badges: string[];
}

export type ClassroomPhaseId = 
  | 'mood_check'
  | 'pre_assessment'
  | 'team_formation'
  | 'icebreaker'
  | 'explore_concept'
  | 'main_game_ifp'
  | 'team_mission'
  | 'showtime'
  | 'post_assessment';

export interface ClassroomPhase {
  id: ClassroomPhaseId;
  stepNumber: number;
  title: string;
  defaultMinutes: number;
  objective: string;
  guideForTeacher: string;
  activityType: 'whole_class' | 'teams' | 'ifp_operator' | 'presentation' | 'reflection';
}

export interface AssessmentQuestion {
  id: string;
  question: string;
  options: string[];
  correctIdx: number;
  conceptHint: string;
}

export interface ChapterClassroomData {
  chapter: number;
  chapterTitle: string;
  icebreakerTask: {
    title: string;
    instructions: string[];
    durationText: string;
  };
  preAssessment: AssessmentQuestion[];
  postAssessment: AssessmentQuestion[];
  teamMissionGuide: {
    title: string;
    materials: string[];
    missionPrompt: string;
    expectedDeliverables: string[];
  };
}

export interface StudentTeam {
  id: string;
  name: string;
  icon: string;
  roles: {
    reader: string;      // Pembaca instruksi
    recorder: string;    // Pencatat data & strategi
    strategist: string;  // Pemikir rumus & solusi
    operator: string;    // Operator sentuh layar IFP
    presenter: string;   // Presenter kelompok
  };
  score: number;
  missionCompleted: boolean;
}

export interface ClassroomSessionState {
  isActive: boolean;
  chapterId: number;
  currentPhaseIndex: number;
  timeRemainingSeconds: number;
  isTimerRunning: boolean;
  moodTally: {
    semangat: number;
    penasaran: number;
    tenang: number;
    butuh_dukungan: number;
  };
  teams: StudentTeam[];
  activeTeamTurnIdx: number;
  preAssessmentScores: Record<string, number>;
  postAssessmentScores: Record<string, number>;
}

export interface LanguageOption {
  code: string;
  label: string;
  sublabel: string;
  speaker: string;
}

export interface KeyTerm {
  term: string;
  meaning: Record<string, string>;
}

export interface QuizOption {
  id: string;
  label: string;
  icon: string;
}

export interface QuizQuestion {
  id: string;
  question: Record<string, string>;
  options: QuizOption[];
  correctOptionId: string;
  explanation: Record<string, string>;
}

export interface LessonPart {
  label: Record<string, string>;
  script: Record<string, string>;
}

export interface Lesson {
  id: string;
  number: number;
  title: string;
  subtitle: string;
  durationLabel: string;
  icon: string;
  parts: LessonPart[];
  keyTerms: KeyTerm[];
  quiz: QuizQuestion[];
  isGenerated?: boolean;
  languageCode?: string;
  context?: {
    niche: string;
    equipmentType: string;
    brand?: string;
    model?: string;
    manufacturingYear?: string;
    problem: string;
  };
  communitySources?: Array<{
    id: string;
    contributorName: string;
    yearsExperience: number;
  }>;
  webSources?: Array<{ title: string; url: string }>;
}

export interface CourseSummary {
  id: string;
  title: string;
  subtitle: string;
  icon: string;
  lessonCount: number;
}

export interface CourseDetail extends CourseSummary {
  lessons: Lesson[];
}

export interface Catalog {
  languages: LanguageOption[];
  courses: CourseSummary[];
}

export interface LearnerProgress {
  learnerId: string;
  languageCode: string;
  courseId: string;
  currentLessonId: string;
  completedLessonIds: string[];
  quizScores: Record<string, { correct: number; total: number }>;
  updatedAt: string;
}

export interface AskHistoryTurn {
  role: 'user' | 'assistant';
  content: string;
}

export interface AskResult {
  lessonId: string;
  languageCode: string;
  question: string;
  answer: string;
  matched: boolean;
  fromAudio: boolean;
  aiGenerated: boolean;
  communitySources: Array<{ id: string; contributorName: string; yearsExperience: number }>;
  suggestions: string[];
}

export interface GradeResult {
  lessonId: string;
  questionId: string;
  selectedOptionId: string;
  correct: boolean;
  correctOptionId: string;
  explanation: string;
}

export interface ExpertContribution {
  id: string;
  contributorName: string;
  yearsExperience: number;
  niche: string;
  equipmentType: string;
  brand: string;
  model: string;
  manufacturingYear?: string;
  languageCode: string;
  transcript: string;
  practicalObservations: string;
  recommendations: string;
  audioFilename?: string;
  status: 'pending' | 'approved' | 'rejected';
  rewardPoints: number;
  prismScore?: {
    isSafeAndPractical?: number;
    usefulnessScore?: number;
  };
  createdAt: string;
}

export interface ContributorStats {
  contributorName: string;
  totalPoints: number;
  approvedCount: number;
  pendingCount: number;
}

export type ScreenId =
  'home' | 'onboarding' | 'dashboard' | 'lesson' | 'create' | 'ask' | 'quiz' | 'community';

export type View = Exclude<ScreenId, 'quiz' | 'community'>;
export type Mode = 'prompt' | 'document';
export interface Library {
  catalog: Catalog;
  progress: LearnerProgress;
  course: CourseDetail;
  generated: Lesson[];
  generatedFailed: boolean;
}

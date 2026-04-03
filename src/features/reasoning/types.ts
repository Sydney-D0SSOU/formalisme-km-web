export type QuizQuestionType = "single" | "boolean";

export interface QuizOption {
  id: string;
  label: string;
}

export interface QuizQuestion {
  id: string;
  type: QuizQuestionType;
  prompt: string;
  options?: QuizOption[];
  correctOptionId: string;
  explanation: string;
}

export interface CourseSection {
  id: string;
  title: string;
  paragraphs: string[];
  takeaway?: string;
}

export interface CourseModule {
  id: string;
  title: string;
  summary: string;
  sections: CourseSection[];
  /** Ordre d'affichage (préfixe numérique du fichier, sinon grand nombre). */
  order?: number;
  /** Si présent, le contenu principal est servi en PDF depuis le dossier `cours/`. */
  pdfFileName?: string;
}

export interface QuestionResult {
  questionId: string;
  correct: boolean;
  userAnswer: string;
  correctAnswer: string;
  explanation: string;
}

export interface QuizEvaluation {
  results: QuestionResult[];
  correctCount: number;
  total: number;
}

export interface QuizSessionPersistedV1 {
  version: 1;
  lastCompletedAt: string | null;
  lastScore: { correct: number; total: number } | null;
  attempts: number;
}

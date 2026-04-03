import {
  getCourseModules,
  getQuizQuestionsForChapter,
  REVISION_EXAM_CHAPTER_ID,
} from "@/features/reasoning/data/reasoningRepository";
import { QuizByChapter } from "@/components/sections/quiz-by-chapter";

export default async function QuizPage() {
  const modules = await getCourseModules();
  const revisionChapter = {
    id: REVISION_EXAM_CHAPTER_ID,
    title: "Épreuve type — révision PIGIER (QCM)",
  };
  const chapters = [revisionChapter, ...modules.map((m) => ({ id: m.id, title: m.title }))];
  const quizByChapter = {
    [REVISION_EXAM_CHAPTER_ID]: getQuizQuestionsForChapter(REVISION_EXAM_CHAPTER_ID),
    ...Object.fromEntries(modules.map((m) => [m.id, getQuizQuestionsForChapter(m.id)] as const)),
  };

  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[color:var(--muted)]">
          Auto-correction
        </p>
        <h1 className="text-3xl font-bold tracking-tight text-[color:var(--ink)]">Quiz par chapitre</h1>
        <p className="max-w-2xl text-sm leading-relaxed text-[color:var(--muted)]">
          En tête de liste : un grand QCM inspiré du corrigé type (validité, quantificateurs, preuves, énigme des
          commerçants…). Toutes les questions sont à choix unique, en français, sans saisie de symboles
          mathématiques. Les quiz par support de cours restent en dessous ; scores et « terminé » sont
          mémorisés localement dans ton navigateur.
        </p>
      </header>
      <QuizByChapter chapters={chapters} quizByChapter={quizByChapter} />
    </div>
  );
}

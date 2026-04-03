import type { QuestionResult, QuizEvaluation, QuizQuestion } from "../types";

function resolveCorrectAnswerLabel(q: QuizQuestion): string {
  if (q.type === "boolean") {
    return q.correctOptionId === "true" ? "Vrai" : "Faux";
  }
  const opt = q.options?.find((o) => o.id === q.correctOptionId);
  return opt?.label ?? q.correctOptionId;
}

function resolveUserAnswerLabel(q: QuizQuestion, raw: string): string {
  if (q.type === "boolean") {
    return raw === "true" ? "Vrai" : "Faux";
  }
  const opt = q.options?.find((o) => o.id === raw);
  return opt?.label ?? raw;
}

export function evaluateQuiz(
  questions: QuizQuestion[],
  answersByQuestionId: Record<string, string | undefined>,
): QuizEvaluation {
  const results: QuestionResult[] = questions.map((q) => {
    const user = answersByQuestionId[q.id];
    const correct = user === q.correctOptionId;
    return {
      questionId: q.id,
      correct,
      userAnswer:
        user === undefined ? "(aucune réponse)" : resolveUserAnswerLabel(q, user),
      correctAnswer: resolveCorrectAnswerLabel(q),
      explanation: q.explanation,
    };
  });

  const correctCount = results.filter((r) => r.correct).length;

  return {
    results,
    correctCount,
    total: questions.length,
  };
}

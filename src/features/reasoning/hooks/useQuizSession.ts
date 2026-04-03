"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import type { QuizEvaluation, QuizSessionPersistedV1, QuizQuestion } from "../types";
import { evaluateQuiz } from "../lib/evaluateQuiz";

const STORAGE_PREFIX = "formalisme-km-quiz-v1";

function storageKey(suffix?: string): string {
  if (suffix && suffix.length > 0) return `${STORAGE_PREFIX}--${suffix}`;
  return STORAGE_PREFIX;
}

function readPersisted(suffix?: string): QuizSessionPersistedV1 {
  if (typeof window === "undefined") {
    return { version: 1, lastCompletedAt: null, lastScore: null, attempts: 0 };
  }
  try {
    const raw = localStorage.getItem(storageKey(suffix));
    if (!raw) {
      return { version: 1, lastCompletedAt: null, lastScore: null, attempts: 0 };
    }
    const parsed = JSON.parse(raw) as Partial<QuizSessionPersistedV1>;
    if (parsed.version !== 1) {
      return { version: 1, lastCompletedAt: null, lastScore: null, attempts: 0 };
    }
    return {
      version: 1,
      lastCompletedAt: parsed.lastCompletedAt ?? null,
      lastScore: parsed.lastScore ?? null,
      attempts: typeof parsed.attempts === "number" ? parsed.attempts : 0,
    };
  } catch {
    return { version: 1, lastCompletedAt: null, lastScore: null, attempts: 0 };
  }
}

function writePersisted(next: QuizSessionPersistedV1, suffix?: string) {
  localStorage.setItem(storageKey(suffix), JSON.stringify(next));
}

export function useQuizSession(questions: QuizQuestion[], storageKeySuffix?: string) {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState<QuizEvaluation | null>(null);
  const [meta, setMeta] = useState<QuizSessionPersistedV1>({
    version: 1,
    lastCompletedAt: null,
    lastScore: null,
    attempts: 0,
  });

  const questionsSignature = useMemo(() => questions.map((q) => q.id).join("|"), [questions]);

  useEffect(() => {
    setAnswers({});
    setSubmitted(null);
    setMeta(readPersisted(storageKeySuffix));
  }, [questionsSignature, storageKeySuffix]);

  const selectAnswer = useCallback((questionId: string, optionId: string) => {
    setSubmitted(null);
    setAnswers((prev) => ({ ...prev, [questionId]: optionId }));
  }, []);

  const submit = useCallback(() => {
    const evaluation = evaluateQuiz(questions, answers);
    setSubmitted(evaluation);

    const prev = readPersisted(storageKeySuffix);
    const next: QuizSessionPersistedV1 = {
      version: 1,
      lastCompletedAt: new Date().toISOString(),
      lastScore: {
        correct: evaluation.correctCount,
        total: evaluation.total,
      },
      attempts: prev.attempts + 1,
    };
    writePersisted(next, storageKeySuffix);
    setMeta(next);
  }, [answers, questions, storageKeySuffix]);

  const reset = useCallback(() => {
    setAnswers({});
    setSubmitted(null);
  }, []);

  const ready = useMemo(
    () => questions.length > 0 && questions.every((q) => answers[q.id] !== undefined),
    [answers, questions],
  );

  return {
    answers,
    selectAnswer,
    submit,
    reset,
    submitted,
    ready,
    meta,
  };
}

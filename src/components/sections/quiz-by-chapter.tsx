"use client";

import { useMemo, useState } from "react";
import { CheckCircle, Circle } from "@phosphor-icons/react";
import type { QuizQuestion } from "@/features/reasoning/types";
import { useChapterProgress } from "@/features/reasoning/hooks/useChapterProgress";
import { QuizRunner } from "./quiz-runner";

export type QuizChapterMeta = {
  id: string;
  title: string;
};

type Props = {
  chapters: QuizChapterMeta[];
  quizByChapter: Record<string, QuizQuestion[]>;
};

export function QuizByChapter({ chapters, quizByChapter }: Props) {
  const { markComplete, unmarkComplete, isComplete } = useChapterProgress();
  const [selectedId, setSelectedId] = useState(chapters[0]?.id ?? "");

  const selectedQuestions = useMemo(
    () => (selectedId ? quizByChapter[selectedId] ?? [] : []),
    [quizByChapter, selectedId],
  );

  const selectedChapter = chapters.find((c) => c.id === selectedId);

  if (chapters.length === 0) {
    return (
      <p className="rounded-2xl border border-dashed border-[color:var(--border)] bg-[color:var(--surface)]/80 p-6 text-sm text-[color:var(--muted)]">
        Aucun chapitre à associer au quiz. Ajoute des PDF ou des fichiers .md dans{" "}
        <code className="rounded bg-[color:var(--surface2)] px-1.5 py-0.5 text-[color:var(--ink)]">
          cours/
        </code>
        .
      </p>
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,260px)_minmax(0,1fr)] lg:items-start">
      <nav
        aria-label="Chapitres"
        className="rounded-2xl border border-[color:var(--border)] bg-white/75 p-4 shadow-[0_14px_40px_rgba(30,27,75,0.06)] ring-1 ring-white/70 backdrop-blur"
      >
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[color:var(--muted)]">
          Chapitres
        </p>
        <ul className="mt-3 space-y-1">
          {chapters.map((ch) => {
            const done = isComplete(ch.id);
            const active = ch.id === selectedId;
            return (
              <li key={ch.id}>
                <button
                  type="button"
                  onClick={() => setSelectedId(ch.id)}
                  className={
                    "flex w-full items-start gap-2 rounded-xl px-3 py-2.5 text-left text-sm transition " +
                    (active
                      ? "bg-[color:var(--primary-wash)] font-semibold text-[color:var(--ink)] ring-1 ring-[color:var(--primary)]/35"
                      : "text-[color:var(--muted)] hover:bg-[color:var(--surface2)]/80 hover:text-[color:var(--ink)]")
                  }
                >
                  {done ? (
                    <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-[color:var(--primary)]" weight="fill" />
                  ) : (
                    <Circle className="mt-0.5 h-5 w-5 shrink-0 text-[color:var(--border)]" />
                  )}
                  <span>{ch.title}</span>
                </button>
              </li>
            );
          })}
        </ul>
        {selectedId ? (
          <div className="mt-4 border-t border-[color:var(--border)] pt-4">
            <p className="text-xs text-[color:var(--muted)]">
              Marquer le chapitre comme lu côté parcours (sauvegardé dans le navigateur).
            </p>
            {isComplete(selectedId) ? (
              <button
                type="button"
                onClick={() => unmarkComplete(selectedId)}
                className="mt-2 w-full rounded-xl border border-[color:var(--border)] bg-white/80 py-2 text-xs font-semibold text-[color:var(--ink)] transition hover:bg-white"
              >
                Annuler « terminé »
              </button>
            ) : (
              <button
                type="button"
                onClick={() => markComplete(selectedId)}
                className="mt-2 w-full rounded-xl bg-[color:var(--primary)] py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-[color:var(--primary-deep)]"
              >
                Marquer ce chapitre comme terminé
              </button>
            )}
          </div>
        ) : null}
      </nav>

      <div className="min-w-0 space-y-4">
        {selectedChapter ? (
          <div className="rounded-2xl border border-[color:var(--border)] bg-[color:var(--surface)]/60 px-4 py-3">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[color:var(--muted)]">
              Quiz sélectionné
            </p>
            <p className="mt-1 text-base font-semibold text-[color:var(--ink)]">{selectedChapter.title}</p>
            <p className="mt-0.5 text-sm text-[color:var(--muted)]">
              {selectedQuestions.length} question{selectedQuestions.length === 1 ? "" : "s"} — score séparé par
              chapitre.
            </p>
          </div>
        ) : null}

        {selectedQuestions.length === 0 ? (
          <p className="rounded-2xl border border-dashed border-[color:var(--border)] bg-white/70 p-6 text-sm text-[color:var(--muted)]">
            Pas de questions pour ce chapitre.
          </p>
        ) : (
          <QuizRunner
            key={selectedId}
            questions={selectedQuestions}
            storageKeySuffix={selectedId}
            chapterLabel={selectedChapter?.title}
          />
        )}
      </div>
    </div>
  );
}

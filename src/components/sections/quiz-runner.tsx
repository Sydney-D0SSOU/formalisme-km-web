"use client";

import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle, WarningCircle, Sparkle, ArrowCounterClockwise } from "@phosphor-icons/react";
import type { QuizQuestion } from "@/features/reasoning/types";
import { useQuizSession } from "@/features/reasoning/hooks/useQuizSession";

type Props = {
  questions: QuizQuestion[];
  /** Suffixe de clé localStorage ; un par chapitre pour isoler scores et tentatives. */
  storageKeySuffix?: string;
  /** Affichage optionnel (accessibilité / contexte). */
  chapterLabel?: string;
};

export function QuizRunner({ questions, storageKeySuffix, chapterLabel }: Props) {
  const { answers, selectAnswer, submit, reset, submitted, ready, meta } =
    useQuizSession(questions, storageKeySuffix);

  return (
    <div className="space-y-8">
      {chapterLabel ? (
        <p className="sr-only">Quiz : {chapterLabel}</p>
      ) : null}
      <div className="rounded-2xl border border-[color:var(--border)] bg-[linear-gradient(135deg,rgba(254,243,199,0.55)_0%,rgba(255,255,255,0.92)_100%)] p-5 shadow-[0_18px_50px_rgba(217,119,6,0.14)] ring-1 ring-amber-200/60 backdrop-blur">
        <p className="text-sm font-semibold text-[color:var(--primary-deep)]">Ta progression</p>
        <div className="mt-3 flex flex-wrap gap-3 text-sm text-[color:var(--muted)]">
          <span className="rounded-full bg-[color:var(--accent-pale)]/90 px-3 py-1 ring-1 ring-amber-200/50">
            Tentatives : <strong className="text-[color:var(--ink)]">{meta.attempts}</strong>
          </span>
          {meta.lastScore ? (
            <span className="rounded-full bg-[color:var(--accent-pale)]/90 px-3 py-1 ring-1 ring-amber-200/50">
              Dernier score :{" "}
              <strong className="text-[color:var(--ink)]">
                {meta.lastScore.correct}/{meta.lastScore.total}
              </strong>
            </span>
          ) : (
            <span className="rounded-full border border-dashed border-[color:var(--primary)]/30 bg-white/70 px-3 py-1 text-[color:var(--primary-deep)]">
              Pas encore de score enregistré (navigateur)
            </span>
          )}
        </div>
      </div>

      <ol className="space-y-6">
        {questions.map((q, idx) => {
          const res = submitted?.results.find((r) => r.questionId === q.id);
          return (
            <motion.li
              key={q.id}
              layout
              initial={false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: idx * 0.04 }}
              className="rounded-2xl border border-[color:var(--border)] bg-white/80 p-5 shadow-[0_14px_40px_rgba(30,27,75,0.06)] ring-1 ring-white/70 backdrop-blur"
            >
              <div className="flex items-start justify-between gap-3">
                <p className="text-sm font-semibold text-[color:var(--ink)]">
                  {idx + 1}. {q.prompt}
                </p>
                <span className="shrink-0 rounded-full bg-[color:var(--surface2)] px-2 py-0.5 text-xs text-[color:var(--muted)]">
                  {q.type === "boolean" ? "Vrai / Faux" : "QCM"}
                </span>
              </div>

              <div className="mt-4 space-y-2">
                {q.type === "boolean" ? (
                  <>
                    {[
                      { id: "true", label: "Vrai" },
                      { id: "false", label: "Faux" },
                    ].map((opt) => (
                      <label
                        key={opt.id}
                        className={`flex cursor-pointer items-center gap-3 rounded-xl border px-3 py-3 text-sm transition ${
                          answers[q.id] === opt.id
                            ? "border-[color:var(--primary)] bg-[color:var(--primary-wash)]"
                            : "border-transparent bg-[color:var(--surface2)]/80 hover:bg-white"
                        } ${submitted ? "cursor-default opacity-90" : ""}`}
                      >
                        <input
                          type="radio"
                          className="accent-[color:var(--primary)]"
                          name={q.id}
                          checked={answers[q.id] === opt.id}
                          disabled={!!submitted}
                          onChange={() => selectAnswer(q.id, opt.id)}
                        />
                        {opt.label}
                      </label>
                    ))}
                  </>
                ) : (
                  (q.options ?? []).map((opt) => (
                    <label
                      key={opt.id}
                      className={`flex cursor-pointer items-center gap-3 rounded-xl border px-3 py-3 text-sm transition ${
                        answers[q.id] === opt.id
                          ? "border-[color:var(--primary)] bg-[color:var(--primary-wash)]"
                          : "border-transparent bg-[color:var(--surface2)]/80 hover:bg-white"
                      } ${submitted ? "cursor-default opacity-90" : ""}`}
                    >
                      <input
                        type="radio"
                        className="accent-[color:var(--primary)]"
                        name={q.id}
                        checked={answers[q.id] === opt.id}
                        disabled={!!submitted}
                        onChange={() => selectAnswer(q.id, opt.id)}
                      />
                      {opt.label}
                    </label>
                  ))
                )}
              </div>

              <AnimatePresence>
                {res ? (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className={
                      "mt-4 overflow-hidden rounded-xl border p-4 text-sm " +
                      (res.correct
                        ? "border-[color:var(--border)] bg-[color:var(--surface)]"
                        : "border-[color:var(--primary)]/35 bg-[color:var(--accent-pale)]/70")
                    }
                  >
                    <div className="flex items-start gap-2">
                      {res.correct ? (
                        <CheckCircle className="mt-0.5 h-5 w-5 text-[color:var(--primary)]" weight="duotone" />
                      ) : (
                        <WarningCircle className="mt-0.5 h-5 w-5 text-[color:var(--primary-deep)]" weight="duotone" />
                      )}
                      <div>
                        <p className="font-semibold text-[color:var(--ink)]">
                          {res.correct ? "Bien vu" : "Pas tout à fait — et c’est normal"}
                        </p>
                        <p className="mt-1 text-[color:var(--muted)]">
                          Ta réponse : <strong>{res.userAnswer}</strong> · Bonne réponse :{" "}
                          <strong>{res.correctAnswer}</strong>
                        </p>
                        <p className="mt-2 leading-relaxed text-[color:var(--ink)]">{res.explanation}</p>
                      </div>
                    </div>
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </motion.li>
          );
        })}
      </ol>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="button"
          onClick={submit}
          disabled={!ready || !!submitted}
          className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[color:var(--primary)] px-5 py-3 text-sm font-semibold text-white shadow-[0_14px_44px_rgba(217,119,6,0.38)] transition enabled:hover:bg-[color:var(--primary-deep)] disabled:cursor-not-allowed disabled:opacity-50"
        >
          <Sparkle className="h-5 w-5" weight="duotone" />
          Corriger le quiz
        </button>
        <button
          type="button"
          onClick={reset}
          className="inline-flex items-center justify-center gap-2 rounded-2xl border border-[color:var(--border)] bg-white/70 px-5 py-3 text-sm font-semibold text-[color:var(--ink)] transition hover:bg-white"
        >
          <ArrowCounterClockwise className="h-5 w-5 text-[color:var(--muted)]" />
          Recommencer
        </button>
      </div>

      <AnimatePresence>
        {submitted ? (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-2xl border border-[color:var(--border)] bg-[linear-gradient(160deg,rgba(254,243,199,0.85)_0%,rgba(255,253,248,0.98)_45%,rgba(255,244,224,0.95)_100%)] p-6 text-center shadow-[0_22px_60px_rgba(217,119,6,0.18)]"
          >
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[color:var(--primary-deep)]">
              Ton score
            </p>
            <p className="mt-2 text-4xl font-bold tracking-tight text-[color:var(--ink)]">
              {submitted.correctCount}/{submitted.total}
            </p>
            <p className="mt-2 text-sm text-[color:var(--muted)]">
              Résultat enregistré localement dans ton navigateur pour ce TP.
            </p>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

"use client";

import { motion } from "framer-motion";
import type { CourseModule } from "@/features/reasoning/types";
import { CheckCircle, Lightbulb } from "@phosphor-icons/react";
import { useChapterProgress } from "@/features/reasoning/hooks/useChapterProgress";

function pdfEmbedUrl(fileName: string): string {
  return `/api/support/pdf?file=${encodeURIComponent(fileName)}`;
}

export function CourseModules({ modules }: { modules: CourseModule[] }) {
  const { markComplete, unmarkComplete, isComplete } = useChapterProgress();

  return (
    <div className="space-y-10">
      {modules.map((mod, mi) => (
        <motion.article
          key={mod.id}
          initial={false}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={{ duration: 0.45, delay: mi * 0.05 }}
          className="rounded-3xl border border-[color:var(--border)] bg-white/80 p-6 shadow-[0_18px_55px_rgba(30,27,75,0.10)] ring-1 ring-white/75 backdrop-blur sm:p-8"
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <h2 className="text-xl font-bold text-[color:var(--ink)]">{mod.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-[color:var(--muted)]">{mod.summary}</p>
            </div>
            <div className="flex shrink-0 flex-col items-stretch gap-2 sm:items-end">
              {isComplete(mod.id) ? (
                <button
                  type="button"
                  onClick={() => unmarkComplete(mod.id)}
                  className="inline-flex items-center justify-center gap-2 rounded-2xl border border-[color:var(--border)] bg-[color:var(--surface)]/90 px-4 py-2.5 text-sm font-semibold text-[color:var(--ink)] transition hover:bg-white"
                >
                  <CheckCircle className="h-5 w-5 text-[color:var(--primary)]" weight="fill" />
                  Terminé — annuler
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => markComplete(mod.id)}
                  className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[color:var(--primary)] px-4 py-2.5 text-sm font-semibold text-white shadow-[0_10px_32px_rgba(217,119,6,0.35)] transition hover:bg-[color:var(--primary-deep)]"
                >
                  Marquer comme terminé
                </button>
              )}
            </div>
          </div>

          {mod.pdfFileName ? (
            <div className="mt-6 space-y-3">
              <iframe
                title={mod.title}
                src={pdfEmbedUrl(mod.pdfFileName)}
                className="aspect-[4/3] min-h-[520px] w-full rounded-2xl border border-[color:var(--border)] bg-[color:var(--surface2)] shadow-inner sm:aspect-auto sm:min-h-[72vh]"
              />
              <p className="text-xs text-[color:var(--muted)]">
                Si le PDF ne s’affiche pas, vérifie que le fichier est présent dans{" "}
                <code className="rounded bg-[color:var(--surface2)] px-1">cours/</code> à la racine du projet
                Next (<code className="rounded bg-[color:var(--surface2)] px-1">formalisme-km-web/cours</code>
                ).
              </p>
            </div>
          ) : null}

          <div className="mt-6 space-y-6">
            {mod.sections.map((sec, si) => (
              <section
                key={sec.id}
                className="rounded-2xl border border-[color:var(--border)] bg-[color:var(--surface)]/90 p-5"
              >
                <h3 className="text-sm font-semibold text-[color:var(--ink)]">
                  {si + 1}. {sec.title}
                </h3>
                <div className="mt-3 space-y-3 text-sm leading-relaxed text-[color:var(--muted)]">
                  {sec.paragraphs.map((p, pi) => (
                    <p key={`${sec.id}-p-${pi}`}>{p}</p>
                  ))}
                </div>
                {sec.takeaway ? (
                  <div className="mt-4 flex gap-2 rounded-xl bg-[linear-gradient(145deg,rgba(217,119,6,0.22),rgba(251,191,36,0.14))] p-4 text-sm text-[color:var(--ink)]">
                    <Lightbulb className="mt-0.5 h-5 w-5 text-[color:var(--accent)]" weight="duotone" />
                    <p>
                      <span className="font-semibold">À retenir · </span>
                      {sec.takeaway}
                    </p>
                  </div>
                ) : null}
              </section>
            ))}
          </div>
        </motion.article>
      ))}
    </div>
  );
}

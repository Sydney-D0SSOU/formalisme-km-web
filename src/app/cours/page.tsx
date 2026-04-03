import { getCourseModules } from "@/features/reasoning/data/reasoningRepository";
import { CourseModules } from "@/components/sections/course-modules";

export default async function CoursPage() {
  const modules = await getCourseModules();
  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[color:var(--muted)]">
          Parcours
        </p>
        <h1 className="text-3xl font-bold tracking-tight text-[color:var(--ink)]">
          Cours & explications
        </h1>
        <p className="max-w-2xl text-sm leading-relaxed text-[color:var(--muted)]">
          Les chapitres sont chargés depuis le dossier{" "}
          <code className="rounded bg-[color:var(--surface2)] px-1.5 py-0.5 text-[color:var(--ink)]">
            cours/
          </code>{" "}
          à la racine du projet (PDF et Markdown), triés par le préfixe numérique du nom. Sinon, contenu intégré par défaut.
          Tu peux marquer un chapitre comme terminé ; l’état est sauvé dans ton navigateur.
        </p>
      </header>
      <CourseModules modules={modules} />
    </div>
  );
}

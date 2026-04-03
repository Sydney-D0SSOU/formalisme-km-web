import fs from "node:fs/promises";
import path from "node:path";

/**
 * Dossiers possibles pour PDF / Markdown des chapitres (premier trouvé gagne).
 * Par défaut : `formalisme-km-web/cours/`, puis anciens emplacements `supportdecours`.
 */
export function courseMaterialsCandidates(): string[] {
  return [
    path.resolve(process.cwd(), "cours"),
    path.resolve(process.cwd(), "../supportdecours"),
    path.resolve(process.cwd(), "supportdecours"),
  ];
}

export async function resolveCourseMaterialsDir(): Promise<string | null> {
  for (const dir of courseMaterialsCandidates()) {
    try {
      const st = await fs.stat(dir);
      if (st.isDirectory()) return dir;
    } catch {
      /* suivant */
    }
  }
  return null;
}

/** N'autorise que des fichiers simples (pas de chemin). */
export function safeCourseFileName(name: string): string | null {
  const base = path.basename(name);
  if (base !== name || base.includes("..")) return null;
  return base;
}

/** Identifiant stable d'un chapitre = slug du nom de fichier sans extension. */
export function chapterIdFromFileName(fileName: string): string {
  const base = fileName.replace(/\.(pdf|md)$/i, "");
  return base
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export function chapterOrderFromFileName(fileName: string): number {
  const m = fileName.match(/^(\d+)/);
  return m ? parseInt(m[1], 10) : 9999;
}

export function humanTitleFromFileName(fileName: string): string {
  const base = fileName.replace(/\.(pdf|md)$/i, "");
  return base.replace(/[_-]+/g, " ").replace(/\s+/g, " ").trim();
}

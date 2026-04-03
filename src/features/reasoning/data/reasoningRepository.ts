import fs from "node:fs/promises";
import path from "node:path";
import type { CourseModule, CourseSection, QuizQuestion } from "../types";
import { chapterIdFromFileName, chapterOrderFromFileName, humanTitleFromFileName } from "../lib/chapterId";
import { resolveCourseMaterialsDir } from "@/lib/courseMaterials";
import { courseModulesMock } from "./mocks/course.mock";
import { quizQuestionsMock } from "./mocks/quiz.mock";
import { quizByChapterId } from "./mocks/quizByChapter.mock";
import {
  examRevisionQuizQuestions,
  REVISION_EXAM_CHAPTER_ID,
} from "./mocks/examRevisionQuiz.mock";

export { REVISION_EXAM_CHAPTER_ID };

function slugify(input: string): string {
  return input
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function cleanInlineMarkdown(line: string): string {
  return line
    .replace(/`([^`]+)`/g, "$1")
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/\*([^*]+)\*/g, "$1")
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, "$1")
    .trim();
}

function toSection(idPrefix: string, title: string, lines: string[]): CourseSection {
  const paragraphs = lines
    .map((l) => l.trim())
    .filter((l) => l.length > 0)
    .filter((l) => !l.startsWith("```"))
    .map((l) => l.replace(/^[-*]\s+/, ""))
    .map(cleanInlineMarkdown)
    .filter(Boolean);

  return {
    id: `${idPrefix}-${slugify(title || "section")}`,
    title: title || "Section",
    paragraphs: paragraphs.length > 0 ? paragraphs : ["Contenu en cours de rédaction."],
  };
}

function splitMarkdownLines(content: string): string[] {
  return content.replaceAll("\r\n", "\n").replaceAll("\r", "\n").split("\n");
}

function parseMarkdownCourse(fileName: string, content: string): CourseModule {
  const lines = splitMarkdownLines(content);
  const moduleId = chapterIdFromFileName(fileName);
  const fallbackTitle = fileName.replace(/\.md$/i, "");
  const h1 = lines.find((l) => l.trim().startsWith("# "))?.replace(/^#\s+/, "").trim();
  const moduleTitle = h1 || humanTitleFromFileName(fileName) || fallbackTitle;

  const sections: CourseSection[] = [];
  let currentTitle = "Introduction";
  let currentLines: string[] = [];

  for (const raw of lines) {
    const line = raw.trimEnd();
    if (line.trim().startsWith("## ")) {
      sections.push(toSection(moduleId, currentTitle, currentLines));
      currentTitle = line.replace(/^##\s+/, "").trim();
      currentLines = [];
      continue;
    }

    if (line.trim().startsWith("# ")) {
      continue;
    }

    currentLines.push(line);
  }

  sections.push(toSection(moduleId, currentTitle, currentLines));

  const effectiveSections = sections.filter((s) => s.paragraphs.length > 0);
  const summary =
    effectiveSections.flatMap((s) => s.paragraphs)[0] ?? "Module importé depuis support de cours.";

  return {
    id: moduleId || "module",
    title: moduleTitle,
    summary,
    sections: effectiveSections,
    order: chapterOrderFromFileName(fileName),
  };
}

function courseModuleFromPdf(fileName: string): CourseModule {
  const id = chapterIdFromFileName(fileName);
  const title = humanTitleFromFileName(fileName);
  return {
    id,
    title,
    order: chapterOrderFromFileName(fileName),
    pdfFileName: fileName,
    summary: "Ce chapitre est fourni au format PDF. Consulte le document ci-dessous.",
    sections: [
      {
        id: `${id}-pdf-note`,
        title: "Lecture",
        paragraphs: [
          "Utilise le cadre ci-dessous pour lire le PDF, ou ouvre le menu du lecteur pour télécharger / afficher en plein écran.",
        ],
      },
    ],
  };
}

function sortFilesByChapter(files: string[]): string[] {
  return [...files].sort((a, b) => {
    const oa = chapterOrderFromFileName(a);
    const ob = chapterOrderFromFileName(b);
    if (oa !== ob) return oa - ob;
    return a.localeCompare(b, "fr");
  });
}

function sortModules(mods: CourseModule[]): CourseModule[] {
  return [...mods].sort((a, b) => {
    const oa = a.order ?? 9999;
    const ob = b.order ?? 9999;
    if (oa !== ob) return oa - ob;
    return a.title.localeCompare(b.title, "fr");
  });
}

async function tryLoadCourseModulesFromSupportDir(): Promise<CourseModule[] | null> {
  const dir = await resolveCourseMaterialsDir();
  if (!dir) return null;

  try {
    const entries = await fs.readdir(dir, { withFileTypes: true });
    const pdfFiles = sortFilesByChapter(
      entries.filter((e) => e.isFile() && e.name.toLowerCase().endsWith(".pdf")).map((e) => e.name),
    );
    const mdFiles = sortFilesByChapter(
      entries.filter((e) => e.isFile() && e.name.toLowerCase().endsWith(".md")).map((e) => e.name),
    );

    if (pdfFiles.length === 0 && mdFiles.length === 0) return null;

    const fromPdf = pdfFiles.map(courseModuleFromPdf);
    const fromMd = await Promise.all(
      mdFiles.map(async (file) => {
        const full = path.join(dir, file);
        const content = await fs.readFile(full, "utf-8");
        return parseMarkdownCourse(file, content);
      }),
    );

    return sortModules([...fromPdf, ...fromMd]);
  } catch {
    return null;
  }
}

export async function getCourseModules(): Promise<CourseModule[]> {
  const supportModules = await tryLoadCourseModulesFromSupportDir();
  if (supportModules && supportModules.length > 0) {
    return supportModules;
  }
  return structuredClone(courseModulesMock);
}

function fallbackQuestionsForUnknownChapter(chapterId: string): QuizQuestion[] {
  return structuredClone(quizQuestionsMock).map((q, i) => ({
    ...q,
    id: `${chapterId}-fb-${i}-${q.id}`,
  }));
}

/** Questions du quiz pour un chapitre (clé = `CourseModule.id` ou `REVISION_EXAM_CHAPTER_ID`). */
export function getQuizQuestionsForChapter(chapterId: string): QuizQuestion[] {
  if (chapterId === REVISION_EXAM_CHAPTER_ID) {
    return structuredClone(examRevisionQuizQuestions);
  }
  const specific = quizByChapterId[chapterId];
  if (specific?.length) return structuredClone(specific);
  return fallbackQuestionsForUnknownChapter(chapterId);
}

export async function getQuizQuestions(): Promise<QuizQuestion[]> {
  return structuredClone(quizQuestionsMock);
}

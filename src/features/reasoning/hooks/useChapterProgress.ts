"use client";

import { useCallback, useEffect, useState } from "react";

const STORAGE_KEY = "formalisme-km-chapters-v1";

type ChapterProgressV1 = {
  version: 1;
  completed: Record<string, string>;
};

function readProgress(): Record<string, string> {
  if (typeof window === "undefined") return {};
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const p = JSON.parse(raw) as Partial<ChapterProgressV1>;
    if (p.version !== 1 || !p.completed || typeof p.completed !== "object") return {};
    return p.completed;
  } catch {
    return {};
  }
}

function writeProgress(completed: Record<string, string>) {
  const payload: ChapterProgressV1 = { version: 1, completed };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
}

export function useChapterProgress() {
  const [completed, setCompleted] = useState<Record<string, string>>({});

  useEffect(() => {
    setCompleted(readProgress());
  }, []);

  const markComplete = useCallback((chapterId: string) => {
    const prev = readProgress();
    const next = { ...prev, [chapterId]: new Date().toISOString() };
    setCompleted(next);
    writeProgress(next);
  }, []);

  const unmarkComplete = useCallback((chapterId: string) => {
    const prev = readProgress();
    const { [chapterId]: _removed, ...rest } = prev;
    setCompleted(rest);
    writeProgress(rest);
  }, []);

  const isComplete = useCallback((chapterId: string) => !!completed[chapterId], [completed]);

  return { completed, markComplete, unmarkComplete, isComplete };
}

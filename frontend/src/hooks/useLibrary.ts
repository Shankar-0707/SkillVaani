import { useEffect, useRef, useState } from 'react';
import { skillVaaniApi as api } from '@/lib/api';
import type { Library, Lesson } from '@/types/skillvaani';

export function resolveLesson(data: Library) {
  const current = data.progress.currentLessonId;
  return (
    data.course.lessons.find((l) => l.id === current) ??
    data.generated.find((l) => l.id === current) ??
    data.course.lessons[0]
  );
}
export function useLibrary() {
  const [data, setData] = useState<Library>();
  const [error, setError] = useState('');
  const [attempt, setAttempt] = useState(0);
  const [busy, setBusy] = useState(false);
  const locked = useRef(false);
  useEffect(() => {
    let valid = true;
    async function load() {
      const [catalog, progress, saved] = await Promise.all([
        api.getCatalog(),
        api.getProgress(),
        api.getGeneratedLessons().catch(() => null),
      ]);
      const course = await api.getCourse(progress.courseId);
      if (valid)
        setData({
          catalog,
          progress,
          course,
          generated: saved ?? [],
          generatedFailed: saved === null,
        });
    }
    load().catch((e) => {
      if (valid) setError(String(e));
    });
    return () => {
      valid = false;
    };
  }, [attempt]);
  async function write(task: () => Promise<void>) {
    if (locked.current) return;
    locked.current = true;
    setBusy(true);
    setError('');
    try {
      await task();
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    } finally {
      locked.current = false;
      setBusy(false);
    }
  }
  function retry() {
    setError('');
    setAttempt((a) => a + 1);
  }
  return { data, setData, error, setError, busy, write, retry };
}

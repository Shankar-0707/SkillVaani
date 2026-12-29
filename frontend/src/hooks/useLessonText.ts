import { useEffect, useState } from 'react';
import { localize, chunks, skillVaaniApi } from '@/lib/api';
import type { Lesson } from '@/types/skillvaani';

export function useLessonText(lesson: Lesson | undefined, part: number, lang: string) {
  const [attempt, retry] = useState(0);
  const [data, setData] = useState<{
    key: string;
    script: string;
    label: string;
    terms: string[];
    failed: boolean;
  }>();
  const key = JSON.stringify([lesson?.id, part, lang, attempt]);
  useEffect(() => {
    const item = lesson?.parts[part];
    if (!lesson || !item) return;
    const controller = new AbortController();
    const signal = controller.signal;
    const source =
      lesson.isGenerated && lesson.languageCode !== lang ? lesson.languageCode : undefined;
    let failed = false;
    async function resolve(record: Record<string, string>, speech = false) {
      if (!source && record[lang]) return record[lang];
      const base = localize(record, source || lang);
      try {
        const result = [];
        for (const piece of chunks(base, 950)) {
          signal.throwIfAborted();
          const out = await skillVaaniApi.translate(piece, lang, signal);
          if (speech && piece === out && /[a-zA-Z\u0900-\u0dff]{3}/.test(piece)) failed = true;
          result.push(out);
        }
        return result.join(' ');
      } catch {
        failed = true;
        return base;
      }
    }
    Promise.all([
      resolve(item.script, true),
      resolve(item.label),
      ...lesson.keyTerms.map((term) => resolve(term.meaning)),
    ]).then(([script, label, ...terms]) => {
      if (!signal.aborted) setData({ key, script, label, terms, failed });
    });
    return () => controller.abort();
  }, [lesson, part, lang, key]);
  return { text: data?.key === key ? data : undefined, retry: () => retry((a) => a + 1) };
}

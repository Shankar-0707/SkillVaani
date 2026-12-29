import type {
  AskHistoryTurn,
  AskResult,
  Catalog,
  ContributorStats,
  CourseDetail,
  ExpertContribution,
  GradeResult,
  LearnerProgress,
  Lesson,
} from '@/types/skillvaani';

const ttsCache = new Map<string, string>();
const translateCache = new Map<string, string>();

export async function apiFetch<T>(path: string, options: RequestInit = {}): Promise<T> {
  const res = await fetch(`/api${path}`, options);
  const body = (await res.json().catch(() => null)) as {
    status?: boolean;
    message?: string;
    data?: T;
  } | null;

  if (!body || !body.status) {
    throw new Error(body?.message || `Request failed (${res.status})`);
  }
  return body.data as T;
}

export function localize(record: Record<string, string> | undefined, lang: string): string {
  if (!record) return '';
  return record[lang] ?? record['en-IN'] ?? Object.values(record)[0] ?? '';
}

export async function synthesizeSpeech(
  text: string,
  languageCode: string,
  pace = 1,
  signal?: AbortSignal,
): Promise<string> {
  const key = `${languageCode}|${pace}|${text}`;
  const hit = ttsCache.get(key);
  if (hit) return hit;

  const data = await apiFetch<{ audioBase64: string; mimeType: string }>('/tts', {
    signal,
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text, languageCode, pace }),
  });
  const src = `data:${data.mimeType};base64,${data.audioBase64}`;
  ttsCache.set(key, src);
  return src;
}

export const skillVaaniApi = {
  getCatalog: () => apiFetch<Catalog>('/catalog'),
  getProgress: () => apiFetch<LearnerProgress>('/progress'),
  updatePreferences: (payload: {
    languageCode?: string;
    courseId?: string;
    currentLessonId?: string;
  }) =>
    apiFetch<LearnerProgress>('/progress/preferences', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    }),
  getCourse: (courseId: string) => apiFetch<CourseDetail>(`/courses/${courseId}`),
  completeLesson: (lessonId: string) =>
    apiFetch<LearnerProgress>(`/progress/lessons/${lessonId}/complete`, {
      method: 'POST',
    }),
  recordQuizScore: (lessonId: string, correct: number, total: number) =>
    apiFetch<LearnerProgress>(`/progress/lessons/${lessonId}/quiz-score`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ correct, total }),
    }),
  getGeneratedLessons: () => apiFetch<Lesson[]>('/lessons/generated'),
  generateLesson: (payload: {
    niche: string;
    equipmentType: string;
    brand?: string;
    model?: string;
    manufacturingYear?: string;
    problem: string;
    languageCode: string;
  }) =>
    apiFetch<Lesson>('/lessons/generate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    }),
  generateLessonFromDocument: (form: FormData) =>
    apiFetch<Lesson>('/lessons/from-document', {
      method: 'POST',
      body: form,
    }),
  transcribeAudio: (blob: Blob, languageCode: string) => {
    const form = new FormData();
    form.append('file', blob, audioName(blob));
    form.append('languageCode', languageCode);
    return apiFetch<{ transcript: string; languageCode: string }>('/stt', {
      method: 'POST',
      body: form,
    });
  },
  askText: (payload: {
    lessonId: string;
    languageCode: string;
    question: string;
    history: AskHistoryTurn[];
  }) =>
    apiFetch<AskResult>('/ask', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    }),
  askVoice: (payload: {
    blob: Blob;
    lessonId: string;
    languageCode: string;
    history: AskHistoryTurn[];
  }) => {
    const form = new FormData();
    form.append('file', payload.blob, audioName(payload.blob));
    form.append('lessonId', payload.lessonId);
    form.append('languageCode', payload.languageCode);
    form.append('history', JSON.stringify(payload.history));
    return apiFetch<AskResult>('/ask', { method: 'POST', body: form });
  },
  gradeQuiz: (payload: {
    lessonId: string;
    questionId: string;
    optionId: string;
    languageCode: string;
  }) =>
    apiFetch<GradeResult>('/quiz/grade', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    }),
  getCommunity: () => apiFetch<ExpertContribution[]>('/community'),
  getLeaderboard: () => apiFetch<ContributorStats[]>('/community/leaderboard'),
  submitCommunity: (form: FormData) =>
    apiFetch<ExpertContribution>('/community', { method: 'POST', body: form }),
  reviewCommunity: (id: string, status: 'approved' | 'rejected') =>
    apiFetch<ExpertContribution>(`/community/${id}/review`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status }),
    }),
  translate: async (
    text: string,
    targetLanguageCode: string,
    signal?: AbortSignal,
  ): Promise<string> => {
    const clean = (text ?? '').trim();
    if (!clean) return '';
    const key = `${targetLanguageCode}|${clean}`;
    const hit = translateCache.get(key);
    if (hit) return hit;
    const data = await apiFetch<{ translatedText: string }>('/translate', {
      signal,
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text: clean, targetLanguageCode, sourceLanguageCode: 'auto' }),
    });
    const out = data.translatedText || clean;
    if (out !== clean) translateCache.set(key, out);
    return out;
  },
};

function audioName(blob: Blob) {
  return (
    'recording.' + (blob.type.includes('mp4') ? 'm4a' : blob.type.includes('ogg') ? 'ogg' : 'webm')
  );
}
export function chunks(input: string, limit: number) {
  const result: string[] = [];
  let text = input.trim();
  while (text.length > limit) {
    const window = text.slice(0, limit);
    const boundary = Math.max(window.lastIndexOf(' '), window.lastIndexOf('\n'));
    let end = boundary > limit / 2 ? boundary : limit;
    if (/[\uD800-\uDBFF]/.test(text[end - 1])) end--;
    result.push(text.slice(0, end));
    text = text.slice(end).trimStart();
  }
  if (text) result.push(text);
  return result;
}

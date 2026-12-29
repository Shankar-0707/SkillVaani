'use client';
import { useState, useEffect, useRef } from 'react';
import { AppShell } from '@/components/AppShell';
import { Icon } from '@/components/Icon';
import { HomeShowcaseView } from '@/components/HomeShowcaseView';
import { DashboardView } from '@/components/DashboardView';
import { OnboardingView } from '@/components/OnboardingView';
import { CreateLessonView } from '@/components/CreateLessonView';
import { AskDoubtView } from '@/components/AskDoubtView';
import { LessonPlayerView } from '@/components/LessonPlayerView';
import { SessionContext } from '@/components/mixtape/Sections';
import { useLibrary, resolveLesson } from '@/hooks/useLibrary';
import { usePlayback } from '@/hooks/usePlayback';
import { useLessonText } from '@/hooks/useLessonText';
import { skillVaaniApi as api } from '@/lib/api';
import { t, type UiKey } from '@/lib/i18n';
import type { Lesson, View, Mode } from '@/types/skillvaani';

export default function SkillVaaniApp() {
  const { data, setData, busy, error, setError, write, retry } = useLibrary();
  const [view, setView] = useState<View>('home');
  const [mode, setMode] = useState<Mode>('prompt');
  const [side, setSide] = useState<'A' | 'B'>('A');
  const [part, setPart] = useState(0);
  const [pace, setPace] = useState(1);
  const [draft, setDraft] = useState('');
  const autoplay = useRef(false);
  const lang = data?.progress.languageCode ?? 'en-IN';
  const u = (key: UiKey) => t(lang, key);
  useEffect(() => {
    document.documentElement.lang = lang === 'od-IN' ? 'or-IN' : lang;
  }, [lang]);
  const audio = usePlayback(lang, (label) =>
    setError(u('audioError') + ' · ' + label + ' · ' + u('retry')),
  );
  const lesson = data && resolveLesson(data);
  const content = useLessonText(
    (view === 'lesson' || view === 'ask') && side === 'A' ? lesson : undefined,
    part,
    lang,
  );
  function play(rate = pace) {
    const text = content.text;
    if (text?.script && !text.failed)
      audio.speak('lesson', text.label || lesson?.title || u('lessonWord'), text.script, rate);
  }
  useEffect(() => {
    if (autoplay.current && content.text && view === 'lesson' && side === 'A') {
      autoplay.current = false;
      play();
    }
  });
  function stop() {
    autoplay.current = false;
    audio.stop();
  }
  function navigate(next: View, entry: Mode = 'prompt') {
    stop();
    setMode(entry);
    setDraft('');
    setView(next);
    setError('');
    if (next !== 'lesson' && next !== 'ask') setSide('A');
  }
  if (!data)
    return (
      <main className="wrap stage">
        <h1>SkillVaani</h1>
        {error ? (
          <div role="alert">
            {error}{' '}
            <button className="primary" onClick={retry}>
              {u('retry')}
            </button>
          </div>
        ) : (
          <progress aria-label={u('thinking')} />
        )}
      </main>
    );
  const library = data;
  const { catalog, course, progress } = library;
  function reset() {
    setSide('A');
    setPart(0);
  }
  function pickCourse(courseId: string) {
    stop();
    if (courseId === course.id) {
      navigate('dashboard');
      return;
    }
    void write(async () => {
      const detail = await api.getCourse(courseId);
      const updated = await api.updatePreferences({ courseId });
      setData({ ...library, course: detail, progress: updated });
      reset();
      navigate('dashboard');
    });
  }
  function pickLanguage(languageCode: string) {
    if (languageCode === lang) return;
    stop();
    void write(async () => {
      const updated = await api.updatePreferences({ languageCode });
      setData({ ...library, progress: updated });
      setDraft('');
    });
  }
  function open(item: Lesson) {
    stop();
    void write(async () => {
      const updated = await api.updatePreferences({ currentLessonId: item.id });
      setData((prev) => prev && { ...prev, progress: updated });
      reset();
      navigate('lesson');
    });
  }
  function generated(item: Lesson) {
    setData(
      (prev) =>
        prev && { ...prev, generated: [item, ...prev.generated.filter((l) => l.id !== item.id)] },
    );
    open(item);
  }
  function complete() {
    if (!lesson) return;
    stop();
    void write(async () => {
      const updated = await api.completeLesson(lesson.id);
      setData({ ...library, progress: updated });
      reset();
      navigate('dashboard');
    });
  }
  function ask() {
    navigate('ask');
    if (side === 'B') setDraft(u('request') + ' — ' + lesson?.title);
  }
  const clip = audio.clip;
  const player = clip && (
    <div className="mini">
      <span role="status">
        {clip.label} ·{' '}
        {u(clip.state === 'loading' ? 'thinking' : clip.state === 'playing' ? 'playing' : 'paused')}
      </span>
      <button disabled={clip.state === 'loading'} onClick={audio.toggle}>
        <Icon name={clip.state === 'playing' ? 'pause' : 'play'} />
        <span>{u(clip.state === 'playing' ? 'pause' : 'listen')}</span>
      </button>
      <button onClick={stop}>
        <Icon name="stop" />
        <span>{u('stop')}</span>
      </button>
    </div>
  );
  return (
    <SessionContext.Provider
      value={{
        ...library,
        u,
        view,
        lesson,
        volume: catalog.courses.findIndex((c) => c.id === course.id) + 1,
        part,
        side,
        navigate,
        pickCourse,
        pickLanguage,
        flip: (s) => {
          if (s !== side) {
            stop();
            setSide(s);
          }
        },
      }}
    >
      <AppShell player={player} busy={busy} error={error} clear={() => setError('')}>
        {view === 'home' && (
          <HomeShowcaseView
            play={() => {
              navigate('lesson');
              autoplay.current = side === 'A';
            }}
          />
        )}
        {view === 'onboarding' && <OnboardingView />}
        {view === 'dashboard' && (
          <DashboardView
            open={open}
            retry={() =>
              void write(async () =>
                setData({
                  ...library,
                  generated: await api.getGeneratedLessons(),
                  generatedFailed: false,
                }),
              )
            }
          />
        )}
        {view === 'create' && <CreateLessonView key={mode} mode={mode} onGenerated={generated} />}
        {view === 'lesson' && (
          <LessonPlayerView
            audio={audio}
            content={content}
            select={(i) => {
              stop();
              setPart(i);
              autoplay.current = true;
            }}
            play={() => play()}
            pace={pace}
            changePace={() => {
              const rate = pace === 1 ? 1.25 : pace === 1.25 ? 0.75 : 1;
              setPace(rate);
              if (clip?.id === 'lesson') {
                if (clip.state === 'paused') stop();
                else play(rate);
              }
            }}
            complete={complete}
            ask={ask}
          />
        )}
        {view === 'ask' && lesson && (
          <AskDoubtView
            key={lang + lesson.id}
            lesson={lesson}
            draft={draft}
            audio={audio}
            script={content.text?.script}
          />
        )}
      </AppShell>
    </SessionContext.Provider>
  );
}

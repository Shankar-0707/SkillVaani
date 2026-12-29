import { useState } from 'react';
import { skillVaaniApi as api } from '@/lib/api';
import type { AskHistoryTurn, AskResult, Lesson } from '@/types/skillvaani';
import { useRecorder, useRequest } from '@/hooks/useRecorder';
import type { Playback } from '@/hooks/usePlayback';
import { Masthead, Kicker, useSession } from './mixtape/Sections';
import { Cassette } from './mixtape/Artwork';
import { Icon } from './Icon';
export function AskDoubtView({
  lesson,
  draft,
  audio,
  script,
}: {
  lesson: Lesson;
  draft: string;
  audio: Playback;
  script?: string;
}) {
  const { u, progress, side, volume, navigate, course } = useSession();
  const languageCode = progress.languageCode;
  const [question, setQuestion] = useState(draft);
  const [history, setHistory] = useState<AskHistoryTurn[]>([]);
  const [result, setResult] = useState<AskResult>();
  const { loading, run, error, setError } = useRequest(languageCode);
  const mic = useRecorder(
    languageCode,
    (b) => submit(b),
    () => setError(u('micError')),
  );
  const blocked = loading || mic.pending || mic.recording;
  const clip = audio.clip?.id === 'answer' ? audio.clip : null;
  const suggestions = result?.suggestions?.length
    ? result.suggestions
    : [
        ...lesson.quiz
          .slice(0, 2)
          .map((q) => q.question[languageCode])
          .filter(Boolean),
        ...lesson.keyTerms.slice(0, 1).map((term) => term.term + '?'),
        u('request'),
        u('again'),
      ];
  function label(r: AskResult) {
    return u(r.aiGenerated ? 'aiMentor' : r.matched ? 'fromLesson' : 'simpleAnswer');
  }
  function submit(input: string | Blob) {
    if (typeof input === 'string' && !input.trim()) return;
    audio.stop();
    const common = { lessonId: lesson.id, languageCode, history: history.slice(-6) };
    void run(
      () =>
        typeof input === 'string'
          ? api.askText({ ...common, question: input.trim() })
          : api.askVoice({ ...common, blob: input }),
      (r) => {
        setHistory((prev) => [
          ...prev.slice(-4),
          { role: 'user', content: r.question },
          { role: 'assistant', content: r.answer },
        ]);
        setQuestion(r.fromAudio ? r.question : '');
        setResult(r);
        audio.speak('answer', label(r), r.answer);
      },
    );
  }
  return (
    <>
      <Masthead index="ASK" title={u('askDoubtTitle')} />
      <div className="columns">
        <section className="panel">
          <Kicker>Q &amp; A</Kicker>
          <h3>{lesson.title}</h3>
          <small>{lesson.context?.problem || course.title}</small>
          <label htmlFor="q">{u('typeDoubtPlaceholder')}</label>
          <textarea
            id="q"
            value={question}
            disabled={blocked}
            onChange={(e) => setQuestion(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) {
                e.preventDefault();
                submit(question);
              }
            }}
          />
          <div className="suggestions">
            {suggestions.map((q, i) => (
              <button
                key={i}
                className="chip"
                disabled={blocked}
                onClick={() => {
                  setQuestion(q);
                  submit(q);
                }}
              >
                {q}
              </button>
            ))}
          </div>
          <div className="actions">
            <button
              className="pill"
              disabled={loading || mic.pending}
              aria-pressed={mic.recording}
              onClick={() => {
                audio.stop();
                void mic.toggle();
              }}
            >
              <Icon name={mic.recording ? 'stop' : 'mic'} />
              {u(mic.recording ? 'stop' : 'tapMicAsk')}
            </button>
            <button
              className="primary"
              disabled={blocked || !question.trim()}
              onClick={() => submit(question)}
            >
              {u(loading ? 'thinking' : 'send')}
              <Icon name="arrow" />
            </button>
          </div>
          {error && (
            <p className="bad" role="alert">
              {u('retry')} · {error}
            </p>
          )}
          <div id="reply" role="status">
            {mic.recording && u('listeningNow')}
            {result && (
              <>
                <p>
                  <strong>{result.question}</strong>
                </p>
                <span className="badge">{label(result)}</span>
                <p className="transcript">{result.answer}</p>
                {result.communitySources?.map((s) => (
                  <small key={s.id}>
                    {s.contributorName} · {s.yearsExperience}
                  </small>
                ))}
                <button
                  className="link"
                  disabled={blocked || clip?.state === 'loading'}
                  onClick={() =>
                    clip ? audio.toggle() : audio.speak('answer', label(result), result.answer)
                  }
                >
                  <Icon name={clip?.state === 'playing' ? 'pause' : 'play'} />
                  {u(clip?.state === 'playing' ? 'pause' : 'listenAnswer')}
                </button>
              </>
            )}
          </div>
        </section>
        <div className={'panel focus' + (clip?.state === 'playing' ? ' live' : '')}>
          <Kicker>TAPE / {side}</Kicker>
          <Cassette side={side} volume={volume} />
          <h3>{lesson.title}</h3>
          <p>{side === 'B' ? u('missing') : script}</p>
          <button className="pill wide" onClick={() => navigate('lesson')}>
            {u('back')} →
          </button>
        </div>
      </div>
    </>
  );
}

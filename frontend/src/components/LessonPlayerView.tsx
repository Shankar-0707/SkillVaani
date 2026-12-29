import { localize } from '@/lib/api';
import type { Playback } from '@/hooks/usePlayback';
import type { useLessonText } from '@/hooks/useLessonText';
import { Kicker, Masthead, useSession } from './mixtape/Sections';
import { Cassette } from './mixtape/Artwork';
import { SideSwitch, Waveform } from './mixtape/Deck';
import { Icon } from './Icon';
export function LessonPlayerView({
  audio,
  content,
  select,
  play,
  pace,
  changePace,
  complete,
  ask,
}: {
  audio: Playback;
  content: ReturnType<typeof useLessonText>;
  select: (index: number) => void;
  play: () => void;
  pace: number;
  changePace: () => void;
  complete: () => void;
  ask: () => void;
}) {
  const { lesson, part, side, volume, u, progress, course } = useSession();
  const { text, retry } = content;
  const clip = audio.clip?.id === 'lesson' ? audio.clip : null;
  const live = clip?.state === 'playing';
  const a = side === 'A';
  if (!lesson) return <p>{u('empty')}</p>;
  const ctx = lesson.context;
  return (
    <>
      <Masthead title={u('now') + ' · ' + side} index="PLAY" />
      <div className="columns">
        <section className={'panel focus' + (live ? ' live' : '')}>
          <Kicker>
            {lesson.isGenerated
              ? u('customAiLesson')
              : course.title + ' / ' + String(lesson.number).padStart(2, '0')}
          </Kicker>
          <h2>{lesson.title}</h2>
          {ctx && (
            <p>
              {[
                ctx.niche,
                ctx.equipmentType,
                ctx.brand,
                ctx.model,
                ctx.manufacturingYear,
                ctx.problem,
              ]
                .filter(Boolean)
                .join(' · ')}
            </p>
          )}
          <SideSwitch />
          <Cassette side={side} volume={volume} />
          <Waveform />
          {a && lesson.parts.length > 0 && (
            <>
              <label htmlFor="part">
                {u('partOf')} {part + 1} / {lesson.parts.length}
              </label>
              <select id="part" value={part} onChange={(e) => select(Number(e.target.value))}>
                {lesson.parts.map((p, i) => (
                  <option key={i} value={i}>
                    {i + 1}.{' '}
                    {i === part && text ? text.label : localize(p.label, progress.languageCode)}
                  </option>
                ))}
              </select>
              <div className="actions transport">
                <button
                  className="primary"
                  disabled={!text?.script || text.failed || clip?.state === 'loading'}
                  onClick={() => (clip ? audio.toggle() : play())}
                >
                  <Icon name={live ? 'pause' : 'play'} />
                  {u(live ? 'pause' : 'listen')}
                </button>
                <button
                  className="pill"
                  disabled={!clip || clip.state === 'loading'}
                  onClick={audio.rewind}
                >
                  ↶ 10s
                </button>
                <button className="pill" disabled={!text?.script || text.failed} onClick={play}>
                  ↻ {u('repeat')}
                </button>
                <button className="pill pace" onClick={changePace}>
                  {pace}×
                </button>
              </div>
              <div role="status" className="notice">
                Sarvam AI ·{' '}
                {clip
                  ? u(live ? 'playing' : clip.state === 'loading' ? 'thinking' : 'paused')
                  : lesson.durationLabel}
              </div>
            </>
          )}
        </section>
        <section className="panel">
          <Kicker>{u(a ? 'script' : 'example')}</Kicker>
          <h3>{a ? text?.label : lesson.title}</h3>
          <p className="text">
            {!a
              ? u('missing')
              : !lesson.parts.length
                ? u('empty')
                : (text?.script ?? u('thinking'))}
          </p>
          {a && text?.failed && (
            <div role="alert">
              {u('translationError')}{' '}
              <button className="pill" onClick={retry}>
                {u('retry')}
              </button>
            </div>
          )}
          {a && text && lesson.keyTerms.length > 0 && (
            <>
              <h3>{u('keyTerms')}</h3>
              {lesson.keyTerms.map((term, i) => (
                <p key={i}>
                  <b>{term.term}</b> · {text.terms[i]}{' '}
                  <button
                    className="link term-play"
                    disabled={
                      text.failed ||
                      (audio.clip?.id === 'term' + i && audio.clip.state === 'loading')
                    }
                    aria-label={
                      u(
                        audio.clip?.id === 'term' + i && audio.clip.state === 'playing'
                          ? 'pause'
                          : 'listen',
                      ) +
                      ' ' +
                      term.term
                    }
                    onClick={() =>
                      audio.clip?.id === 'term' + i
                        ? audio.toggle()
                        : audio.speak('term' + i, term.term, term.term + '. ' + text.terms[i])
                    }
                  >
                    <Icon
                      name={
                        audio.clip?.id === 'term' + i && audio.clip.state === 'playing'
                          ? 'pause'
                          : 'play'
                      }
                    />
                  </button>
                </p>
              ))}
            </>
          )}
          {lesson.communitySources?.map((s) => (
            <span className="badge" key={s.id}>
              {u('fieldInsight')} · {s.contributorName} ({s.yearsExperience})
            </span>
          ))}
          <button className="pill wide" onClick={ask}>
            <Icon name="mic" />
            {u(a ? 'askDoubtBtn' : 'request')}
          </button>
          <button className="primary wide" onClick={complete}>
            <Icon name="check" />
            {u('markUnderstood')}
          </button>
        </section>
      </div>
    </>
  );
}

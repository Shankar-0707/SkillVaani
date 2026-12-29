import { Kicker, ManualPromo, Masthead, useSession } from './mixtape/Sections';
import { Cassette } from './mixtape/Artwork';
import { Icon } from './Icon';
import type { Lesson } from '@/types/skillvaani';
function TrackList({ items, open }: { items: Lesson[]; open: (lesson: Lesson) => void }) {
  const { progress, lesson } = useSession();
  return items.map((item, i) => (
    <button
      className="line"
      key={item.id}
      aria-current={lesson?.id === item.id ? 'true' : undefined}
      onClick={() => open(item)}
    >
      <strong>{String(i + 1).padStart(2, '0')}</strong>
      <span>{item.title}</span>
      <Icon name={progress.completedLessonIds.includes(item.id) ? 'check' : 'play'} />
    </button>
  ));
}
export function DashboardView({ open, retry }: { open: (l: Lesson) => void; retry: () => void }) {
  const { course, progress, lesson, generated, generatedFailed, u, volume, navigate } =
    useSession();
  const count = course.lessons.filter((l) => progress.completedLessonIds.includes(l.id)).length;
  return (
    <>
      <Masthead index="LIBRARY" title={u('library')} />
      <div className="columns">
        <div className="stack">
          <section className="panel focus">
            <Kicker>{lesson?.isGenerated ? u('customAiLesson') : course.title}</Kicker>
            <h2>{lesson?.title || u('empty')}</h2>
            <Cassette side="A" volume={volume} />
            <div className="track">
              <div style={{ width: (100 * count) / (course.lessons.length || 1) + '%' }} />
            </div>
            <small>
              {lesson?.isGenerated ? course.title + ' · ' : ''}
              {count} / {course.lessons.length} {u('done')}
            </small>
            <button className="primary wide" disabled={!lesson} onClick={() => navigate('lesson')}>
              <Icon name="play" />
              {u('listen')}
            </button>
          </section>
          <button className="pill wide" onClick={() => navigate('create')}>
            {u('createCustomLesson')}
          </button>
          {(generatedFailed || generated.length > 0) && (
            <section className="panel">
              <h3>{u('yourCustomLessons')}</h3>
              <TrackList items={generated} open={open} />
              {generatedFailed && (
                <button className="pill" onClick={retry}>
                  {u('retry')}
                </button>
              )}
            </section>
          )}
        </div>
        <div className="panel">
          <Kicker>TRACK LIST</Kicker>
          <h3>{course.title}</h3>
          <TrackList items={course.lessons} open={open} />
          {!course.lessons.length && <p>{u('empty')}</p>}
          <button className="link" onClick={() => navigate('onboarding')}>
            {u('change')} →
          </button>
        </div>
      </div>
      <ManualPromo />
    </>
  );
}

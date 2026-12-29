import { useSession } from './Sections';
import { Icon } from '../Icon';
export function SideSwitch() {
  const { side, flip, u } = useSession();
  return (
    <div className="flips" role="group" aria-label={u('tape')}>
      {(['A', 'B'] as const).map((k) => (
        <button key={k} type="button" aria-pressed={k === side} onClick={() => flip(k)}>
          <span>{k}</span> {u(k === 'A' ? 'lessonWord' : 'example')}
        </button>
      ))}
    </div>
  );
}
export function HomeDeck({ play }: { play: () => void }) {
  const { side, course, lesson, u } = useSession();
  return (
    <div className="deck">
      <SideSwitch />
      <button className="sample" disabled={!lesson} onClick={play}>
        <span className="round">
          <Icon name="play" />
        </span>
        <span>
          <small>
            {u(side === 'A' ? 'listen' : 'example')} · {side} /{' '}
            {lesson?.isGenerated ? u('customAiLesson') : course.title}
          </small>
          {!lesson ? u('empty') : side === 'A' ? lesson.title : u('request')}
        </span>
        <Icon name="arrow" />
      </button>
    </div>
  );
}
export function Waveform() {
  return (
    <div className="wave" aria-hidden="true">
      {Array.from({ length: 56 }, (_, i) => (
        <i
          key={i}
          style={{
            height: 8 + Math.abs(Math.sin(i * 1.5)) * 17,
            animationDelay: '-' + (i % 7) / 10 + 's',
          }}
        />
      ))}
    </div>
  );
}

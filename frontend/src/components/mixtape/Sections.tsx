import { createContext, useContext } from 'react';
import type { Library, View, Mode, Lesson } from '@/types/skillvaani';
import type { UiKey } from '@/lib/i18n';
import { Boombox, Cassette, Manual, Solar, TradeDrawing, type Tape } from './Artwork';
import { Icon } from '../Icon';
export interface Session extends Library, Tape {
  u: (key: UiKey) => string;
  lesson?: Lesson;
  part: number;
  view: View;
  navigate: (v: View, mode?: Mode) => void;
  pickCourse: (id: string) => void;
  pickLanguage: (code: string) => void;
  flip: (s: Tape['side']) => void;
}
export const SessionContext = createContext<Session | null>(null);
export function useSession() {
  const session = useContext(SessionContext);
  if (!session) throw Error('Missing session');
  return session;
}
export function Kicker({ children }: { children: React.ReactNode }) {
  return <div className="k">{children}</div>;
}
export function Masthead({ title, index }: { title: string; index: string }) {
  const { side, volume } = useSession();
  return (
    <div className="mast">
      <div>
        <Kicker>MIXTAPE / {index}</Kicker>
        <h1>{title}</h1>
      </div>
      <Boombox side={side} volume={volume} />
    </div>
  );
}
export function TapeShelf() {
  const { catalog, pickCourse, u } = useSession();
  return (
    <div className="shelf">
      {catalog.courses.map((c, i) => (
        <button
          key={c.id}
          className={'box ' + (i % 2 ? 'sun' : 'ice')}
          onClick={() => pickCourse(c.id)}
        >
          <div>
            <span className="tag">VOL. {String(i + 1).padStart(2, '0')}</span>
            <h3>{c.title}</h3>
            <small>
              {c.lessonCount} {u('audioLessons')} ↗
            </small>
          </div>
          {c.id === 'solar-technician' ? (
            <Solar />
          ) : c.id === 'electrician-basics' ? (
            <TradeDrawing index={2} />
          ) : (
            <Cassette volume={i + 1} side="A" />
          )}
        </button>
      ))}
    </div>
  );
}
export function ManualPromo() {
  const { navigate, u } = useSession();
  return (
    <section className="box lime feature">
      <Manual />
      <div className="copy">
        <span className="tag">DOCUMENT AI</span>
        <h3>{u('promo')}</h3>
        <small>{u('uploadManualHint')}</small>
      </div>
      <button className="primary" onClick={() => navigate('create', 'document')}>
        <Icon name="scan" />
        {u('scan')}
      </button>
    </section>
  );
}

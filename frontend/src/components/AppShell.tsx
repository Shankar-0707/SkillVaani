import { useEffect, useRef } from 'react';
import { Navigation } from './BottomNav';
import { Icon } from './Icon';
import { useSession } from './mixtape/Sections';
export function AppShell({
  children,
  player,
  busy,
  error,
  clear,
}: {
  children: React.ReactNode;
  player: React.ReactNode;
  busy: boolean;
  error: string;
  clear: () => void;
}) {
  const { view, u, catalog, navigate, progress, pickLanguage } = useSession();
  const dock = useRef<HTMLDivElement>(null),
    main = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = dock.current!;
    const observer = new ResizeObserver(() => {
      document.body.style.setProperty('--dock', el.offsetHeight + 'px');
      // Keep visible playback controls clear when the mini-player appears or wraps.
      if (!el.querySelector('.mini')) return;
      const controls = main.current?.querySelector('.transport')?.getBoundingClientRect();
      const top = el.getBoundingClientRect().top;
      if (controls && controls.top < window.innerHeight && controls.bottom > top) {
        window.scrollBy(0, controls.bottom - top + 12);
      }
    });
    observer.observe(el);
    const transport = main.current?.querySelector('.transport');
    if (transport) observer.observe(transport);
    return () => {
      observer.disconnect();
      document.body.style.removeProperty('--dock');
    };
  }, [view, !!player]);
  useEffect(() => {
    window.scrollTo(0, 0);
    main.current?.focus({ preventScroll: true });
  }, [view]);
  return (
    <>
      <div inert={busy} aria-busy={busy}>
        <header className="wrap" id="top">
          <button className="brand" onClick={() => navigate('home')}>
            <Icon name="logo" />
            SkillVaani
          </button>
          <Navigation />
          <div className="flex">
            <select
              className="language"
              aria-label={u('languageLabel')}
              value={progress.languageCode}
              onChange={(e) => pickLanguage(e.target.value)}
            >
              {catalog.languages.map((l) => (
                <option key={l.code} value={l.code}>
                  {l.label}
                </option>
              ))}
            </select>
            <button className="primary" onClick={() => navigate('create')}>
              ＋ {u('make')}
            </button>
          </div>
        </header>
        <main tabIndex={-1} ref={main} className="wrap" id="main">
          {view === 'home' ? (
            children
          ) : (
            <div className="stage">
              <button className="back" onClick={() => navigate('home')}>
                ← {u('home')}
              </button>
              {children}
            </div>
          )}
        </main>
        <footer className="wrap footer row">
          <small>SkillVaani / Mixtape 02 · Sarvam AI</small>
          <button className="link" onClick={() => navigate('onboarding')}>
            {u('chooseLanguage')}
          </button>
        </footer>
        <div className="dock" ref={dock}>
          {player}
          <Navigation mobile />
        </div>
      </div>
      {busy && <progress className="pending" aria-label={u('thinking')} />}
      {error && (
        <div className="toast" role="alert">
          {error}{' '}
          <button aria-label={u('remove')} onClick={clear}>
            ×
          </button>
        </div>
      )}
    </>
  );
}

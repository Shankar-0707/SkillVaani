import { Masthead, TapeShelf, useSession } from './mixtape/Sections';
export function OnboardingView() {
  const { catalog, u, navigate, progress, pickLanguage } = useSession();
  return (
    <>
      <Masthead index="01" title={u('chooseLanguage')} />
      <div className="flex">
        {catalog.languages.map((l) => (
          <button
            key={l.code}
            lang={l.code === 'od-IN' ? 'or-IN' : l.code}
            aria-pressed={l.code === progress.languageCode}
            className={l.code === progress.languageCode ? 'primary' : 'pill'}
            onClick={() => pickLanguage(l.code)}
          >
            {l.label}
          </button>
        ))}
      </div>
      <h2 className="heading">{u('pick')}</h2>
      <TapeShelf />
      <div className="actions">
        <button className="primary" onClick={() => navigate('create')}>
          {u('createCustomLesson')}
        </button>
        <button className="pill" onClick={() => navigate('dashboard')}>
          {u('mobileLearn')} →
        </button>
      </div>
    </>
  );
}

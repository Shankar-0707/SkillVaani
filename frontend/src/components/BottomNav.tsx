import { Icon } from './Icon';
import { useSession } from './mixtape/Sections';
const tabs = [
  ['dashboard', 'list', 'mobileLearn'],
  ['create', 'plus', 'mobileCreate'],
  ['lesson', 'play', 'listen'],
  ['ask', 'mic', 'mobileAsk'],
] as const;
export function Navigation({ mobile = false }: { mobile?: boolean }) {
  const { navigate, u, view, lesson } = useSession();
  const buttons = tabs.map(([id, icon, label]) =>
    mobile && id === 'lesson' ? null : (
      <button
        key={id}
        disabled={!lesson && (id === 'lesson' || id === 'ask')}
        className={view === id ? 'selected' : ''}
        aria-current={view === id ? 'page' : undefined}
        onClick={() => navigate(id)}
      >
        {mobile && <Icon name={icon} />}
        {u(label)}
      </button>
    ),
  );
  return mobile ? (
    <div id="bottom" role="navigation">
      {buttons}
    </div>
  ) : (
    <nav>{buttons}</nav>
  );
}

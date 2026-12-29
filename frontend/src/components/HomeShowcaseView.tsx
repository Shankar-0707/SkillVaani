import { Icon } from './Icon';
import { Boombox } from './mixtape/Artwork';
import { HomeDeck } from './mixtape/Deck';
import { Kicker, ManualPromo, TapeShelf, useSession } from './mixtape/Sections';
export function HomeShowcaseView({ play }: { play: () => void }) {
  const { navigate, u, side, volume } = useSession();
  return (
    <>
      <section className="hero">
        <div>
          <Kicker>Radio Mixtape / Vol. 02</Kicker>
          <h1>
            {u('press')}
            <br />
            <em>{u('flip')}</em>
          </h1>
          <p>{u('intro')}</p>
          <div className="flex">
            <button className="primary big" onClick={() => navigate('create')}>
              <Icon name="mic" />
              {u('make')}
            </button>
            <button className="pill big" onClick={() => navigate('create', 'document')}>
              <Icon name="scan" />
              {u('scan')}
            </button>
          </div>
        </div>
        <div className="art">
          <Boombox side={side} volume={volume} />
          <HomeDeck play={play} />
        </div>
      </section>
      <div className="strip" aria-hidden="true">
        {Array.from({ length: 4 }, (_, i) => [
          <strong key={'s' + i}>✹</strong>,
          ' SKILLVAANI FM ',
          <strong key={'a' + i}>✹</strong>,
          ' SIDE A / ' + u('lessonWord').toUpperCase() + ' ',
          <strong key={'b' + i}>✹</strong>,
          ' SIDE B / ' + u('example').toUpperCase() + ' ',
        ])}
      </div>
      <section className="section">
        <div className="row">
          <h2>{u('shelf')}</h2>
          <button className="link" onClick={() => navigate('onboarding')}>
            {u('setup')}
            <Icon name="arrow" />
          </button>
        </div>
        <TapeShelf />
        <ManualPromo />
      </section>
    </>
  );
}

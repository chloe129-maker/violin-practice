import { useRoute, href, type Route } from './router';
import { LearnHome } from './features/learn/LearnHome';
import { LessonPage } from './features/learn/LessonPage';
import { TunerPage } from './features/tuner/TunerPage';
import { DronePage } from './features/drone/DronePage';
import { MetronomePage } from './features/metronome/MetronomePage';
import { drone } from './audio/drone';
import { metronome } from './audio/metronome';
import { settingsStore } from './state/settings';
import { useStore } from './state/store';
import { noteName } from './music/notes';
import { IconDrone, IconLearn, IconMetronome, IconStop, IconTarget, IconTuner } from './ui/icons';
import { IntonationPage } from './features/intonation/IntonationPage';

const TABS: { route: Route; label: string; icon: () => React.JSX.Element }[] = [
  { route: { name: 'learn' }, label: '学习', icon: IconLearn },
  { route: { name: 'tuner' }, label: '调音器', icon: IconTuner },
  { route: { name: 'intonation' }, label: '音准', icon: IconTarget },
  { route: { name: 'drone' }, label: '持续音', icon: IconDrone },
  { route: { name: 'metronome' }, label: '节拍器', icon: IconMetronome },
];

function MiniPlayer() {
  const d = useStore(drone.runtime);
  const m = useStore(metronome.runtime);
  const s = useStore(settingsStore);
  if (!d.playing && !m.running) return null;
  return (
    <div className="mini-player" role="status">
      {d.playing && (
        <div className="mini-chip">
          <a href={href({ name: 'drone' })}>
            <span className="pulse" /> 持续音 {noteName(s.drone.midi)}
            {s.drone.fifth && ` + ${noteName(s.drone.midi + 7)}`}
          </a>
          <button onClick={() => drone.stop()} aria-label="停止持续音">
            <IconStop />
          </button>
        </div>
      )}
      {m.running && (
        <div className="mini-chip">
          <a href={href({ name: 'metronome' })}>
            <span className={`pulse ${m.beat === 0 ? 'strong' : ''}`} key={`${m.bar}-${m.beat}`} /> 节拍器 ♩={m.bpm}
          </a>
          <button onClick={() => metronome.stop()} aria-label="停止节拍器">
            <IconStop />
          </button>
        </div>
      )}
    </div>
  );
}

export function App() {
  const route = useRoute();
  const activeTab = route.name === 'lesson' ? 'learn' : route.name;

  let page: React.JSX.Element;
  switch (route.name) {
    case 'lesson':
      page = <LessonPage id={route.id} />;
      break;
    case 'tuner':
      page = <TunerPage />;
      break;
    case 'drone':
      page = <DronePage />;
      break;
    case 'metronome':
      page = <MetronomePage />;
      break;
    case 'intonation':
      page = <IntonationPage />;
      break;
    default:
      page = <LearnHome />;
  }

  return (
    <div className="app">
      <nav className="tabs" aria-label="主导航">
        <div className="brand" aria-hidden>
          <img src={`${import.meta.env.BASE_URL}icon.svg`} alt="" width={36} height={36} />
        </div>
        {TABS.map((t) => (
          <a key={t.route.name} href={href(t.route)} className={activeTab === t.route.name ? 'active' : ''} aria-current={activeTab === t.route.name ? 'page' : undefined}>
            <t.icon />
            <span>{t.label}</span>
          </a>
        ))}
      </nav>
      <main className="main">{page}</main>
      <MiniPlayer />
    </div>
  );
}

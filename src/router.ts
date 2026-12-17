import { useSyncExternalStore } from 'react';

export type Route =
  | { name: 'learn' }
  | { name: 'lesson'; id: string }
  | { name: 'tuner' }
  | { name: 'drone' }
  | { name: 'metronome' }
  | { name: 'intonation' };

function parse(hash: string): Route {
  const parts = hash.replace(/^#\/?/, '').split('/');
  switch (parts[0]) {
    case 'lesson':
      return parts[1] ? { name: 'lesson', id: decodeURIComponent(parts[1]) } : { name: 'learn' };
    case 'tuner':
      return { name: 'tuner' };
    case 'drone':
      return { name: 'drone' };
    case 'metronome':
      return { name: 'metronome' };
    case 'intonation':
      return { name: 'intonation' };
    default:
      return { name: 'learn' };
  }
}

function subscribe(cb: () => void) {
  window.addEventListener('hashchange', cb);
  return () => window.removeEventListener('hashchange', cb);
}

const getHash = () => window.location.hash;

export function useRoute(): Route {
  const hash = useSyncExternalStore(subscribe, getHash, getHash);
  return parse(hash);
}

export function href(route: Route): string {
  return route.name === 'lesson' ? `#/lesson/${encodeURIComponent(route.id)}` : `#/${route.name}`;
}

export function go(route: Route) {
  window.location.hash = href(route);
}

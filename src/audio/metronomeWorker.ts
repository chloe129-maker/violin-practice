// A steady 25 ms tick that keeps running even when the main thread is busy.
// The real timing comes from the AudioContext clock; this only wakes the scheduler.
let timer: ReturnType<typeof setInterval> | null = null;

self.onmessage = (e: MessageEvent<{ cmd: 'start' | 'stop'; interval?: number }>) => {
  if (timer) clearInterval(timer);
  timer = null;
  if (e.data.cmd === 'start') {
    timer = setInterval(() => (self as unknown as Worker).postMessage('tick'), e.data.interval ?? 25);
  }
};

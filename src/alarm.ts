let ctx: AudioContext | null = null;
let timer: number | null = null;

function getCtx(): AudioContext {
  if (!ctx) ctx = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
  return ctx;
}

function beep(at: number, freq: number, duration: number) {
  const audio = getCtx();
  const osc = audio.createOscillator();
  const gain = audio.createGain();
  osc.type = 'square';
  osc.frequency.value = freq;
  gain.gain.setValueAtTime(0.0001, at);
  gain.gain.exponentialRampToValueAtTime(0.5, at + 0.01);
  gain.gain.setValueAtTime(0.5, at + duration - 0.03);
  gain.gain.exponentialRampToValueAtTime(0.0001, at + duration);
  osc.connect(gain).connect(audio.destination);
  osc.start(at);
  osc.stop(at + duration + 0.05);
}

function sirenCycle() {
  const audio = getCtx();
  const t = audio.currentTime;
  beep(t, 880, 0.18);
  beep(t + 0.2, 660, 0.18);
  beep(t + 0.4, 880, 0.18);
  beep(t + 0.6, 660, 0.18);
}

export function playAlarmLoop() {
  stopAlarm();
  sirenCycle();
  timer = window.setInterval(sirenCycle, 1100);
}

export function stopAlarm() {
  if (timer !== null) {
    clearInterval(timer);
    timer = null;
  }
}

export function primeAudio() {
  try {
    const audio = getCtx();
    if (audio.state === 'suspended') void audio.resume();
    const t = audio.currentTime;
    const osc = audio.createOscillator();
    const gain = audio.createGain();
    gain.gain.setValueAtTime(0.0001, t);
    osc.connect(gain).connect(audio.destination);
    osc.start(t);
    osc.stop(t + 0.01);
  } catch {
    // audio unavailable
  }
}

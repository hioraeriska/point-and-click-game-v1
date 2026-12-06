// sound.js — small WebAudio bleeps, no sound files, no network.
// One job: the three sounds the game makes. Audio starts only after
// the player's first gesture, so browsers never block it.

let audioCtx = null;

function ensureAudio() {
  if (!audioCtx) {
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) audioCtx = new AC();
    } catch (e) {
      audioCtx = null;
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume();
  return audioCtx;
}

function blip(freq, dur, type, gain) {
  const ac = ensureAudio();
  if (!ac) return;
  const osc = ac.createOscillator();
  const g = ac.createGain();
  osc.type = type || 'sine';
  osc.frequency.value = freq;
  g.gain.setValueAtTime(gain || 0.08, ac.currentTime);
  g.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + dur);
  osc.connect(g);
  g.connect(ac.destination);
  osc.start();
  osc.stop(ac.currentTime + dur);
}

function playSound(kind) {
  if (kind === 'good') {
    blip(660, 0.12, 'sine', 0.09);
    setTimeout(() => blip(880, 0.18, 'sine', 0.09), 90);
  } else if (kind === 'bad') {
    blip(180, 0.18, 'triangle', 0.07);
  } else if (kind === 'talk') {
    blip(440, 0.07, 'sine', 0.05);
    setTimeout(() => blip(520, 0.07, 'sine', 0.05), 70);
  } else if (kind === 'win') {
    [523, 659, 784, 1046].forEach((f, i) => setTimeout(() => blip(f, 0.3, 'sine', 0.09), i * 140));
  } else if (kind === 'step') {
    blip(300, 0.05, 'triangle', 0.03);
  }
}

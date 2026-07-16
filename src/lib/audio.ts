let audioCtx: AudioContext | null = null;
let masterGain: GainNode | null = null;
let isPlaying = false;
let oscillators: OscillatorNode[] = [];

export function toggleAudio(): boolean {
  if (!audioCtx) {
    const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
    audioCtx = new AudioContext();
  }

  if (isPlaying) {
    if (masterGain && audioCtx.state === 'running') {
      masterGain.gain.setTargetAtTime(0, audioCtx.currentTime, 1);
    }
    setTimeout(() => {
      if (audioCtx?.state === 'running') {
        audioCtx.suspend();
      }
      oscillators.forEach((o) => {
        try {
          o.stop();
          o.disconnect();
        } catch (e) {}
      });
      oscillators = [];
    }, 2000);
    isPlaying = false;
    return false;
  } else {
    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }

    oscillators.forEach((o) => {
      try {
        o.stop();
        o.disconnect();
      } catch (e) {}
    });
    oscillators = [];

    masterGain = audioCtx.createGain();
    masterGain.gain.value = 0;
    masterGain.gain.setTargetAtTime(0.1, audioCtx.currentTime, 2);

    const filter = audioCtx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 350; // soft muffled sound
    masterGain.connect(filter);

    const delay = audioCtx.createDelay(3.0);
    delay.delayTime.value = 1.5;
    const delayGain = audioCtx.createGain();
    delayGain.gain.value = 0.4;
    filter.connect(delay);
    delay.connect(delayGain);
    delayGain.connect(delay);

    filter.connect(audioCtx.destination);
    delay.connect(audioCtx.destination);

    // F major chord: F2, C3, F3, A3
    const freqs = [87.31, 130.81, 174.61, 220.00];

    freqs.forEach((freq, i) => {
      const osc = audioCtx!.createOscillator();
      const oscGain = audioCtx!.createGain();
      oscGain.gain.value = 0.15;

      osc.type = i % 2 === 0 ? 'sine' : 'triangle';
      osc.frequency.value = freq;

      const lfo = audioCtx!.createOscillator();
      lfo.type = 'sine';
      lfo.frequency.value = 0.05 + i * 0.01;

      const lfoGain = audioCtx!.createGain();
      lfoGain.gain.value = 0.1;

      lfo.connect(lfoGain);
      lfoGain.connect(oscGain.gain);

      osc.connect(oscGain);
      oscGain.connect(masterGain!);

      osc.start();
      lfo.start();
      oscillators.push(osc, lfo);
    });

    isPlaying = true;
    return true;
  }
}

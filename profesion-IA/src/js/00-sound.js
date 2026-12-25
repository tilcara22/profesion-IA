/* ============================================================
   profesion-IA · sonido sintetizado (Web Audio, sin archivos)
   ============================================================ */
'use strict';

const SOUND_STORAGE_KEY = 'profesionIA.sound';

const SoundEngine = (() => {
  const AudioCtor = window.AudioContext || window.webkitAudioContext;
  const BELL_NOTES = [587.33, 659.25, 739.99, 880.0, 739.99, 987.77, 880.0, 659.25];

  let enabled = false;
  let initialized = false;
  let ctx = null;
  let master = null;
  let sfxBus = null;
  let ambient = null;

  function readPreference() {
    try {
      return window.localStorage.getItem(SOUND_STORAGE_KEY) === 'on';
    } catch (err) {
      return false;
    }
  }

  function savePreference(value) {
    try {
      window.localStorage.setItem(SOUND_STORAGE_KEY, value ? 'on' : 'off');
    } catch (err) {
      // Sin almacenamiento disponible: la preferencia dura solo esta visita.
    }
  }

  function ensureContext() {
    if (!AudioCtor) return null;
    if (!ctx) {
      try {
        ctx = new AudioCtor();
        master = ctx.createGain();
        master.gain.value = 0.85;
        master.connect(ctx.destination);
        sfxBus = ctx.createGain();
        sfxBus.gain.value = 1;
        sfxBus.connect(master);
      } catch (err) {
        ctx = null;
        master = null;
        sfxBus = null;
        return null;
      }
    }
    if (ctx.state === 'suspended') {
      const resuming = ctx.resume();
      if (resuming && typeof resuming.catch === 'function') resuming.catch(() => {});
    }
    return ctx;
  }

  /* ---------- ambiente: pad suave en Re mayor add9 + campanadas con eco ---------- */
  function buildAmbient() {
    const out = ctx.createGain();
    out.gain.value = 0.0001;
    out.connect(master);

    const padBus = ctx.createGain();
    padBus.gain.value = 0.2;
    const lowpass = ctx.createBiquadFilter();
    lowpass.type = 'lowpass';
    lowpass.frequency.value = 820;
    lowpass.Q.value = 0.5;
    padBus.connect(lowpass);
    lowpass.connect(out);

    const oscillators = [];
    [146.83, 220.0, 329.63, 369.99].forEach((freq, i) => {
      const voice = ctx.createGain();
      voice.gain.value = 0.5;
      voice.connect(padBus);
      [-5, 5].forEach((cents) => {
        const osc = ctx.createOscillator();
        osc.type = i < 2 ? 'triangle' : 'sine';
        osc.frequency.value = freq;
        osc.detune.value = cents;
        osc.connect(voice);
        osc.start();
        oscillators.push(osc);
      });
      const lfo = ctx.createOscillator();
      lfo.frequency.value = 0.04 + i * 0.012;
      const depth = ctx.createGain();
      depth.gain.value = 0.26;
      lfo.connect(depth);
      depth.connect(voice.gain);
      lfo.start();
      oscillators.push(lfo);
    });

    const sweep = ctx.createOscillator();
    sweep.frequency.value = 0.033;
    const sweepDepth = ctx.createGain();
    sweepDepth.gain.value = 280;
    sweep.connect(sweepDepth);
    sweepDepth.connect(lowpass.frequency);
    sweep.start();
    oscillators.push(sweep);

    const bellMix = ctx.createGain();
    bellMix.gain.value = 0.46;
    bellMix.connect(out);
    const delay = ctx.createDelay(1.2);
    delay.delayTime.value = 0.44;
    const feedback = ctx.createGain();
    feedback.gain.value = 0.34;
    const wet = ctx.createGain();
    wet.gain.value = 0.55;
    bellMix.connect(delay);
    delay.connect(feedback);
    feedback.connect(delay);
    delay.connect(wet);
    wet.connect(out);

    return { out, oscillators, bellMix, timers: [], noteIndex: 0 };
  }

  function ringBell(freq, when, level, dur) {
    if (!ctx || !ambient) return;
    const carrier = ctx.createOscillator();
    const shimmer = ctx.createOscillator();
    const shimmerGain = ctx.createGain();
    const env = ctx.createGain();
    carrier.type = 'sine';
    carrier.frequency.value = freq;
    shimmer.type = 'sine';
    shimmer.frequency.value = freq * 2.004;
    shimmerGain.gain.value = 0.15;
    carrier.connect(env);
    shimmer.connect(shimmerGain);
    shimmerGain.connect(env);
    env.gain.setValueAtTime(0.0001, when);
    env.gain.exponentialRampToValueAtTime(level, when + 0.04);
    env.gain.exponentialRampToValueAtTime(0.0001, when + dur);
    env.connect(ambient.bellMix);
    carrier.start(when);
    shimmer.start(when);
    carrier.stop(when + dur + 0.06);
    shimmer.stop(when + dur + 0.06);
  }

  function scheduleNextBell(waitMs) {
    if (!ambient) return;
    const a = ambient;
    const id = window.setTimeout(() => {
      a.timers = a.timers.filter((t) => t !== id);
      if (ambient !== a || !ctx) return;
      if (!enabled) return;
      const audible = ctx.state === 'running' && !document.hidden;
      if (audible) {
        const freq = BELL_NOTES[a.noteIndex % BELL_NOTES.length];
        a.noteIndex += 1;
        const when = ctx.currentTime + 0.06;
        ringBell(freq, when, 0.5, 3.4);
        if (a.noteIndex % 4 === 0) ringBell(freq / 2, when + 0.45, 0.22, 4.2);
      }
      const nextWait = audible ? 2600 + Math.random() * 1900 : (document.hidden ? 1800 : 900);
      scheduleNextBell(nextWait);
    }, waitMs);
    a.timers.push(id);
  }

  function startAmbient() {
    const c = ensureContext();
    if (!c || ambient) return;
    try {
      ambient = buildAmbient();
      const now = c.currentTime;
      ambient.out.gain.setValueAtTime(0.0001, now);
      ambient.out.gain.exponentialRampToValueAtTime(1, now + 1.6);
      scheduleNextBell(700);
    } catch (err) {
      ambient = null;
    }
  }

  function stopAmbient() {
    const a = ambient;
    ambient = null;
    if (!a || !ctx) return;
    a.timers.forEach((id) => window.clearTimeout(id));
    a.timers = [];
    const now = ctx.currentTime;
    try {
      if (typeof a.out.gain.cancelAndHoldAtTime === 'function') a.out.gain.cancelAndHoldAtTime(now);
      else a.out.gain.cancelScheduledValues(now);
      a.out.gain.setTargetAtTime(0.0001, now, 0.07);
    } catch (err) {
      // El nodo ya no está disponible: se corta al detener los osciladores.
    }
    window.setTimeout(() => {
      a.oscillators.forEach((osc) => {
        try { osc.stop(); } catch (err) { /* ya detenido */ }
      });
      window.setTimeout(() => {
        try { a.out.disconnect(); } catch (err) { /* ya desconectado */ }
      }, 380);
    }, 420);
  }

  /* ---------- efectos cortos de interfaz ---------- */
  function tone(freq, when, dur, gain, type, slideTo) {
    if (!ctx) return;
    const osc = ctx.createOscillator();
    const env = ctx.createGain();
    osc.type = type || 'sine';
    osc.frequency.setValueAtTime(freq, when);
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, when + dur * 0.9);
    env.gain.setValueAtTime(0.0001, when);
    env.gain.exponentialRampToValueAtTime(gain, when + 0.014);
    env.gain.exponentialRampToValueAtTime(0.0001, when + dur);
    osc.connect(env);
    env.connect(sfxBus);
    osc.start(when);
    osc.stop(when + dur + 0.04);
  }

  function emit(name) {
    const c = ensureContext();
    if (!c) return;
    const t = c.currentTime + 0.012;
    switch (name) {
      case 'start':
        tone(392, t, 0.16, 0.08, 'triangle');
        tone(587.33, t + 0.085, 0.26, 0.095, 'triangle');
        break;
      case 'next':
        tone(523.25, t, 0.12, 0.065, 'triangle');
        tone(783.99, t + 0.07, 0.18, 0.07, 'triangle');
        break;
      case 'back':
        tone(587.33, t, 0.12, 0.06, 'triangle');
        tone(440, t + 0.065, 0.17, 0.055, 'triangle');
        break;
      case 'select':
        tone(880, t, 0.075, 0.045, 'triangle', 1046.5);
        break;
      case 'copy':
        tone(659.25, t, 0.12, 0.065, 'triangle');
        tone(987.77, t + 0.075, 0.2, 0.07, 'triangle');
        break;
      case 'toggle-on':
        tone(440, t, 0.1, 0.055, 'triangle');
        tone(659.25, t + 0.075, 0.2, 0.065, 'triangle');
        break;
      case 'toggle-off':
        tone(440, t, 0.1, 0.05, 'triangle');
        tone(329.63, t + 0.07, 0.16, 0.045, 'triangle');
        break;
      case 'result': {
        [587.33, 739.99, 880.0, 1174.66].forEach((f, i) => {
          tone(f, t + i * 0.095, 0.55, 0.08, 'triangle');
          tone(f * 2, t + i * 0.095, 0.3, 0.022, 'sine');
        });
        tone(293.66, t, 1.1, 0.07, 'sine');
        break;
      }
      default:
        tone(659.25, t, 0.08, 0.045, 'triangle');
    }
  }

  function sfx(name) {
    if (!enabled || !AudioCtor) return;
    const c = ensureContext();
    if (!c) return;
    if (!ambient) startAmbient();
    emit(name);
  }

  function syncButtons() {
    document.querySelectorAll('[data-sound-toggle]').forEach((btn) => {
      btn.classList.toggle('is-on', enabled);
      btn.setAttribute('aria-pressed', enabled ? 'true' : 'false');
      btn.setAttribute('aria-label', enabled ? 'Silenciar sonido ambiental' : 'Activar sonido ambiental');
      btn.title = enabled ? 'Silenciar sonido' : 'Activar sonido';
      const label = btn.querySelector('[data-sound-label]');
      if (label) label.textContent = enabled ? 'Sonido activo' : 'Activar sonido';
      btn.hidden = !AudioCtor;
    });
  }

  function setEnabled(next) {
    next = Boolean(next);
    if (next && !AudioCtor) {
      showToast('Tu navegador no permite reproducir sonido aquí.');
      return;
    }
    if (next === enabled) return;
    enabled = next;
    if (enabled) {
      const c = ensureContext();
      if (!c) {
        enabled = false;
        savePreference(false);
        syncButtons();
        showToast('Tu navegador no permite reproducir sonido aquí.');
        return;
      }
      savePreference(true);
      syncButtons();
      startAmbient();
      emit('toggle-on');
      showToast('Sonido activado: ambiente suave y avisos al avanzar.');
      return;
    }
    savePreference(false);
    syncButtons();
    emit('toggle-off');
    stopAmbient();
    if (ctx) {
      window.setTimeout(() => {
        if (!enabled && ctx && ctx.state === 'running') {
          const suspending = ctx.suspend();
          if (suspending && typeof suspending.catch === 'function') suspending.catch(() => {});
        }
      }, 700);
    }
    showToast('Sonido silenciado.');
  }

  function wake() {
    if (!enabled) return;
    if (!ensureContext()) return;
    if (!ambient) startAmbient();
  }

  function init() {
    if (initialized) return;
    initialized = true;
    enabled = AudioCtor ? readPreference() : false;
    syncButtons();
    if (!AudioCtor) return;
    document.querySelectorAll('[data-sound-toggle]').forEach((btn) => {
      btn.addEventListener('click', () => setEnabled(!enabled));
    });
    // Si la persona ya había activado el sonido, arrancamos con su primer gesto.
    window.addEventListener('pointerdown', wake, { passive: true });
    window.addEventListener('keydown', wake);
    document.addEventListener('visibilitychange', () => {
      if (!ctx) return;
      if (document.hidden) {
        if (ctx.state === 'running') {
          const suspending = ctx.suspend();
          if (suspending && typeof suspending.catch === 'function') suspending.catch(() => {});
        }
      } else if (enabled) {
        wake();
      }
    });
  }

  function getState() {
    return {
      supported: Boolean(AudioCtor),
      enabled,
      context: ctx ? ctx.state : 'none',
      ambient: Boolean(ambient)
    };
  }

  return { init, sfx, setEnabled, getState };
})();

function sfx(name) {
  SoundEngine.sfx(name);
}

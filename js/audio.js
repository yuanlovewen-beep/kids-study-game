/* ==========================================================================
   零版權 Web Audio 可愛合成音效、輕柔八音盒 BGM 與 Web Speech 語音唸題
   ========================================================================== */
(function (global) {
  let ctx = null;
  let sfxEnabled = true;
  let bgmEnabled = false;
  let bgmTimer = null;
  let bgmStep = 0;

  function ensureCtx() {
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) ctx = new AudioCtx();
    }
    if (ctx && ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function playTone(freq, duration, type = 'sine', volume = 0.14, delay = 0) {
    if (!sfxEnabled) return;
    const c = ensureCtx();
    if (!c) return;
    const now = c.currentTime + delay;
    const osc = c.createOscillator();
    const gain = c.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + duration);
    osc.connect(gain);
    gain.connect(c.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  const AudioEngine = {
    isSfxEnabled: () => sfxEnabled,
    isBgmEnabled: () => bgmEnabled,

    setSfx(val) {
      sfxEnabled = !!val;
    },

    toggleSfx() {
      sfxEnabled = !sfxEnabled;
      if (sfxEnabled) this.click();
      return sfxEnabled;
    },

    toggleBgm() {
      bgmEnabled = !bgmEnabled;
      if (bgmEnabled) {
        this.startBgm();
      } else {
        this.stopBgm();
      }
      return bgmEnabled;
    },

    startBgm() {
      this.stopBgm();
      if (!bgmEnabled) return;
      ensureCtx();
      // 溫柔粉彩八音盒旋律（C 大調五聲音階）
      const melody = [
        523.25, 659.25, 783.99, 659.25,
        880.00, 783.99, 659.25, 587.33,
        523.25, 587.33, 659.25, 783.99,
        659.25, 587.33, 523.25, 0
      ];
      bgmStep = 0;
      bgmTimer = setInterval(() => {
        if (!bgmEnabled) return;
        const c = ensureCtx();
        if (!c) return;
        const freq = melody[bgmStep % melody.length];
        bgmStep++;
        if (freq > 0) {
          const now = c.currentTime;
          const osc = c.createOscillator();
          const gain = c.createGain();
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(freq, now);
          gain.gain.setValueAtTime(0.001, now);
          gain.gain.exponentialRampToValueAtTime(0.04, now + 0.02);
          gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.5);
          osc.connect(gain);
          gain.connect(c.destination);
          osc.start(now);
          osc.stop(now + 0.55);
        }
      }, 480);
    },

    stopBgm() {
      if (bgmTimer) {
        clearInterval(bgmTimer);
        bgmTimer = null;
      }
    },

    click() {
      playTone(680, 0.07, 'sine', 0.1);
    },

    pet() {
      playTone(587.33, 0.1, 'sine', 0.12, 0);
      playTone(880, 0.14, 'triangle', 0.12, 0.07);
    },

    coin() {
      playTone(987.77, 0.09, 'sine', 0.13, 0);
      playTone(1318.5, 0.22, 'sine', 0.14, 0.08);
    },

    correct(combo = 1) {
      const boost = Math.min(combo - 1, 5) * 40;
      playTone(523.25 + boost, 0.11, 'triangle', 0.15, 0);
      playTone(659.25 + boost, 0.11, 'triangle', 0.15, 0.09);
      playTone(783.99 + boost, 0.24, 'sine', 0.16, 0.18);
    },

    wrong() {
      playTone(320, 0.14, 'sine', 0.11, 0);
      playTone(260, 0.22, 'sine', 0.11, 0.12);
    },

    levelUp() {
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((n, i) => playTone(n, 0.22, 'triangle', 0.16, i * 0.1));
    },

    gacha() {
      const notes = [440, 523, 587, 659, 784, 880, 1046.5];
      notes.forEach((n, i) => playTone(n, 0.12, 'sine', 0.13, i * 0.07));
    },

    speak(text, lang = 'zh-TW', customRate = null) {
      if (!('speechSynthesis' in window)) return false;
      try {
        window.speechSynthesis.cancel();
        const utter = new SpeechSynthesisUtterance(text);
        utter.lang = lang;
        utter.rate = customRate !== null ? customRate : (lang.startsWith('en') ? 0.86 : 0.92);
        utter.pitch = 1.06;
        window.speechSynthesis.speak(utter);
        return true;
      } catch (e) {
        return false;
      }
    }
  };

  global.AudioEngine = AudioEngine;
})(window);

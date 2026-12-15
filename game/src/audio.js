/* Twin Lanterns — tiny synthesized sounds. Every note is generated with
   WebAudio oscillators; the game ships no audio files. */
(function () {
  'use strict';
  var SD = window.SD;
  var ctx = null;
  var enabled = true;

  function ensure() {
    if (!enabled) return null;
    if (!ctx) {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
    }
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  }

  function tone(freq, start, dur, type, vol, slideTo) {
    var ac = ensure();
    if (!ac) return;
    var t0 = ac.currentTime + start;
    var osc = ac.createOscillator();
    var gain = ac.createGain();
    osc.type = type || 'sine';
    osc.frequency.setValueAtTime(freq, t0);
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
    gain.gain.setValueAtTime(0.0001, t0);
    gain.gain.exponentialRampToValueAtTime(vol || 0.16, t0 + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(gain).connect(ac.destination);
    osc.start(t0);
    osc.stop(t0 + dur + 0.05);
  }

  SD.sound = {
    setEnabled: function (on) { enabled = !!on; },
    isEnabled: function () { return enabled; },
    unlock: function () { ensure(); },
    click: function () { tone(660, 0, 0.07, 'triangle', 0.08); },
    /* a bright two-note chime; higher streaks ring higher */
    found: function (streak) {
      var base = 659.25 * Math.pow(1.0595, Math.min(streak, 8));
      tone(base, 0, 0.22, 'sine', 0.18);
      tone(base * 1.5, 0.07, 0.3, 'sine', 0.16);
      tone(base * 2, 0.14, 0.34, 'triangle', 0.1);
    },
    wrong: function () {
      tone(196, 0, 0.22, 'sawtooth', 0.07, 147);
      tone(147, 0.05, 0.24, 'triangle', 0.1, 110);
    },
    hint: function () {
      tone(1174.66, 0, 0.16, 'sine', 0.12);
      tone(1567.98, 0.09, 0.22, 'sine', 0.12);
      tone(2093, 0.18, 0.3, 'sine', 0.09);
    },
    tick: function () { tone(1046.5, 0, 0.06, 'square', 0.045); },
    complete: function () {
      var notes = [523.25, 659.25, 783.99, 1046.5, 1318.5];
      notes.forEach(function (n, i) { tone(n, i * 0.11, 0.42, 'triangle', 0.16); });
      tone(1567.98, 0.58, 0.7, 'sine', 0.14);
    },
    fail: function () {
      tone(392, 0, 0.3, 'triangle', 0.14);
      tone(329.63, 0.2, 0.3, 'triangle', 0.14);
      tone(261.63, 0.4, 0.55, 'triangle', 0.15);
    }
  };
})();

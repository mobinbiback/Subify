// Subify dub sync helpers (r27), shared by the page players and the offscreen player.
// rate():  a dubbed line that overruns its window speeds up to at most 1.32x, never below the user's own speed.
// wire():  routes a source through a gain with a 10 ms fade-in and a 25 ms fade-out, so a line never starts or ends with a pop.
// ramp():  moves the original video's volume smoothly (ducking under a line, restoring between lines).
(function (g) {
  const GUARD = 0.12;   // seconds of silence kept before the next line
  const MAX_FIT = 1.32; // fastest speed-up used only to fit a line into its cue window
  const DUCK = 0.18;    // original video level while a dubbed line plays
  function rate(duration, windowSec, base) {
    const b = Math.max(0.75, Math.min(1.75, Number(base) || 1));
    const win = Math.max(0.05, Number(windowSec) || 0);
    return duration / b > win ? Math.max(b, Math.min(MAX_FIT, duration / win)) : b;
  }
  function wire(ctx, source, dest, when, seconds) {
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.001, when);
    gain.gain.exponentialRampToValueAtTime(1, when + 0.01);
    gain.gain.setValueAtTime(1, Math.max(when + 0.01, when + seconds - 0.025));
    gain.gain.exponentialRampToValueAtTime(0.0001, when + Math.max(seconds, 0.02));
    source.connect(gain);
    gain.connect(dest);
  }
  function ramp(video, to, ms) {
    if (!video) return;
    clearInterval(video.__sfyRamp);
    const from = Number(video.volume);
    const t0 = performance.now();
    if (!Number.isFinite(from) || !(ms > 0) || Math.abs(from - to) < 0.005) { video.__sfyRampBusy = false; try { video.volume = to; } catch (_) {} return; }
    video.__sfyRampBusy = true;
    video.__sfyRamp = setInterval(() => {
      const k = Math.min(1, (performance.now() - t0) / ms);
      try { video.volume = from + (to - from) * k; } catch (_) {}
      if (k >= 1) { clearInterval(video.__sfyRamp); video.__sfyRampBusy = false; }
    }, 16);
  }
  g.SfyDubSync = { GUARD, MAX_FIT, DUCK, rate, wire, ramp };
})(typeof globalThis !== "undefined" ? globalThis : self);

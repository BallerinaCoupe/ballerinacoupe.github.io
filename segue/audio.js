// Two decks. Each plays Apple's 30 second preview of a song when it can be found,
// and otherwise a synthesised beat, so the crossfader always has something to blend.
const Decks = (() => {
  const LENGTH = 30, BPM = 100, STEP = 60 / BPM / 4;
  const SILENCE = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=';
  const plain = s => s.normalize('NFD').toLowerCase().replace(/[(\[].*?[)\]]|feat\..*$/g, '').replace(/[^a-z0-9]/g, '');
  const found = new Map();

  // Apple's search API, called the documented way for other sites (a script with a callback).
  const ask = (path, query) => new Promise((resolve, reject) => {
    const name = 'found' + Math.random().toString(36).slice(2), tag = document.createElement('script');
    const end = (fn, v) => { clearTimeout(timer); tag.remove(); window[name] = () => {}; fn(v); };
    const timer = setTimeout(() => end(reject, new Error('timeout')), 7000);
    window[name] = data => end(resolve, data.results || []);
    tag.onerror = () => end(reject, new Error('blocked'));
    tag.src = `https://itunes.apple.com/${path}?${new URLSearchParams({ ...query, entity: 'song', country: 'US', callback: name })}`;
    document.head.append(tag);
  });
  const onHost = (url, host) => { try { const u = new URL(url); return u.protocol === 'https:' && u.hostname.endsWith(host); } catch { return false; } };

  const lookup = id => {
    if (!found.has(id)) {
      const [title, artist, track] = songs[id], lead = artist.split(/,| & /)[0];
      const other = s => /instrumental|remix|live|version|karaoke/i.test(s);
      const asked = track ? ask('lookup', { id: track }) : ask('search', { term: `${title.replace(/\(feat.*?\)/, '')} ${lead}`, media: 'music', limit: 50 });
      found.set(id, asked.then(list => {
        const hit = list.find(r => onHost(r.previewUrl, '.apple.com') && (r.trackId === track ||
          (plain(r.artistName).includes(plain(lead)) && plain(r.trackName) === plain(title) && (other(title) || !other(r.trackName)))));
        return hit ? {
          audio: hit.previewUrl,
          art: onHost(hit.artworkUrl100, '.mzstatic.com') ? hit.artworkUrl100.replace('100x100', '600x600') : '',
          page: onHost(hit.trackViewUrl, '.apple.com') ? hit.trackViewUrl : '',
        } : null;
      }).catch(() => { setTimeout(() => found.delete(id), 60000); return null; }));
    }
    return found.get(id);
  };

  let ctx, step = 0, due = 0;
  const wake = () => {
    ctx ||= new (window.AudioContext || window.webkitAudioContext)();
    ctx.resume();
  };
  const hash = s => [...s].reduce((h, c) => Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0, 2166136261);
  // Every song gets its own groove, all in A minor at one tempo so any two line up.
  const groove = id => {
    let n = hash(id) || 1;
    const r = k => (n = Math.imul(n, 48271) % 2147483647, Math.abs(n) % k);
    const roots = [[0, -4, 3, -2], [0, 3, -2, -4], [0, 0, -4, -2], [-4, -2, 0, 0], [0, 5, -4, -2]][r(5)];
    const kick = [[0, 6, 10], [0, 4, 8, 12], [0, 7, 8, 14], [0, 3, 10]][r(4)], hat = [1, 2, 2, 4][r(4)];
    const lead = Array.from({ length: 16 }, () => r(3) ? null : [0, 3, 5, 7, 10, 12][r(6)]);
    return { roots, kick, hat, lead, wave: ['triangle', 'square', 'sawtooth'][r(3)], stab: [[0, 6], [4, 12], [2, 8, 11], [0]][r(4)] };
  };
  const tone = (out, type, f, t, len, vol, cut = 6000, to) => {
    const o = ctx.createOscillator(), g = ctx.createGain(), l = ctx.createBiquadFilter();
    o.type = type; o.frequency.setValueAtTime(f, t);
    if (to) o.frequency.exponentialRampToValueAtTime(to, t + len);
    l.frequency.value = cut;
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.001, t + len);
    o.connect(l).connect(g).connect(out); o.start(t); o.stop(t + len);
  };
  let noise;
  const hiss = (out, t, len, vol, low) => {
    if (!noise) { noise = ctx.createBuffer(1, ctx.sampleRate / 4, ctx.sampleRate); const d = noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
    const s = ctx.createBufferSource(), g = ctx.createGain(), f = ctx.createBiquadFilter();
    s.buffer = noise; f.type = 'highpass'; f.frequency.value = low;
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.001, t + len);
    s.connect(f).connect(g).connect(out); s.start(t); s.stop(t + len);
  };
  const note = n => 220 * 2 ** (n / 12);
  const schedule = (g, out, s, t) => {
    const i = s % 16, root = g.roots[Math.floor(s / 16) % 4];
    if (g.kick.includes(i)) { tone(out, 'sine', 130, t, .25, .8, 900, 42); tone(out, 'triangle', note(root - 24), t, .3, .35, 500); }
    if (i === 4 || i === 12) hiss(out, t, .16, .3, 1400);
    if (i % g.hat === 0) hiss(out, t, .04, .08, 7000);
    if (g.stab.includes(i)) for (const k of [0, root === 0 || root === 5 ? 3 : 4, 7]) tone(out, 'sawtooth', note(root + k), t, .4, .05, 1500);
    if (g.lead[i] !== null) tone(out, g.wave, note(g.lead[i] + 12), t, .2, .05, 2600);
  };
  // Called on every tick: fills the next moment of sound for decks that play a beat.
  const pump = decks => {
    if (!ctx || ctx.state !== 'running') return;
    if (due < ctx.currentTime) due = ctx.currentTime + .05;
    const until = ctx.currentTime + (document.hidden ? 1.3 : .25);
    for (; due < until; due += STEP, step++) for (const d of decks) if (d.kind === 'beat' && d.on) schedule(d.groove, d.out, step, due);
  };

  class Deck {
    constructor() { this.el = new Audio(); this.kind = 'loading'; this.on = false; this.level = 0; this.clock = 0; this.el.addEventListener('error', () => { if (this.kind === 'preview') this.beat(); }); }
    load(id) {
      this.stop();
      this.id = id; this.kind = 'loading'; this.info = null; this.clock = 0; this.groove = groove(id);
      return lookup(id).then(info => {
        if (this.id !== id) return;
        this.info = info;
        if (!info) return this.beat();
        this.kind = 'preview'; this.el.src = info.audio; this.el.preload = 'auto';
        if (this.on) this.start();
      });
    }
    beat() { this.kind = 'beat'; this.info = null; if (this.on) this.start(); this.changed?.(); }
    // Browsers only allow sound that starts from a tap, so both decks are opened on the first one.
    unlock() { if (this.opened) return; this.opened = true; if (!this.on && this.kind !== 'preview') { this.el.src = SILENCE; this.el.play().catch(() => {}); } }
    start() {
      this.on = true;
      if (this.kind === 'preview') this.el.play().catch(e => { if (e.name === 'NotSupportedError') this.beat(); });
      if (this.kind === 'beat' && ctx && !this.out) { this.out = ctx.createGain(); this.out.connect(ctx.destination); }
      this.gain(this.level);
    }
    pause() { this.on = false; this.el.pause(); if (this.out) { this.out.disconnect(); this.out = null; } }
    stop() { this.pause(); this.id = null; }
    gain(v) { this.level = v; this.el.volume = v; if (this.out) this.out.gain.setTargetAtTime(v * .8, ctx.currentTime, .03); }
    advance(dt) { if (this.on && this.kind === 'beat') this.clock += dt; }
    get length() { return this.kind === 'preview' && this.el.duration > 1 ? this.el.duration : LENGTH; }
    get time() { return this.kind === 'preview' ? this.el.currentTime : this.clock; }
    rewind() { this.clock = 0; if (this.kind === 'preview') this.el.currentTime = 0; }
  }
  return { Deck, pump, wake, hash };
})();

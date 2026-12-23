const $ = id => document.getElementById(id);
const esc = s => s.replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const lead = id => songs[id][1].split(/,| & /)[0];
const short = id => songs[id][0].replace(/ \((feat|with).*?\)/, '').replace(/,$/, '');
const after = id => mixes.filter(m => m[0] === id).map(m => m[1]);
const before = id => mixes.filter(m => m[1] === id).map(m => m[0]);

/* Covers: each artist has a palette (two inks and a ground), each song a shape. */
const inks = {
  'Ariana Grande': ['#ffc9bd', '#ee6f86', '#6a1f3a'], 'Kali Uchis': ['#ff6a3d', '#ffc2a6', '#8c1524'], SZA: ['#f7b75a', '#1f9c8f', '#0b4446'],
  'The Weeknd': ['#ff4a2f', '#ffad5c', '#4a0a14'], 'Doja Cat': ['#ffcf9e', '#ff4f86', '#6b0f38'], 'Beyoncé': ['#f3c44e', '#d9e2e8', '#46525e'],
  Rihanna: ['#f8dcbc', '#ea4335', '#5c1717'], 'Lady Gaga': ['#ffe257', '#2fb9cc', '#10506b'], 'Sabrina Carpenter': ['#fff0b8', '#6fb6ea', '#1c4f86'],
};
const spare = [['#ffd447', '#ff7a45', '#7d2413'], ['#9fe0ef', '#2f86c9', '#0f3560'], ['#f6e3c5', '#d98a4b', '#5a2d18'], ['#ffb3a0', '#d9425b', '#4c1230'], ['#c8e6df', '#3f9e95', '#12454a'], ['#ffe08a', '#e0588a', '#5c1746']];
const palette = id => inks[lead(id)] || spare[Decks.hash(lead(id)) % spare.length];
const shapes = [
  (a, b) => [92, 70, 48, 26].map((r, i) => `<circle cx="100" cy="112" r="${r}" fill="${i % 2 ? a : b}"/>`).join(''),
  (a, b) => [0, 1, 2, 3].map(i => `<path d="M-10 ${70 + i * 36}q55-46 110 0t110 0v160H-10z" fill="${i % 2 ? a : b}" opacity="${.65 + i * .11}"/>`).join('') + `<circle cx="146" cy="42" r="22" fill="${a}"/>`,
  (a, b) => [0, 45, 90, 135, 180, 225, 270, 315].map((d, i) => `<ellipse cx="100" cy="54" rx="24" ry="50" fill="${i % 2 ? a : b}" transform="rotate(${d} 100 100)"/>`).join('') + `<circle cx="100" cy="100" r="20" fill="${a}"/>`,
  (a, b) => [170, 134, 98, 62].map((r, i) => `<circle cx="0" cy="200" r="${r}" fill="${i % 2 ? a : b}"/>`).join('') + `<circle cx="158" cy="44" r="18" fill="${b}"/>`,
  (a, b) => `<circle cx="100" cy="100" r="74" fill="${b}"/><path d="M100 26a74 74 0 0 1 0 148z" fill="${a}"/><circle cx="100" cy="100" r="30" fill="${b}"/><path d="M100 70a30 30 0 0 0 0 60z" fill="${a}"/>`,
  (a, b) => `<path d="M0 100Q100 10 200 100 100 190 0 100z" fill="${b}"/><circle cx="100" cy="100" r="40" fill="${a}"/><path d="M0 34Q100-40 200 34M0 166q100 74 200 0" fill="none" stroke="${a}" stroke-width="14"/>`,
  (a, b) => [0, 1, 2, 3, 4].map(i => `<rect x="${i * 40}" y="${[90, 40, 116, 20, 70][i]}" width="40" height="200" rx="20" fill="${i % 2 ? a : b}"/>`).join(''),
  (a, b) => `<circle cx="100" cy="86" r="62" fill="${a}"/><circle cx="126" cy="72" r="54" fill="${b}"/><path d="M0 150q50-26 100 0t100 0v50H0z" fill="${a}"/>`,
];
const cover = id => {
  const [a, b, g] = palette(id), n = Decks.hash(songs[id][0]);
  return `<svg viewBox="0 0 200 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="200" height="200" fill="${g}"/>${shapes[n % 8](...(n >> 5 & 1 ? [a, b] : [b, a]))}</svg>`;
};
const pairArt = (a, b) => `<span class="pair">${cover(a)}${cover(b)}</span>`;

/* Follow the pairs to build a longer set, never playing a song twice. */
const longest = (id, seen = new Set()) => {
  if (seen.size > 14) return [id];
  seen.add(id);
  let best = [];
  for (const n of after(id)) if (!seen.has(n)) { const p = longest(n, seen); if (p.length > best.length) best = p; }
  seen.delete(id);
  return [id, ...best];
};
const sets = (() => {
  const used = new Set(), out = [];
  for (const p of Object.keys(songs).filter(id => !before(id).length).map(id => longest(id)).sort((x, y) => y.length - x.length))
    if (p.length > 2 && p.filter(id => used.has(id)).length < p.length - 1) { out.push(p); p.forEach(id => used.add(id)); }
  return out;
})();

/* Playback */
const BLEND = 8;
const decks = [new Decks.Deck(), new Decks.Deck()];
const st = { queue: [], at: 0, cur: 0, x: 0, manual: false, playing: false, last: performance.now() };
let liked = new Set();
try { liked = new Set(JSON.parse(localStorage.segueLiked || '[]')); } catch {}
const A = () => decks[st.cur], B = () => decks[1 - st.cur];
const now = () => [st.queue[st.at], st.queue[st.at + 1]];
const same = (m, a, b) => m[0] === a && m[1] === b;

decks.forEach(d => { d.changed = () => { if (st.queue.length) paint(); }; });
const load = (deck, id) => deck.load(id).then(() => { if (deck.id === id) paint(); });
const setQueue = (queue, play = true) => {
  Object.assign(st, { queue, at: 0, x: 0, manual: false });
  if (play) { wake(); st.playing = true; }
  load(A(), queue[0]); load(B(), queue[1]);
  if (st.playing) A().start();
  paint(); level();
};
const playMix = (a, b, play = true) => setQueue([a, ...longest(b, new Set([a]))], play);
const wake = () => { Decks.wake(); decks.forEach(d => d.unlock()); };
const toggle = () => {
  if (!st.playing) { wake(); st.playing = true; A().start(); if (st.x > 0) B().start(); }
  else { st.playing = false; decks.forEach(d => d.pause()); }
  paint();
};
const other = () => { const [a, b] = now(), rest = mixes.filter(m => !same(m, a, b)); return rest[Math.floor(Math.random() * rest.length)]; };
const next = () => st.queue.length > st.at + 2 ? promote() : playMix(...other(), st.playing);
// The second song has taken over: it becomes the first, and the one after it is loaded.
const promote = () => {
  A().stop(); st.cur = 1 - st.cur; st.at++; st.x = 0; st.manual = false;
  if (st.playing && !A().on) A().start();
  const b = st.queue[st.at + 1];
  if (b) load(B(), b);
  paint(); level();
};
const level = () => {
  const x = st.x, on = !!now()[1];
  A().gain(Math.cos(x * Math.PI / 2)); B().gain(on ? Math.sin(x * Math.PI / 2) : 0);
  document.body.style.setProperty('--x', x);
  if (document.activeElement !== $('fade') || !st.manual) $('fade').value = x * 100;
  $('fade').setAttribute('aria-valuetext', on ? `${Math.round(100 - x * 100)}% ${short(now()[0])}, ${Math.round(x * 100)}% ${short(now()[1])}` : short(now()[0]));
  if (x > .5 !== st.half) { st.half = x > .5; nowPlaying(); }
};
setInterval(() => {
  const t = performance.now(), dt = Math.min((t - st.last) / 1000, 2);
  st.last = t;
  if (!st.playing) return;
  const a = A(), left = () => a.length - a.time;
  decks.forEach(d => d.advance(dt));
  Decks.pump(decks);
  if (now()[1] && !st.manual && left() < BLEND) {
    if (!B().on) B().start();
    st.x = Math.min(1, Math.max(st.x, 1 - left() / BLEND));
    level();
    if (st.x > .99 || (a.kind === 'preview' && a.el.ended)) promote();
  } else if (left() < .15 || (a.kind === 'preview' && a.el.ended)) {
    if (!now()[1]) playMix(...other()); else { a.rewind(); a.start(); }
  }
  if (st.manual && (B().length - B().time < .15 || (B().kind === 'preview' && B().el.ended))) { B().rewind(); B().start(); }
  const d = st.half ? B() : A();
  $('bar').style.width = Math.min(100, d.time / d.length * 100) + '%';
}, 60);

$('fade').addEventListener('input', e => {
  if (!now()[1]) return level();
  st.manual = true; st.x = e.target.value / 100;
  if (st.playing && st.x > 0 && !B().on) B().start();
  level();
});
$('fade').addEventListener('change', () => { if (st.x > .97 && now()[1]) promote(); else if (st.x < .02) { st.manual = false; B().pause(); } });

/* Drawing */
const face = (el, id, deck) => {
  const art = deck.id === id && deck.info?.art;
  el.innerHTML = id ? cover(id) + (art ? `<img src="${esc(art)}" alt="">` : '') : '';
};
const backdrop = (el, id) => { const [a, b, g] = palette(id); el.style.cssText = `--a:${a};--b:${b};--g:${g}`; };
const label = id => id ? `<strong>${esc(short(id))}</strong><span>${esc(songs[id][1])}</span>` : '';
const appleLink = id => `https://music.apple.com/us/search?term=${encodeURIComponent(short(id) + ' ' + lead(id))}`;
const nowPlaying = () => {
  const [a, b] = now(), id = st.half && b ? b : a, d = st.half && b ? B() : A();
  face($('mini'), id, d);
  $('nowTitle').textContent = short(id);
  $('nowSub').textContent = songs[id][1];
  const page = d.info?.page || appleLink(id);
  $('source').innerHTML = (d.kind === 'preview' ? 'Preview provided courtesy of iTunes. ' : d.kind === 'beat' ? 'Demo beat, not the song. ' : 'Finding the preview. ') + `<a href="${esc(page)}" target="_blank" rel="noopener">Listen on Apple Music</a>`;
  if ('mediaSession' in navigator && window.MediaMetadata) navigator.mediaSession.metadata = new MediaMetadata({ title: short(id), artist: songs[id][1], album: 'Segue', artwork: d.info?.art ? [{ src: d.info.art }] : [] });
};
const paint = () => {
  const [a, b] = now();
  $('title').textContent = b ? `${short(a)} into ${short(b)}` : short(a);
  $('stage').classList.toggle('solo', !b);
  face($('covA'), a, A()); face($('covB'), b, B());
  $('nameA').innerHTML = label(a); $('nameB').innerHTML = label(b);
  backdrop($('bgA'), a); backdrop($('bgB'), b || a);
  const p = $('play');
  p.setAttribute('aria-label', st.playing ? 'Pause' : 'Play');
  p.innerHTML = `<svg viewBox="0 0 24 24"><path class="f" d="${st.playing ? 'M6 5h4v14H6zM14 5h4v14h-4z' : 'M7 4.500v15l12-7.500z'}"/></svg>`;
  $('like').setAttribute('aria-pressed', liked.has(a + '>' + b));
  $('like').disabled = !b;
  document.body.classList.toggle('on', st.playing);
  document.querySelectorAll('[data-mix]').forEach(el => el.toggleAttribute('data-now', el.dataset.mix === a + '>' + b));
  nowPlaying();
};

/* Lists */
const hits = (q, ...ids) => ids.some(id => fold(songs[id].join(' ')).includes(fold(q)));
const fold = s => s.normalize('NFD').replace(/[\u0300-\u036f’']/g, '').toLowerCase();
let artist = '';
const mixCard = ([a, b]) => `<button type="button" data-mix="${a}>${b}">${pairArt(a, b)}<strong>${esc(short(a))}</strong><strong>${esc(short(b))}</strong><small>${esc(lead(a) === lead(b) ? lead(a) : lead(a) + ', ' + lead(b))}</small></button>`;
const drawMixes = () => {
  const q = $('findMix').value.trim();
  const list = mixes.filter(([a, b]) => hits(q, a, b) && (!artist || (artist === 'Saved' ? liked.has(a + '>' + b) : songs[a][1].includes(artist) || songs[b][1].includes(artist))));
  $('mixGrid').innerHTML = list.map(mixCard).join('') || `<p class="note">${artist === 'Saved' && !q ? 'Tap the heart in the player to save a mix here.' : 'No mixes match that. Try another song or artist.'}</p>`;
  if (st.queue.length) paint();
};
const drawSongs = () => {
  const q = $('findSong').value.trim();
  $('songList').innerHTML = Object.keys(songs).filter(id => hits(q, id)).sort((x, y) => short(x).localeCompare(short(y), 'en', { ignorePunctuation: true })).map(id =>
    `<li>${cover(id)}<p>${label(id)}</p><div>${after(id).map(b => `<button type="button" data-mix="${id}>${b}">into ${esc(short(b))}</button>`).join('') + before(id).map(a => `<button type="button" class="from" data-mix="${a}>${id}">after ${esc(short(a))}</button>`).join('')}</div></li>`).join('') || '<li class="note">No songs match that.</li>';
};
const count = {};
mixes.forEach(m => new Set(m.map(lead)).forEach(n => count[n] = (count[n] || 0) + 1));
const byCount = Object.keys(count).sort((a, b) => count[b] - count[a]);
$('artists').innerHTML = ['', 'Saved', ...byCount.slice(0, 7)].map(n => `<button type="button" class="glass" data-artist="${esc(n)}" aria-pressed="${!n}">${esc(n || 'All')}</button>`).join('');
$('setList').innerHTML = sets.map((p, i) => `<button type="button" class="set glass" data-set="${i}"><span class="row">${p.map(cover).join('')}</span><strong>${esc(short(p[0]))} to ${esc(short(p.at(-1)))}</strong><small>${p.length} songs: ${esc(p.map(short).join(', '))}</small></button>`).join('');
drawMixes(); drawSongs();

const go = v => { document.body.dataset.view = v; document.querySelectorAll('[data-go]').forEach(b => b.toggleAttribute('aria-current', b.dataset.go === v)); };
document.addEventListener('click', e => {
  const b = e.target.closest('button');
  if (!b) return;
  if (b.dataset.mix) playMix(...b.dataset.mix.split('>'));
  if (b.dataset.set) setQueue(sets[b.dataset.set]);
  if (b.dataset.go) { go(b.dataset.go); scrollTo(0, 0); }
  if ('artist' in b.dataset) { artist = b.dataset.artist; $('artists').querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b)); drawMixes(); }
});
$('findMix').addEventListener('input', drawMixes);
$('findSong').addEventListener('input', drawSongs);
$('play').addEventListener('click', toggle);
$('next').addEventListener('click', next);
$('like').addEventListener('click', () => {
  const k = now().join('>');
  liked.has(k) ? liked.delete(k) : liked.add(k);
  try { localStorage.segueLiked = JSON.stringify([...liked]); } catch {}
  drawMixes();
});
document.addEventListener('keydown', e => { if (e.code === 'Space' && !e.target.closest('button,input,a')) { e.preventDefault(); toggle(); } });
if ('mediaSession' in navigator) for (const [k, f] of [['play', toggle], ['pause', toggle], ['nexttrack', next]]) try { navigator.mediaSession.setActionHandler(k, f); } catch {}

/* Liquid Glass: Chromium can bend the backdrop through an SVG displacement map.
   Other browsers keep the frosted glass from the stylesheet. */
if (navigator.userAgentData?.brands.some(b => b.brand === 'Chromium')) {
  const bend = (el, i) => {
    const w = Math.round(el.offsetWidth), h = Math.round(el.offsetHeight);
    if (!w || !h) return;
    const c = document.createElement('canvas'), x = c.getContext('2d'), r = Math.min(parseFloat(getComputedStyle(el).borderTopLeftRadius) || 0, w / 2, h / 2), rim = Math.min(26, h / 2);
    c.width = w; c.height = h;
    const px = x.createImageData(w, h);
    for (let j = 0; j < h; j++) for (let k = 0; k < w; k++) {
      // Distance to the rounded edge, and the direction to it.
      const dx = k + .5 - w / 2, dy = j + .5 - h / 2, qx = Math.abs(dx) - w / 2 + r, qy = Math.abs(dy) - h / 2 + r;
      const ox = Math.max(qx, 0), oy = Math.max(qy, 0), len = Math.hypot(ox, oy), depth = r - len - Math.min(Math.max(qx, qy), 0);
      const pull = depth < 0 ? 0 : Math.max(0, 1 - depth / rim) ** 2;
      const nx = len ? ox / len : qx > qy ? 1 : 0, ny = len ? oy / len : qx > qy ? 0 : 1, o = (j * w + k) * 4;
      px.data.set([128 - Math.sign(dx) * nx * pull * 127, 128 - Math.sign(dy) * ny * pull * 127, 128, 255], o);
    }
    x.putImageData(px, 0, 0);
    let f = $('lens' + i);
    if (!f) { f = document.createElementNS('http://www.w3.org/2000/svg', 'filter'); f.id = 'lens' + i; $('lenses').append(f); }
    for (const [k, v] of Object.entries({ x: 0, y: 0, width: w, height: h, filterUnits: 'userSpaceOnUse', primitiveUnits: 'userSpaceOnUse', 'color-interpolation-filters': 'sRGB' })) f.setAttribute(k, v);
    f.innerHTML = `<feImage href="${c.toDataURL()}" x="0" y="0" width="${w}" height="${h}" result="m"/><feDisplacementMap in="SourceGraphic" in2="m" scale="${rim * 2.4}" xChannelSelector="R" yChannelSelector="G"/>`;
    el.style.backdropFilter = `blur(${el.id === 'thumb' ? 1 : 7}px) url(#lens${i}) saturate(1.5)`;
  };
  const els = [...document.querySelectorAll('[data-lens]')], watch = new ResizeObserver(list => list.forEach(l => bend(l.target, els.indexOf(l.target))));
  if (!matchMedia('(prefers-reduced-transparency:reduce)').matches) els.forEach(el => watch.observe(el));
}

go('mixes');
playMix('espresso', 'birds', false);

// The chat bot. On claude.ai the preview asks Claude; on the public site it asks the
// service at chatUrl (see chat-service/). With neither, the built-in guide answers from songs.js.
const chatUrl = 'https://segue-chat.brdzh-personal.workers.dev';
{
  const log = $('log'), history = [];
  let sample = null, busy = false;
  const add = (who, text) => { const p = document.createElement('div'); p.className = who; p.textContent = text; log.append(p); log.scrollTop = log.scrollHeight; return p; };
  const nice = id => `${short(id)} by ${lead(id)}`;
  const list = a => a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a.at(-1);
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const words = s => ' ' + fold(s).replace(/[^a-z0-9]+/g, ' ').trim() + ' ';
  const inText = text => Object.keys(songs).filter(id => { const t = words(short(id)); return t.length > 3 && words(text).includes(t); }).sort((a, b) => short(b).length - short(a).length);
  const buttons = (el, pairs) => {
    if (!pairs.length) return;
    const row = document.createElement('p');
    row.innerHTML = pairs.slice(0, 5).map(([a, b]) => `<button type="button" data-mix="${a}>${b}">${pairArt(a, b)}<span>${esc(short(a))} into ${esc(short(b))}</span></button>`).join('');
    el.append(row); log.scrollTop = log.scrollHeight;
  };
  const mentioned = text => { const ids = new Set(inText(text)); return mixes.filter(([a, b]) => ids.has(a) && ids.has(b)); };

  const guide = q => {
    const t = words(q), id = inText(q)[0], who = byCount.find(n => t.includes(words(n))) || byCount.find(n => words(n).trim().split(' ').some(w => w.length > 3 && t.includes(` ${w} `)));
    if (/ (set|playlist|songs in a row|chain) /.test(t)) {
      const want = Math.max(2, +(q.match(/\d+/) || [3])[0]), fits = sets.filter(s => s.length >= want);
      const p = id ? longest(id) : fits.length ? pick(fits) : sets[0], n = Math.min(p.length, want);
      if (p.length < 2) return { text: `${nice(id)} ends its run in this list, so nothing follows it yet. It works well after ${list(before(id).map(nice))}.`, pairs: before(id).map(a => [a, id]) };
      return { text: `${n < want ? `The longest run I can make there is ${n} songs. ` : ''}Try this order: ${p.slice(0, n).map(short).join(', then ')}. Every change is a pair from the list.`, pairs: [[p[0], p[1]]] };
    }
    if (id) {
      const a = after(id), b = before(id);
      return { text: [a.length && `${nice(id)} goes into ${list(a.map(nice))}.`, b.length && `${a.length ? 'It' : nice(id)} also works after ${list(b.map(nice))}.`].filter(Boolean).join(' ').replace(/^(.*?) also works/, a.length ? '$1 also works' : '$1 works'), pairs: [...a.map(x => [id, x]), ...b.map(x => [x, id])] };
    }
    if (who) { const m = mixes.filter(x => x.some(s => songs[s][1].includes(who))); return { text: `${who} is in ${m.length} of the ${mixes.length} mixes. Here are a few.`, pairs: m.sort(() => Math.random() - .5).slice(0, 4) }; }
    if (/ (most|favou?rite|top|artists?) /.test(t)) return { text: `${byCount[0]} shows up most, in ${count[byCount[0]]} of ${mixes.length} mixes. Next are ${list(byCount.slice(1, 5).map(n => `${n} (${count[n]})`))}.`, pairs: [] };
    if (/ (surprise|random|anything|recommend|suggest|play) /.test(t)) { const m = pick(mixes); return { text: `Try ${nice(m[0])} into ${nice(m[1])}.`, pairs: [m] }; }
    return { text: 'I know the songs, artists and pairs in this list. Name a song to hear what goes with it, name an artist, or ask for a set.', pairs: [] };
  };

  const rules = () => `You are the chat bot inside Segue, a music player built on Brandon Rodriguez's own list of songs that blend well. Talk about these songs, their artists, the genres around them and mixing. Politely steer other topics back to music.
Only the pairs below are Brandon's picks. If you suggest any other pair, say it is your own idea. Never state a tempo, key, date or chart position unless you are sure. Do not quote lyrics. Use the song titles as written. Plain text, under 90 words, no lists unless asked, no emoji.
Pairs, first song into second:
${mixes.map(([a, b]) => `${nice(a)} > ${nice(b)}`).join('\n')}`;
  const tools = [{
    name: 'play_mix', description: 'Play one of the pairs in the list. Use it only when the person asks to play something.',
    inputSchema: { type: 'object', properties: { first: { type: 'string' }, second: { type: 'string' } }, required: ['first', 'second'] },
    execute: ({ first, second }) => {
      const m = mixes.find(([a, b]) => words(first).includes(words(short(a))) && words(second).includes(words(short(b))));
      if (!m) throw new Error('That pair is not in the list');
      playMix(...m); return 'Playing';
    },
  }];

  const reply = async (q, el) => {
    history.push({ role: 'user', content: q });
    const recent = history.slice(-9);
    while (recent[0].role !== 'user') recent.shift();
    try {
      let text;
      if (sample) {
        const turns = recent.map(m => ({ ...m }));
        turns[0].content = `${rules()}\n\nThe person says: ${turns[0].content}`;
        ({ text } = await sample(turns, { tools, cache: false, onText: r => { el.textContent = r.text; log.scrollTop = log.scrollHeight; } }));
      } else if (chatUrl) {
        const r = await fetch(chatUrl, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ messages: recent }), signal: AbortSignal.timeout(30000) });
        if (!r.ok) throw new Error(r.status);
        ({ text } = await r.json());
      }
      if (text) { el.textContent = text; history.push({ role: 'assistant', content: text }); return buttons(el, mentioned(text)); }
    } catch (e) {
      if (e?.code === 'not_granted') { sample = null; $('who').textContent = 'Built-in guide'; }
      else el.dataset.note = 'The AI is not answering right now, so this is the built-in guide.';
    }
    const g = guide(q);
    el.textContent = (el.dataset.note ? el.dataset.note + ' ' : '') + g.text;
    history.push({ role: 'assistant', content: g.text });
    buttons(el, g.pairs);
    log.scrollTop = log.scrollHeight;
  };
  const send = async q => {
    if (!q || busy) return;
    busy = true; $('asks').hidden = true;
    add('me', q);
    await reply(q, add('bot', 'Thinking…'));
    busy = false;
  };
  $('ask').addEventListener('submit', e => { e.preventDefault(); if (busy) return; const q = $('say').value.trim(); $('say').value = ''; send(q); });
  $('asks').innerHTML = ['What goes after Go Gina?', 'Build me a 5 song set', 'Who is in the most mixes?', 'Surprise me'].map(t => `<button type="button" class="glass">${t}</button>`).join('');
  $('asks').addEventListener('click', e => { const b = e.target.closest('button'); if (b) send(b.textContent); });
  add('bot', `Ask me about the ${Object.keys(songs).length} songs here, who made them, or what to play next.`);
  if (chatUrl) $('who').textContent = 'AI answers can be wrong';
  window.claude?.use?.('sample').then(s => { if (s) { sample = s; $('who').textContent = 'Claude, answers can be wrong'; } });
}

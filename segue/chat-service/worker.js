// Cloudflare Worker that answers Segue's chat with Workers AI, so no key sits in the public page.
const SITE = 'https://ballerinacoupe.github.io';
const MODEL = '@cf/google/gemma-4-26b-a4b-it';

// Turns songs.js into plain lines of "Title by Artist > Title by Artist".
const readPairs = file => {
  const names = {};
  for (const [, id, , title, , artist] of file.matchAll(/^  (\w+): \[(['"])(.*?)\2, (['"])(.*?)\4/gm)) names[id] = `${title} by ${artist}`;
  return [...file.matchAll(/^(\w+) > (\w+)$/gm)].map(([, a, b]) => `${names[a]} > ${names[b]}`).join('\n');
};

const rules = pairs => `You are the chat bot inside Segue, a music player built on Brandon Rodriguez's own list of songs that blend well.
Talk about these songs, their artists, the genres around them and mixing. Politely steer other topics back to music.
Only the pairs below are Brandon's picks. If you suggest any other pair, say it is your own idea.
Never state a tempo, key, date or chart position unless you are sure. Do not quote lyrics.
Plain text, under 90 words, no emoji. Write song titles exactly as they appear below.
Pairs, first song into second:
${pairs}`;

export default {
  async fetch(request, env) {
    const headers = { 'Access-Control-Allow-Origin': SITE, 'Access-Control-Allow-Headers': 'Content-Type', Vary: 'Origin' };
    const send = (body, status = 200) => Response.json(body, { status, headers });
    if (request.headers.get('Origin') !== SITE) return send({ error: 'Not allowed' }, 403);
    if (request.method === 'OPTIONS') return new Response(null, { headers });
    if (request.method !== 'POST') return send({ error: 'Use POST' }, 405);

    let messages;
    try { ({ messages } = await request.json()); } catch { return send({ error: 'Bad request' }, 400); }
    const valid = Array.isArray(messages) && messages.length > 0 && messages.length < 10
      && messages.every(m => ['user', 'assistant'].includes(m?.role) && typeof m.content === 'string' && m.content.length <= 2000);
    if (!valid) return send({ error: 'Bad request' }, 400);

    const { success } = await env.LIMIT.limit({ key: request.headers.get('CF-Connecting-IP') || 'none' });
    if (!success) return send({ error: 'Too many messages' }, 429);

    try {
      const file = await fetch(`${SITE}/segue/songs.js?for=chat`, { cf: { cacheTtl: 60 } });
      if (!file.ok) throw new Error('No song list');
      const pairs = readPairs(await file.text());
      if (!pairs) throw new Error('No pairs in the song list');
      const out = await env.AI.run(MODEL, {
        messages: [{ role: 'system', content: rules(pairs) }, ...messages.map(({ role, content }) => ({ role, content }))],
        max_completion_tokens: 600,
        // Without this the model can spend its whole limit on hidden reasoning and return no answer.
        chat_template_kwargs: { enable_thinking: false },
      });
      const text = out.response ?? out.choices?.[0]?.message?.content;
      if (!text) throw new Error('Empty answer');
      return send({ text });
    } catch (e) {
      console.error(e);
      return send({ error: 'No answer' }, 502);
    }
  },
};

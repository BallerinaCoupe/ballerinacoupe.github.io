# Segue

A music player built around pairs of songs that blend into each other. Plain HTML, CSS and JavaScript, with no build step.

- `songs.js`: the songs, the pairs, and the pairs still waiting for an artist name
- `audio.js`: two decks that play Apple's 30 second previews, or a synthesised beat when no preview is found
- `app.js`: playback, crossfader, lists and the glass effect
- `chat.js`: the chat bot
- `chat-service/`: a Cloudflare Worker that gives the public site a live AI

## Turn on the live AI

Until this is done, the chat answers from `songs.js` with a built-in guide.

1. Create a free Cloudflare account.
2. In `chat-service/`, run `npx wrangler deploy` and sign in when asked.
3. Put the address it prints into `chatUrl` at the top of `chat.js`.

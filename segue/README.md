# Segue

A music player built around pairs of songs that blend into each other. Plain HTML, CSS and JavaScript, with no build step.

- `songs.js`: the songs, the pairs, and the pairs still waiting for an artist name
- `audio.js`: two decks that play Apple's 30 second previews, or a synthesised beat when no preview is found
- `app.js`: playback, crossfader, lists and the glass effect
- `chat.js`: the chat bot
- `chat-service/`: a Cloudflare Worker that gives the public site a live AI

## How the live AI is set up

The chat runs on Cloudflare and redeploys when this repository changes. If it is unavailable, the chat answers from `songs.js` with a built-in guide. To set it up again:

1. Create a free Cloudflare account.
2. Open Workers & Pages, choose Create application, then GitHub, and pick this repository.
3. Name the Worker `segue-chat`, set the root directory to `segue/chat-service` and the Git branch to the one this site publishes from. Save and deploy.
4. Put the `workers.dev` address it gives you into `chatUrl` at the top of `chat.js`.

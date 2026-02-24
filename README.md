# Chatter (Discord-Inspired Windows App)

A Discord-inspired chat interface that can be installed on Windows as a desktop app using PWA install (Edge or Chrome).

## Features
- Familiar layout: server rail, channels, chat, members list.
- Multi-channel local message simulation.
- Install button (`beforeinstallprompt`) for desktop-style launch.
- Offline caching via service worker.

## Run
```bash
npm install
npm start
```
Then open `http://localhost:3000` and use the browser install option (or the in-app **Install App** button when available).

## Important
- This is an original, Discord-inspired interface built for learning/prototyping.
- It is not an official Discord client and does not connect to Discord APIs.

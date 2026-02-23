# Discord Bot with Dashboard

A simple Discord bot (prefix commands) paired with an Express web dashboard.

## Features
- `!ping`, `!help`, `!stats` commands.
- Live dashboard at `http://localhost:3000`.
- JSON status endpoint at `/api/status`.

## Setup
1. Install dependencies:
   ```bash
   npm install
   ```
2. Create your env file:
   ```bash
   cp .env.example .env
   ```
3. Fill in your Discord values in `.env`.
4. Start the app:
   ```bash
   npm start
   ```

## Notes
- Enable **Message Content Intent** for your bot in the Discord Developer Portal.
- Dashboard can run even before bot fully connects, but status will show offline until login succeeds.

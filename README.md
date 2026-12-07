# Royal Islamic Engagement Invitation Website

A luxury, responsive React + Vite digital engagement invitation website for **HUMERA & MOHAMED TAJAMMUL**.

## How to Run Locally

1. Install **Node.js** (18 or newer) if not already installed.
2. Open the project folder in your terminal.
3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the local development server:

   ```bash
   npm run dev
   ```

5. Open the local URL printed in your terminal (e.g. `http://localhost:5173`) in your browser.
6. Build and verify the production bundle locally:

   ```bash
   npm run build
   ```

## Customizing Event Details & Audio

- Edit [`src/config/eventConfig.js`](src/config/eventConfig.js) to update names, dates, times, venue address, or audio settings.
- Replace [`public/audio/ambient-nasheed.wav`](public/audio/ambient-nasheed.wav) with your preferred nasheed or Islamic instrumental audio file and update `EVENT_CONFIG.audio.src` if using `.mp3`.

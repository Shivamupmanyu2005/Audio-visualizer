# Audio Visualiser

An interactive React audio visualizer that turns uploaded music files into real-time generative canvas art. The app uses the Web Audio API to analyze frequency data and animates multiple visual modes that cycle automatically while the track plays.

## Preview

Upload an audio file, press play, and watch the canvas respond to the live frequency spectrum with:

- radial bars
- an orbital generative bloom
- a circular audio-reactive outline

## Features

- Upload local audio files directly in the browser
- Real-time frequency analysis with the Web Audio API
- Multiple canvas-based visualization modes
- Automatic mode switching every 3 seconds
- Play and pause controls
- Built with React, Vite, and Tailwind CSS

## Tech Stack

- React
- Vite
- Tailwind CSS v4
- HTML5 Canvas
- Web Audio API

## Getting Started

### Prerequisites

- Node.js 18+ recommended
- npm

### Installation

```bash
npm install
```

### Run in Development

```bash
npm run dev
```

Open the local URL shown by Vite in your browser.

### Production Build

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## How It Works

1. You upload an audio file through the browser.
2. The app reads and decodes the file with the Web Audio API.
3. An `AnalyserNode` captures frequency data from the playing track.
4. The `Visualizer` component pulls that data on every animation frame.
5. The canvas redraws the selected art mode based on the current audio energy.

## Project Structure

```text
src/
  components/
    visualizer.jsx      # Canvas drawing logic for the visual modes
  hooks/
    useAudioEngine.js   # Audio loading, playback, and analyser setup
  App.jsx               # Main UI and mode rotation
```

## Available Scripts

- `npm run dev` starts the Vite development server
- `npm run build` creates a production build
- `npm run preview` previews the production build locally
- `npm run lint` runs ESLint

## Current Behavior Notes

- Visualization modes rotate automatically between `bars`, `wave`, and `circle`.
- The current `wave` mode has been replaced by a more generative orbital art style while keeping the same internal mode name.
- Audio is loaded from local files only; there is no streaming integration yet.

## Possible Improvements

- Add a manual mode selector
- Show current track name and duration in the UI
- Add a timeline and volume controls
- Support drag-and-drop uploads
- Make the canvas responsive on resize
- Add theme presets and more visual styles

## Browser Support

This project depends on modern browser support for:

- Web Audio API
- Canvas 2D API
- ES modules

Recent versions of Chrome, Edge, and Firefox should work best.

## License

Add a license here if you plan to publish or distribute the project.

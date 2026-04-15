import { useState, useEffect } from 'react'
import useAudioEngine from './hooks/useAudioEngine'
import Visualizer from './components/visualizer'

import './App.css'

function App() {
  const [visualizerMode, setVisualizerMode] = useState('bars'); // Corrected typo

  const { loadAudio, getFrequencyData, isPlaying, trackInfo, togglePlay } = useAudioEngine();

  useEffect(() => {
    const modes = ['bars', 'wave', 'circle'];
    let index = 0;

    const interval = setInterval(() => {
      index = (index + 1) % modes.length; // Cycle through modes
      setVisualizerMode(modes[index]);
    }, 3000); // Change mode every 3 seconds

    return () => clearInterval(interval); // Cleanup interval on unmount
  }, []);

  return (
    <>
      <div className="h-screen w-full bg-white flex flex-col text-black">
        <div className="flex items-center gap-4 p-4">
          <label >Upload Audio</label>
          <input
            type="file"
            accept="audio/*"
            onChange={(e) => loadAudio(e.target.files[0])}
          />
          <button onClick={() => console.log(getFrequencyData())}>
            Get Frequency Data
          </button>
          <button  onClick={togglePlay}>
            {isPlaying ? 'Pause' : 'Play'}
          </button>
        </div>
        <div className="flex-1 flex-row items-center justify-center bg-neutral-900 p-4">
          <Visualizer getFrequencyData={getFrequencyData} mode={visualizerMode} />
        </div>
      </div>
    </>
  );
}

export default App

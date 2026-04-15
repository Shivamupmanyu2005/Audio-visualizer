import { useState, useRef } from "react";

const useAudioEngine = () => {
    const audioContextRef = useRef();
    const analyserRef = useRef();
    const sourceRef = useRef();
   

    const[isPlaying, setIsPlaying] = useState(false);
    const [trackInfo, setTrackInfo] = useState({
        name: '',
        duration: 0
    })

    const loadAudio = (file) => {
        let audioContext = new AudioContext();
        audioContextRef.current = audioContext;

        const analyserNode = audioContextRef.current.createAnalyser();

        analyserNode.fftSize = 256;

        analyserRef.current = analyserNode
        analyserNode.connect(audioContextRef.current.destination)
        console.log(audioContextRef.current);

        const fileReader = new FileReader();
        fileReader.readAsArrayBuffer(file);
        fileReader.onload = async() => {
            const audioBuffer = await audioContextRef.current.decodeAudioData(fileReader.result);
            console.log(audioBuffer);

            const source = audioContextRef.current.createBufferSource();
            source.buffer = audioBuffer;
            source.connect(analyserRef.current);
            source.start(0);
            sourceRef.current = source;

            setIsPlaying(true);
            setTrackInfo({
                name: file.name,
                duration: audioBuffer.duration
            })
            
            
        }

        


    }

    const togglePlay = () => {
        if(!audioContextRef.current) return;

        if(isPlaying){
            audioContextRef.current.suspend();
            setIsPlaying(false);
        } else{
            audioContextRef.current.resume();
            setIsPlaying(true);
        }

    }

    const getFrequencyData = () => {
        if (!analyserRef.current) return new Uint8Array(0)
        const dataArray = new Uint8Array(analyserRef.current.frequencyBinCount);
    
        analyserRef.current.getByteFrequencyData(dataArray);
        return dataArray;

    }

    return {loadAudio, togglePlay, getFrequencyData , isPlaying, trackInfo}
}

export default useAudioEngine;
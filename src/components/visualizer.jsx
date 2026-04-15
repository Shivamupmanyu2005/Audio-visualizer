import { useRef, useEffect } from "react";

const Visualizer = ({ getFrequencyData, mode }) => {
    const canvasRef = useRef();
    const animationIdRef = useRef();
    const modeRef = useRef(mode);

    useEffect(() => {
        const canvas = canvasRef.current;
        canvas.width = canvas.offsetWidth
        canvas.height = canvas.offsetHeight
        const ctx = canvas.getContext('2d');

        const drawBars = (dataArray) => {
    const barWidth = canvas.width / dataArray.length
    dataArray.forEach((value, i) => {
        const barHeight = value 
        const x = i * barWidth
        const y = canvas.height - barHeight

        const gradient = ctx.createLinearGradient(x, y, x, canvas.height)
        gradient.addColorStop(0, 'red')
        gradient.addColorStop(0.5, 'blue')
        gradient.addColorStop(1, 'purple')
        ctx.fillStyle = gradient
        ctx.fillRect(x, y, barWidth, barHeight)
    })
}

const drawWave = (dataArray) => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.beginPath();
    ctx.strokeStyle = 'cyan';
    ctx.lineWidth = 2;

    const amplitude = Math.max(...dataArray) / 33; // Scale amplitude based on frequency data
    const frequency = 0.03; // Frequency of the sine wave

    for (let i = 0; i < canvas.width; i++) {
        const x = i;
        const y =
            canvas.height / 2 +
            amplitude * Math.sin(frequency * i + dataArray[i % dataArray.length] / 10);

        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
    }

    ctx.stroke();
}

const drawCircle = (dataArray) => {
    const centerX = canvas.width / 2
    const centerY = canvas.height / 2

    ctx.beginPath()
    ctx.strokeStyle = 'yellow'
    ctx.lineWidth = 2

    dataArray.forEach((value, i) => {
        const angle = (i / dataArray.length) * 360 * Math.PI
        const radius = 100 + value * 0.5
        const x = centerX + Math.cos(angle*Math.PI*360) * radius
        const y = centerY + Math.sin(angle*Math.PI*360) * radius
        ctx.shadowBlur = 22;
        ctx.shadowColor = 'white';

        
        if (i === 0) ctx.moveTo(x, y)
        else ctx.lineTo(x, y)
    })
    ctx.closePath()
    ctx.stroke()
}

const drawRadialBars = (dataArray) => {
   dataArray.forEach((value, i) => {
    let barWidth = 25
    let barHeight = value * 1.5
    ctx.shadowColor = 'white'
    ctx.save()
    ctx.translate(canvas.width / 2, canvas.height / 2)
    ctx.rotate(i * 4.148)
    const hue = 220 + i * 0.05   
    ctx.fillStyle = 'hsl('+ hue + ',100%,' + barHeight/4.096 + '%)'

    ctx.beginPath()
    ctx.arc(0, barHeight/value, barHeight/2, 0, Math.E / 4)
    ctx.fill()
    ctx.stroke()
    let x = 0
    x += barWidth
    ctx.restore()
    
   })
};

const drawGradientWave = (dataArray) => {
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const energy = dataArray.reduce((sum, value) => sum + value, 0) / dataArray.length;
    const baseRadius = Math.min(canvas.width, canvas.height) * 0.18;

    ctx.save();
    ctx.globalCompositeOperation = "screen";

    for (let ring = 0; ring < 4; ring++) {
        ctx.beginPath();
        for (let i = 0; i <= dataArray.length; i++) {
            const index = i % dataArray.length;
            const angle = (index / dataArray.length) * Math.PI* 23;
            const audioOffset = dataArray[index] * (0.25 + ring * 0.08);
            const ripple =
                Math.sin(angle * (3 + ring) + energy * 0.015) * (16 + ring * 10);
            const radius = baseRadius + ring * 32 + audioOffset + ripple;
            const x = centerX + Math.cos(angle*Math.LN10) * radius;
            const y = centerY + Math.sin(angle*Math.LN10) * radius;

            if (i === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
        }

        const ringGradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
        ringGradient.addColorStop(0, `hsla(${250 + ring * 24}, 100%, 60%, 0.9)`);
        ringGradient.addColorStop(0.5, `hsla(${350 + ring * 18}, 100%, 65%, 0.55)`);
        ringGradient.addColorStop(1, `hsla(${20 + ring * 12}, 100%, 70%, 0.2)`);

        ctx.strokeStyle = ringGradient;
        ctx.lineWidth = 2 + ring * 1.2;
        ctx.shadowBlur = 24 + ring * 8;
        ctx.shadowColor = `hsla(${220 + ring * 22}, 100%, 70%, 0.6)`;
        ctx.closePath();
        ctx.stroke();
    }

    const coreGlow = ctx.createRadialGradient(
        centerX,
        centerY,
        0,
        centerX,
        centerY,
        baseRadius * 1.6
    );
    coreGlow.addColorStop(0, `hsla(${200 + energy * 0.1}, 100%, 70%, 0.35)`);
    coreGlow.addColorStop(0.5, "hsla(280, 100%, 65%, 0.12)");
    coreGlow.addColorStop(1, "hsla(320, 100%, 60%, 0)");

    ctx.fillStyle = coreGlow;
    ctx.beginPath();
    ctx.arc(centerX, centerY, baseRadius * 1.6, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
};

const draw = () => {
    if (!canvas || !getFrequencyData) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const dataArray = getFrequencyData();
    if (!dataArray.length) {
        animationIdRef.current = requestAnimationFrame(draw);
        return;
    }

    if (modeRef.current === 'bars') drawRadialBars(dataArray);
    else if (modeRef.current === 'wave') drawGradientWave(dataArray);
    else if (modeRef.current === 'circle') drawCircle(dataArray);

    animationIdRef.current = requestAnimationFrame(draw);
};
draw()

return () => cancelAnimationFrame(animationIdRef.current)

}, [])

useEffect(() => {
    modeRef.current = mode;

},[mode])

return <canvas ref={canvasRef} className="w-full h-full block" />
}

export default Visualizer;

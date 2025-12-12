import React, { useEffect, useRef } from 'react';

interface OscilloscopeProps {
  data: number[];
  color?: string;
  isDecoding?: boolean;
}

const Oscilloscope: React.FC<OscilloscopeProps> = ({ 
  data, 
  color = '#10b981', 
  isDecoding = false 
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.scale(dpr, dpr);

    const width = rect.width;
    const height = rect.height;

    ctx.clearRect(0, 0, width, height);

  
    ctx.strokeStyle = '#1e293b'; 
    ctx.lineWidth = 1;
    ctx.beginPath();
    
    for (let x = 0; x <= width; x += width / 8) {
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
    }
   
    for (let y = 0; y <= height; y += height / 4) {
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
    }
    ctx.stroke();

  
    ctx.strokeStyle = '#334155'; 
    ctx.beginPath();
    ctx.moveTo(0, height / 2);
    ctx.lineTo(width, height / 2);
    ctx.stroke();


    ctx.beginPath();
    ctx.lineWidth = 2;
    ctx.strokeStyle = color;
    ctx.shadowBlur = 8;
    ctx.shadowColor = color;

    const sliceWidth = width / (data.length - 1);
    let x = 0;

    for (let i = 0; i < data.length; i++) {
      
      const v = data[i] / 255.0;
      const y = height - (v * height); 

      if (i === 0) {
        ctx.moveTo(x, y);
      } else {
       
        const prevX = x - sliceWidth;
        const prevY = height - (data[i - 1] / 255.0 * height);
        const cpX = (prevX + x) / 2;
        ctx.quadraticCurveTo(prevX, prevY, cpX, (prevY + y) / 2);
        
        if (i === data.length - 1) {
            ctx.lineTo(x, y);
        }
      }

      x += sliceWidth;
    }

    ctx.stroke();
    ctx.shadowBlur = 0; 

    
    if (isDecoding) {
        ctx.fillStyle = '#fff';
        x = 0;
        for (let i = 0; i < data.length; i++) {
            const v = data[i] / 255.0;
            const y = height - (v * height);
            
            if (i > 20 && i < 44) { 
                ctx.beginPath();
                ctx.arc(x, y, 3, 0, Math.PI * 2);
                ctx.fill();
            }
            x += sliceWidth;
        }
    }

  }, [data, color, isDecoding]);

  return (
    <canvas 
      ref={canvasRef} 
      className="w-full h-full rounded-md border border-slate-800 bg-slate-950/50"
    />
  );
};

export default Oscilloscope;
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Play, Square, Radio, Wand2, Info, Activity, Volume2 } from 'lucide-react';
import Oscilloscope from './components/Oscilloscope';
import Terminal from './components/Terminal';
import { generateSignalFrame, decodeSignal, getHexRepresentation, SIGNAL_LENGTH } from './utils/signal';

const App: React.FC = () => {
  
  const [isPlaying, setIsPlaying] = useState(false);
  const [signalLocked, setSignalLocked] = useState(false); // If true, we inject the key
  const [isDecoded, setIsDecoded] = useState(false);
  const [data, setData] = useState<number[]>(new Array(SIGNAL_LENGTH).fill(128));
  
  
  const requestRef = useRef<number>(0);
  const timeRef = useRef<number>(0);

  
  const animate = useCallback(() => {
    timeRef.current += 1;
  
    const frame = generateSignalFrame(timeRef.current, signalLocked);
    setData(frame);
    requestRef.current = requestAnimationFrame(animate);
  }, [signalLocked]);


  useEffect(() => {
    if (isPlaying) {
      requestRef.current = requestAnimationFrame(animate);
    } else {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    }
    return () => {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, [isPlaying, animate]);

  
  const togglePlay = () => setIsPlaying(!isPlaying);
  
  const handleLockSignal = () => {
    setSignalLocked(!signalLocked);
    setIsDecoded(false); 
  };

  const handleDecode = () => {
    if (signalLocked) {
      setIsDecoded(true);
      setIsPlaying(false); 
    }
  };

  
  const rawHex = getHexRepresentation(data);
  const decodedText = isDecoded ? decodeSignal(data) : null;
  
  let status: 'IDLE' | 'SCANNING' | 'LOCKED' | 'DECODED' = 'IDLE';
  if (isDecoded) status = 'DECODED';
  else if (signalLocked) status = 'LOCKED';
  else if (isPlaying) status = 'SCANNING';

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 p-4 md:p-8 flex items-center justify-center">
      <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-12 gap-6">
       
        <div className="lg:col-span-8 flex flex-col gap-6">
          
          
          <header className="flex items-center justify-between border-b border-slate-800 pb-4">
            <div>
              <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-emerald-400 tracking-tighter">
                FREQUENCY DECODER
              </h1>
              <p className="text-slate-500 text-sm mt-1 flex items-center gap-2">
                <Activity size={14} /> 
                SPECTRAL ANALYSIS UNIT
              </p>
            </div>
            <div className="text-right hidden sm:block">
              <div className="text-xs text-slate-500 uppercase tracking-widest">Current Mode</div>
              <div className="text-emerald-400 font-mono">{signalLocked ? 'CARRIER_LOCKED' : 'NOISE_FLOOR'}</div>
            </div>
          </header>

          <div className="relative aspect-[16/9] lg:aspect-[2/1] bg-slate-900 rounded-xl overflow-hidden border border-slate-800 shadow-2xl group">
             
             <div className="absolute inset-0 pointer-events-none z-10 bg-[linear-gradient(0deg,transparent_24%,rgba(30,41,59,0.5)_25%,rgba(30,41,59,0.5)_26%,transparent_27%,transparent_74%,rgba(30,41,59,0.5)_75%,rgba(30,41,59,0.5)_76%,transparent_77%,transparent),linear-gradient(90deg,transparent_24%,rgba(30,41,59,0.5)_25%,rgba(30,41,59,0.5)_26%,transparent_27%,transparent_74%,rgba(30,41,59,0.5)_75%,rgba(30,41,59,0.5)_76%,transparent_77%,transparent)] bg-[size:50px_50px]"></div>
             
            
             <div className="absolute top-4 right-4 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <div className="bg-slate-950/80 backdrop-blur border border-slate-700 p-3 rounded text-xs text-slate-400 max-w-[200px]">
                  <Info size={14} className="inline mb-1 mr-1 text-cyan-400"/>
                  Hint: "The silent frequencies speak the loudest."
                </div>
             </div>

             <Oscilloscope 
                data={data} 
                color={signalLocked ? (isDecoded ? '#34d399' : '#f59e0b') : '#06b6d4'} 
                isDecoding={isDecoded}
             />
          </div>

      
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <button 
              onClick={togglePlay}
              className={`flex flex-col items-center justify-center p-4 rounded-lg border transition-all ${
                isPlaying 
                  ? 'bg-slate-800 border-slate-700 text-red-400 hover:bg-slate-700' 
                  : 'bg-slate-800 border-slate-700 text-emerald-400 hover:bg-slate-700'
              }`}
            >
              {isPlaying ? <Square size={24} className="mb-2" /> : <Play size={24} className="mb-2" />}
              <span className="text-xs font-bold tracking-widest">{isPlaying ? 'STOP' : 'START'}</span>
            </button>

            <button 
              onClick={handleLockSignal}
              className={`flex flex-col items-center justify-center p-4 rounded-lg border transition-all ${
                signalLocked 
                  ? 'bg-amber-950/30 border-amber-500/50 text-amber-400 shadow-[0_0_15px_rgba(245,158,11,0.2)]' 
                  : 'bg-slate-800 border-slate-700 text-slate-400 hover:bg-slate-700'
              }`}
            >
              <Radio size={24} className="mb-2" />
              <span className="text-xs font-bold tracking-widest">LOCK SIGNAL</span>
            </button>

             <button 
              onClick={handleDecode}
              disabled={!signalLocked}
              className={`col-span-2 flex flex-row items-center justify-center gap-3 p-4 rounded-lg border transition-all ${
                signalLocked
                  ? 'bg-emerald-600 border-emerald-500 text-white hover:bg-emerald-500 shadow-[0_0_20px_rgba(16,185,129,0.3)]' 
                  : 'bg-slate-900 border-slate-800 text-slate-600 cursor-not-allowed'
              }`}
            >
              <Wand2 size={24} />
              <div className="text-left">
                <div className="text-sm font-bold tracking-widest">DEMODULATE</div>
                <div className="text-[10px] opacity-70">EXTRACT AMPLITUDE DATA</div>
              </div>
            </button>
          </div>
        </div>

       
        <div className="lg:col-span-4 h-[500px] lg:h-auto">
          <Terminal rawHex={rawHex} decoded={decodedText} status={status} />
        </div>

      </div>
      
     
      <div className="fixed bottom-4 left-4 text-[10px] text-slate-700 font-mono hidden md:block">
        FREQ_DECODER_BUILD_2025.10.15 // LATENCY: 12ms // BUFFER: 64
      </div>
    </div>
  );
};

export default App;
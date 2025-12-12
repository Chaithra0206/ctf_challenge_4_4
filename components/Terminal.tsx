import React from 'react';
import { Terminal as TerminalIcon, Cpu, Lock, Unlock } from 'lucide-react';

interface TerminalProps {
  rawHex: string[];
  decoded: string | null;
  status: 'IDLE' | 'SCANNING' | 'LOCKED' | 'DECODED';
}

const Terminal: React.FC<TerminalProps> = ({ rawHex, decoded, status }) => {
  return (
    <div className="flex flex-col h-full bg-slate-900 border border-slate-800 rounded-lg overflow-hidden font-mono text-sm shadow-xl">
      
      <div className="flex items-center justify-between px-4 py-2 bg-slate-800 border-b border-slate-700">
        <div className="flex items-center gap-2 text-slate-300">
          <TerminalIcon size={16} />
          <span className="font-bold tracking-wider">SIGNAL_ANALYZER_V1.0</span>
        </div>
        <div className="flex items-center gap-2">
           {status === 'DECODED' ? (
             <span className="flex items-center gap-1 text-emerald-400 text-xs px-2 py-0.5 bg-emerald-950/50 rounded border border-emerald-900">
               <Unlock size={12} /> DECRYPTED
             </span>
           ) : status === 'LOCKED' ? (
              <span className="flex items-center gap-1 text-amber-400 text-xs px-2 py-0.5 bg-amber-950/50 rounded border border-amber-900">
                <Lock size={12} /> SIGNAL_LOCKED
              </span>
           ) : (
             <span className="flex items-center gap-1 text-slate-500 text-xs px-2 py-0.5">
               <Cpu size={12} /> IDLE
             </span>
           )}
        </div>
      </div>

      <div className="flex-1 p-4 overflow-y-auto relative">
      
        <div className="absolute inset-0 pointer-events-none opacity-5 bg-[linear-gradient(rgba(16,185,129,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(16,185,129,0.1)_1px,transparent_1px)] bg-[size:20px_20px]"></div>

        <div className="grid grid-cols-8 gap-2 mb-6 opacity-70">
          {rawHex.map((hex, i) => (
            <div key={i} className={`text-center transition-colors duration-300 ${
              status === 'DECODED' && i >= 26 && i < 26 + 12 ? 'text-emerald-400 font-bold scale-110' : 'text-slate-600'
            }`}>
              {hex}
            </div>
          ))}
        </div>

        <div className="border-t border-slate-700 pt-4 mt-4">
          <div className="text-slate-400 mb-2 uppercase text-xs tracking-widest">Decoded Output Buffer</div>
          <div className="h-16 flex items-center justify-center bg-slate-950 rounded border border-slate-800 relative overflow-hidden">
             {status === 'SCANNING' && (
               <div className="absolute inset-0 flex items-center justify-center text-slate-600 animate-pulse">
                 Scanning frequencies...
               </div>
             )}
             {status === 'DECODED' && decoded && (
               <div className="text-2xl text-emerald-400 font-bold tracking-[0.2em] drop-shadow-[0_0_10px_rgba(52,211,153,0.5)] animate-in fade-in zoom-in duration-500">
                 {decoded}
               </div>
             )}
             {(status === 'IDLE' || status === 'LOCKED') && (
                <div className="text-slate-700 italic">No intelligible data found</div>
             )}
          </div>
        </div>

        
        <div className="mt-6 text-xs text-slate-500 font-mono space-y-1">
          <div> System initialized...</div>
          <div> Audio device: VIRTUAL_INPUT_01</div>
          {status === 'LOCKED' && <div className="text-amber-500"> Carrier signal detected. Amplitude variance correlates with ASCII charset.</div>}
          {status === 'DECODED' && <div className="text-emerald-500"> Payload extracted successfully. Checksum valid.</div>}
          <div className="animate-pulse"> _</div>
        </div>
      </div>
    </div>
  );
};

export default Terminal;
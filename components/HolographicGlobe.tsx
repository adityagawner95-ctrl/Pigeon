
import React, { useState, useEffect } from 'react';

const HolographicGlobe: React.FC = () => {
  const [analyzing, setAnalyzing] = useState(false);
  const [stormDetected, setStormDetected] = useState(false);
  const [routeFound, setRouteFound] = useState(false);

  const startAnalysis = () => {
    setAnalyzing(true);
    setStormDetected(false);
    setRouteFound(false);
    
    // Sequence simulations
    setTimeout(() => setStormDetected(true), 2000);
    setTimeout(() => setRouteFound(true), 5000);
    setTimeout(() => setAnalyzing(false), 6000);
  };

  return (
    <div className="h-full flex flex-col">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-2xl font-orbitron text-sky-100">Global Route Optimizer</h2>
          <p className="text-sky-400/60 text-sm">Holographic threat detection and pigeon-assisted routing</p>
        </div>
        <button 
          onClick={startAnalysis}
          disabled={analyzing}
          className="px-6 py-2 bg-sky-500 text-slate-900 font-bold rounded-full hover:bg-sky-400 transition-all flex items-center space-x-2 disabled:opacity-50"
        >
          <i className={`fas ${analyzing ? 'fa-spinner fa-spin' : 'fa-radar'}`}></i>
          <span>{analyzing ? 'Analyzing Atmosphere' : 'Scan Global Corridors'}</span>
        </button>
      </div>

      <div className="flex-1 relative flex items-center justify-center overflow-hidden">
        {/* Holographic Earth Container */}
        <div className="relative w-[300px] h-[300px] md:w-[500px] md:h-[500px]">
          {/* Earth Visual Base */}
          <div className={`absolute inset-0 rounded-full bg-sky-500/5 border-2 border-sky-400/20 shadow-[0_0_100px_rgba(56,189,248,0.2)] transition-all duration-1000 ${analyzing ? 'scale-110 shadow-[0_0_150px_rgba(56,189,248,0.4)]' : ''}`}>
             <div className="absolute inset-0 rounded-full overflow-hidden">
                <div className="w-full h-full bg-[url('https://upload.wikimedia.org/wikipedia/commons/e/ec/World-map-2004-cia-factbook.jpg')] bg-cover opacity-20 animate-[pulse_10s_infinite]"></div>
             </div>
             
             {/* Scanlines Effect */}
             <div className="absolute inset-0 pointer-events-none opacity-30">
               <div className="scanline"></div>
             </div>

             {/* Dynamic Storm Marker */}
             {stormDetected && (
               <div className="absolute top-1/4 left-1/3 w-32 h-32 animate-pulse flex flex-col items-center">
                 <div className="w-full h-full bg-rose-500/20 rounded-full flex items-center justify-center border border-rose-500/40">
                    <i className="fas fa-cloud-bolt text-rose-500 text-4xl"></i>
                 </div>
                 <span className="mt-2 text-[10px] bg-rose-500/80 text-white px-2 rounded font-bold">STORM DETECTED</span>
               </div>
             )}

             {/* Pigeon Animation */}
             {(analyzing || routeFound) && (
               <div className="absolute inset-0 animate-[spin_8s_linear_infinite]">
                 <div className="absolute top-0 left-1/2 -ml-6 -mt-6">
                    <div className="pigeon-hover text-sky-400">
                       <i className="fas fa-dove text-4xl drop-shadow-[0_0_10px_#38bdf8]"></i>
                    </div>
                 </div>
               </div>
             )}

             {/* Optimized Route Line */}
             {routeFound && (
               <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 100 100">
                 <path 
                    d="M 20 50 Q 50 10, 80 50" 
                    fill="none" 
                    stroke="#10b981" 
                    strokeWidth="1" 
                    strokeDasharray="2,2" 
                    className="animate-[dash_2s_linear_infinite]"
                 />
                 <circle cx="20" cy="50" r="2" fill="#10b981" />
                 <circle cx="80" cy="50" r="2" fill="#10b981" />
               </svg>
             )}
          </div>

          {/* Floating UI Elements */}
          <div className="absolute -left-12 top-1/2 -translate-y-1/2 glass-morphism p-3 rounded-lg border border-sky-400/30 hidden lg:block">
            <div className="text-[10px] text-sky-400 font-bold mb-1">LATITUDE</div>
            <div className="font-mono text-lg text-sky-100">37.7749° N</div>
            <div className="text-[10px] text-sky-400 font-bold mt-3">LONGITUDE</div>
            <div className="font-mono text-lg text-sky-100">122.4194° W</div>
          </div>
        </div>

        {/* Legend / Info */}
        <div className="absolute bottom-4 right-4 glass-morphism p-4 rounded-xl border border-sky-900/30 w-64">
          <h3 className="text-sm font-orbitron text-sky-100 mb-2">Atmospheric Data</h3>
          <div className="space-y-2">
            <DataPoint label="Sea Swell" value="2.4m" color="sky" />
            <DataPoint label="Wind Speed" value="48 knots" color="rose" />
            <DataPoint label="Visibility" value="Poor" color="amber" />
            {routeFound && (
               <div className="pt-2 border-t border-sky-900/30">
                 <p className="text-[10px] text-emerald-400 font-bold uppercase">PigeonAI Recommendation:</p>
                 <p className="text-xs text-slate-300 italic">"Divert North through Corridor-7 to bypass cyclone cells. ETA adjustment: +4h"</p>
               </div>
            )}
          </div>
        </div>
      </div>
      <style>{`
        @keyframes dash {
          to { stroke-dashoffset: -4; }
        }
      `}</style>
    </div>
  );
};

const DataPoint: React.FC<{ label: string; value: string; color: string }> = ({ label, value, color }) => (
  <div className="flex justify-between items-center text-xs">
    <span className="text-slate-400">{label}</span>
    <span className={`font-bold text-${color}-400`}>{value}</span>
  </div>
);

export default HolographicGlobe;

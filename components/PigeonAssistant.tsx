
import React, { useState, useEffect } from 'react';

interface PigeonAssistantProps {
  expanded: boolean;
  onToggle: () => void;
}

const PigeonAssistant: React.FC<PigeonAssistantProps> = ({ expanded, onToggle }) => {
  const [greeting, setGreeting] = useState("System online, Sir. Global logistics at your fingertips.");
  const [pulsing, setPulsing] = useState(true);

  useEffect(() => {
    if (expanded) {
      const messages = [
        "Analyzing current supply chain variance...",
        "Market trends suggest a 4% increase in Titanium costs next week.",
        "Shipment PG-8821 is on schedule despite the North Sea storm.",
        "Shall I initiate the contract renewal for Apex Carriers?"
      ];
      let i = 0;
      const interval = setInterval(() => {
        setGreeting(messages[i]);
        i = (i + 1) % messages.length;
      }, 5000);
      return () => clearInterval(interval);
    }
  }, [expanded]);

  return (
    <div className={`fixed bottom-6 right-6 z-50 transition-all duration-700 ease-in-out ${expanded ? 'w-80 h-96' : 'w-20 h-20'}`}>
      {expanded ? (
        <div className="w-full h-full glass-morphism rounded-3xl p-6 border-2 border-sky-400/40 shadow-[0_0_50px_rgba(56,189,248,0.3)] relative overflow-hidden flex flex-col">
          {/* Internal Glowing Rings */}
          <div className="absolute -top-10 -right-10 w-40 h-40 border border-sky-400/20 rounded-full animate-spin-slow"></div>
          
          <div className="flex justify-between items-start z-10">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 rounded-full bg-sky-500/20 flex items-center justify-center border border-sky-400 shadow-[0_0_15px_rgba(56,189,248,0.5)]">
                 <i className="fas fa-dove text-sky-400 text-xl animate-pulse"></i>
              </div>
              <div>
                <h4 className="font-orbitron text-sky-100 text-sm">PIGEON-AI</h4>
                <div className="flex items-center">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mr-1.5"></span>
                  <span className="text-[10px] text-emerald-400 font-bold tracking-widest uppercase">Operational</span>
                </div>
              </div>
            </div>
            <button onClick={onToggle} className="text-slate-500 hover:text-white transition-colors">
              <i className="fas fa-xmark"></i>
            </button>
          </div>

          <div className="flex-1 mt-6 z-10">
            <div className="bg-slate-900/50 rounded-xl p-4 border border-sky-900/50 min-h-[100px]">
              <p className="text-sm text-sky-200 leading-relaxed italic">
                "{greeting}"
              </p>
            </div>
            
            <div className="mt-6 space-y-3">
               <AssistantAction icon="fa-bolt" text="Run Stress Test" />
               <AssistantAction icon="fa-file-shield" text="Verify Compliance" />
               <AssistantAction icon="fa-robot" text="Automate Ledger" />
            </div>
          </div>

          <div className="absolute bottom-4 left-6 right-6">
             <div className="flex items-center space-x-2 text-sky-400/40">
                <div className="flex-1 h-[1px] bg-current"></div>
                <span className="text-[8px] font-orbitron">CORE-SYSTEM-V2.5</span>
                <div className="flex-1 h-[1px] bg-current"></div>
             </div>
          </div>
        </div>
      ) : (
        <button 
          onClick={onToggle}
          className="w-full h-full rounded-full bg-sky-500/20 flex items-center justify-center border-2 border-sky-400 shadow-[0_0_30px_rgba(56,189,248,0.4)] hover:scale-110 transition-transform group relative"
        >
          <i className="fas fa-dove text-sky-400 text-3xl group-hover:animate-bounce"></i>
          <div className="absolute inset-0 rounded-full border-2 border-sky-400/50 animate-ping opacity-20"></div>
          {/* Hover Label */}
          <div className="absolute bottom-full mb-4 px-3 py-1 bg-sky-500 text-slate-900 text-[10px] font-bold rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
             ACTIVATE PIGEON AI
          </div>
        </button>
      )}
      <style>{`
        .animate-spin-slow {
          animation: spin 15s linear infinite;
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};

const AssistantAction: React.FC<{ icon: string; text: string }> = ({ icon, text }) => (
  <button className="w-full flex items-center space-x-3 p-2 rounded-lg hover:bg-sky-400/10 transition-colors text-left group">
    <div className="w-8 h-8 rounded-full bg-sky-900/50 flex items-center justify-center border border-sky-400/30 group-hover:border-sky-400">
      <i className={`fas ${icon} text-sky-400 text-xs`}></i>
    </div>
    <span className="text-xs text-slate-300 group-hover:text-white font-medium">{text}</span>
  </button>
);

export default PigeonAssistant;

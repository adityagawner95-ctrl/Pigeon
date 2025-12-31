
import React, { useState, useRef } from 'react';
import { GoogleGenAI } from '@google/genai';

const VoiceNegotiator: React.FC = () => {
  const [isListening, setIsListening] = useState(false);
  const [messages, setMessages] = useState<{role: string, text: string}[]>([
    { role: 'ai', text: 'Negotiation Module Active. Ready to secure the best terms for your Cobalt shipment.' }
  ]);
  const [isProcessing, setIsProcessing] = useState(false);

  // Note: For demonstration of UI logic. In a real scenario, this would connect to the Live API.
  const simulateNegotiation = () => {
    setIsListening(true);
    setTimeout(() => {
      setIsListening(false);
      setIsProcessing(true);
      setMessages(prev => [...prev, { role: 'user', text: 'Request a 15% discount on bulk delivery and include insurance.' }]);
      
      setTimeout(() => {
        setIsProcessing(false);
        setMessages(prev => [...prev, { role: 'ai', text: 'Understood. Contacting the supplier... I have counter-offered with a 12% discount plus priority customs clearance. They are likely to accept within 10 minutes.' }]);
      }, 2000);
    }, 3000);
  };

  return (
    <div className="h-full flex flex-col">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 flex-1">
        
        {/* Voice Interface */}
        <div className="lg:col-span-1 glass-morphism rounded-2xl p-8 border border-sky-900/30 flex flex-col items-center justify-center text-center">
          <div className="relative mb-8">
            <div className={`w-32 h-32 rounded-full flex items-center justify-center border-4 transition-all duration-500 ${isListening ? 'border-sky-400 scale-110 shadow-[0_0_30px_#38bdf8]' : 'border-sky-900 shadow-none'}`}>
              <i className={`fas fa-microphone text-4xl ${isListening ? 'text-sky-400 animate-pulse' : 'text-slate-600'}`}></i>
              {isListening && (
                <div className="absolute inset-0 rounded-full animate-ping bg-sky-400/20"></div>
              )}
            </div>
            {isProcessing && (
                <div className="absolute -bottom-4 left-1/2 -translate-x-1/2">
                   <div className="flex space-x-1">
                      <div className="w-1.5 h-1.5 bg-sky-400 rounded-full animate-bounce" style={{animationDelay: '0s'}}></div>
                      <div className="w-1.5 h-1.5 bg-sky-400 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                      <div className="w-1.5 h-1.5 bg-sky-400 rounded-full animate-bounce" style={{animationDelay: '0.4s'}}></div>
                   </div>
                </div>
            )}
          </div>
          
          <h2 className="text-xl font-orbitron text-sky-100 mb-2">Deal Negotiator</h2>
          <p className="text-slate-400 text-sm mb-8 italic">"Speak your terms, and I'll strike the bargain."</p>
          
          <button 
            onClick={simulateNegotiation}
            className={`w-full py-4 rounded-xl font-bold transition-all ${isListening ? 'bg-rose-500 text-white' : 'bg-sky-500 text-slate-900 hover:bg-sky-400'}`}
          >
            {isListening ? 'Listening...' : 'Hold to Speak'}
          </button>
        </div>

        {/* Negotiation Log */}
        <div className="lg:col-span-2 glass-morphism rounded-2xl p-6 border border-sky-900/30 flex flex-col">
          <div className="flex justify-between items-center mb-4 pb-4 border-b border-sky-900/50">
             <h3 className="text-sm font-orbitron text-sky-400 uppercase tracking-widest">Active Negotiations</h3>
             <span className="text-[10px] bg-sky-500/10 text-sky-400 px-2 py-1 rounded">Channel: Secure_Pigeon_01</span>
          </div>
          
          <div className="flex-1 overflow-y-auto space-y-4 pr-2">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'ai' ? 'justify-start' : 'justify-end'}`}>
                <div className={`max-w-[80%] p-4 rounded-2xl text-sm ${
                  m.role === 'ai' 
                    ? 'bg-sky-900/30 border border-sky-700/50 text-sky-100 rounded-bl-none' 
                    : 'bg-emerald-500/20 border border-emerald-500/40 text-emerald-100 rounded-br-none'
                }`}>
                  <div className="text-[10px] text-sky-400/50 mb-1 uppercase tracking-wider">{m.role === 'ai' ? 'PigeonAI Agent' : 'You'}</div>
                  {m.text}
                </div>
              </div>
            ))}
            {isProcessing && (
               <div className="flex justify-start">
                 <div className="bg-sky-900/30 border border-sky-700/50 p-4 rounded-2xl rounded-bl-none">
                    <div className="w-12 h-4 flex items-center justify-around">
                      <div className="w-1 h-1 bg-sky-400 rounded-full animate-pulse"></div>
                      <div className="w-1 h-1 bg-sky-400 rounded-full animate-pulse delay-75"></div>
                      <div className="w-1 h-1 bg-sky-400 rounded-full animate-pulse delay-150"></div>
                    </div>
                 </div>
               </div>
            )}
          </div>

          <div className="mt-4 pt-4 border-t border-sky-900/50 grid grid-cols-2 gap-4">
             <button className="py-2 bg-emerald-500/20 text-emerald-400 text-xs font-bold rounded hover:bg-emerald-500/30 transition-all">
               <i className="fas fa-check mr-2"></i>CONFIRM DEAL
             </button>
             <button className="py-2 bg-rose-500/20 text-rose-400 text-xs font-bold rounded hover:bg-rose-500/30 transition-all">
               <i className="fas fa-xmark mr-2"></i>REJECT TERMS
             </button>
          </div>
        </div>

      </div>
    </div>
  );
};

export default VoiceNegotiator;

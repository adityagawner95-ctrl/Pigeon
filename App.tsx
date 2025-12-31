
import React, { useState, useEffect } from 'react';
import { ViewType } from './types';
import Dashboard from './components/Dashboard';
import HolographicGlobe from './components/HolographicGlobe';
import VoiceNegotiator from './components/VoiceNegotiator';
import RAGSystem from './components/RAGSystem';
import PigeonAssistant from './components/PigeonAssistant';

const App: React.FC = () => {
  const [activeView, setActiveView] = useState<ViewType>(ViewType.DASHBOARD);
  const [isAssistantExpanded, setIsAssistantExpanded] = useState(false);

  return (
    <div className="min-h-screen relative flex flex-col overflow-hidden">
      {/* Background Ambience */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(14,42,71,0.4)_0%,rgba(5,10,15,1)_100%)]"></div>
        <div className="absolute top-0 left-0 w-full h-full opacity-[0.03] bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
      </div>

      {/* Main Header */}
      <header className="z-20 glass-morphism border-b border-sky-900/50 px-8 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="w-12 h-12 bg-sky-500/20 rounded-full flex items-center justify-center border border-sky-400/30">
            <i className="fas fa-dove text-sky-400 text-2xl"></i>
          </div>
          <div>
            <h1 className="text-xl font-orbitron font-bold tracking-tighter text-sky-100">
              PIGEON<span className="text-sky-400">AI</span> NEXUS
            </h1>
            <p className="text-[10px] text-sky-400/70 uppercase tracking-widest">Global Logistics Intelligence</p>
          </div>
        </div>

        <nav className="hidden md:flex items-center space-x-2">
          <NavButton 
            active={activeView === ViewType.DASHBOARD} 
            onClick={() => setActiveView(ViewType.DASHBOARD)} 
            icon="fa-chart-pie" 
            label="Nexus Core" 
          />
          <NavButton 
            active={activeView === ViewType.GLOBE} 
            onClick={() => setActiveView(ViewType.GLOBE)} 
            icon="fa-globe" 
            label="Holo-Routes" 
          />
          <NavButton 
            active={activeView === ViewType.NEGOTIATOR} 
            onClick={() => setActiveView(ViewType.NEGOTIATOR)} 
            icon="fa-comments-dollar" 
            label="Deal Voice" 
          />
          <NavButton 
            active={activeView === ViewType.RAG_SYSTEM} 
            onClick={() => setActiveView(ViewType.RAG_SYSTEM)} 
            icon="fa-file-invoice-dollar" 
            label="Data Ledger" 
          />
        </nav>

        <div className="flex items-center space-x-4">
          <div className="flex flex-col items-end">
            <span className="text-xs text-sky-400/60">System Status</span>
            <span className="text-xs text-emerald-400 flex items-center">
              <span className="w-2 h-2 bg-emerald-400 rounded-full mr-2 animate-pulse"></span>
              Synchronized
            </span>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 relative z-10 overflow-auto p-6 md:p-8">
        <div className="max-w-7xl mx-auto h-full">
          {activeView === ViewType.DASHBOARD && <Dashboard />}
          {activeView === ViewType.GLOBE && <HolographicGlobe />}
          {activeView === ViewType.NEGOTIATOR && <VoiceNegotiator />}
          {activeView === ViewType.RAG_SYSTEM && <RAGSystem />}
        </div>
      </main>

      {/* Mobile Nav */}
      <div className="md:hidden z-20 glass-morphism border-t border-sky-900/50 flex justify-around p-3">
         <i onClick={() => setActiveView(ViewType.DASHBOARD)} className={`fas fa-chart-pie text-xl ${activeView === ViewType.DASHBOARD ? 'text-sky-400' : 'text-slate-500'}`}></i>
         <i onClick={() => setActiveView(ViewType.GLOBE)} className={`fas fa-globe text-xl ${activeView === ViewType.GLOBE ? 'text-sky-400' : 'text-slate-500'}`}></i>
         <i onClick={() => setActiveView(ViewType.NEGOTIATOR)} className={`fas fa-comments-dollar text-xl ${activeView === ViewType.NEGOTIATOR ? 'text-sky-400' : 'text-slate-500'}`}></i>
         <i onClick={() => setActiveView(ViewType.RAG_SYSTEM)} className={`fas fa-file-invoice-dollar text-xl ${activeView === ViewType.RAG_SYSTEM ? 'text-sky-400' : 'text-slate-500'}`}></i>
      </div>

      {/* Global AI Assistant Overlay (Jarvis-like) */}
      <PigeonAssistant 
        expanded={isAssistantExpanded} 
        onToggle={() => setIsAssistantExpanded(!isAssistantExpanded)} 
      />
    </div>
  );
};

const NavButton: React.FC<{ active: boolean; onClick: () => void; icon: string; label: string }> = ({ active, onClick, icon, label }) => (
  <button 
    onClick={onClick}
    className={`px-4 py-2 rounded-lg transition-all duration-300 flex items-center space-x-2 ${
      active 
        ? 'bg-sky-500/20 text-sky-400 border border-sky-400/30' 
        : 'text-slate-400 hover:text-sky-300 hover:bg-sky-900/20'
    }`}
  >
    <i className={`fas ${icon}`}></i>
    <span className="text-sm font-medium">{label}</span>
  </button>
);

export default App;

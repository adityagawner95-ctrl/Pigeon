
import React, { useState } from 'react';

const RAGSystem: React.FC = () => {
  const [fileAttached, setFileAttached] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);
  const [output, setOutput] = useState<string | null>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFileAttached(true);
      setAnalyzing(true);
      setTimeout(() => {
        setAnalyzing(false);
        setOutput("Analysis Complete: Invoice INV-2024-098 scanned. Vendor 'Nexus Polymers' detected. Total Amount: $12,450.00. Categorized under 'Raw Materials'. Direct email sent to Finance Dept.");
      }, 3000);
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-fadeIn">
      
      {/* File Upload & Extraction */}
      <div className="md:col-span-2 glass-morphism rounded-2xl p-6 border border-sky-900/30">
        <h2 className="text-xl font-orbitron text-sky-100 mb-6 flex items-center">
          <i className="fas fa-file-magnifying-glass mr-3 text-sky-400"></i>
          Cognitive Document Intake
        </h2>
        
        <div className={`border-2 border-dashed rounded-xl p-12 text-center transition-all ${fileAttached ? 'border-sky-400 bg-sky-400/5' : 'border-sky-900/50 hover:border-sky-400/30'}`}>
          <input 
            type="file" 
            id="fileInput" 
            className="hidden" 
            onChange={handleFileUpload}
          />
          <label htmlFor="fileInput" className="cursor-pointer">
            <i className={`fas ${analyzing ? 'fa-spinner fa-spin' : 'fa-cloud-arrow-up'} text-5xl text-sky-400 mb-4`}></i>
            <h3 className="text-sky-100 font-bold mb-2">
              {analyzing ? 'Deep Scanning Documents...' : fileAttached ? 'File Uploaded' : 'Drop Invoices or Manifests Here'}
            </h3>
            <p className="text-slate-400 text-sm">Supports PDF, DOCX, CSV, and High-Res Images</p>
          </label>
        </div>

        {output && (
          <div className="mt-6 p-4 bg-sky-900/20 border border-sky-400/30 rounded-lg animate-slideUp">
             <div className="flex items-center text-sky-400 text-xs font-bold mb-2 uppercase">
                <i className="fas fa-robot mr-2"></i> PigeonAI Insights
             </div>
             <p className="text-slate-200 text-sm leading-relaxed">{output}</p>
             <div className="mt-4 flex space-x-3">
               <button className="text-[10px] bg-sky-500 text-slate-900 px-3 py-1 rounded font-bold uppercase hover:bg-sky-400">
                  <i className="fab fa-whatsapp mr-1"></i> Send to WhatsApp
               </button>
               <button className="text-[10px] bg-slate-700 text-white px-3 py-1 rounded font-bold uppercase hover:bg-slate-600">
                  <i className="fas fa-envelope mr-1"></i> Direct Email
               </button>
             </div>
          </div>
        )}
      </div>

      {/* Expense Management Overview */}
      <div className="glass-morphism rounded-2xl p-6 border border-sky-900/30">
        <h2 className="text-lg font-orbitron text-sky-100 mb-6 flex items-center">
          <i className="fas fa-receipt mr-3 text-amber-400"></i>
          Expense Audit
        </h2>
        <div className="space-y-4">
          <ExpenseItem label="Logistics" amount="$42,300" trend="+4%" />
          <ExpenseItem label="Warehousing" amount="$18,900" trend="-2%" />
          <ExpenseItem label="Raw Materials" amount="$124,500" trend="+12%" />
          <ExpenseItem label="Customs/Tax" amount="$9,200" trend="+0.5%" />
        </div>
        
        <div className="mt-8 pt-6 border-t border-sky-900/50">
          <p className="text-[10px] text-sky-400 uppercase font-bold mb-4 tracking-widest">Efficiency Forecast</p>
          <div className="relative pt-1">
            <div className="flex mb-2 items-center justify-between">
              <div>
                <span className="text-xs font-semibold inline-block py-1 px-2 uppercase rounded-full text-emerald-400 bg-emerald-500/10">
                  Optimization Score
                </span>
              </div>
              <div className="text-right">
                <span className="text-xs font-semibold inline-block text-emerald-400">
                  94%
                </span>
              </div>
            </div>
            <div className="overflow-hidden h-2 mb-4 text-xs flex rounded bg-sky-900">
              <div style={{ width: "94%" }} className="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-emerald-500"></div>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
};

const ExpenseItem: React.FC<{ label: string; amount: string; trend: string }> = ({ label, amount, trend }) => (
  <div className="flex justify-between items-center group">
    <div>
      <p className="text-xs text-slate-400 group-hover:text-sky-300 transition-colors">{label}</p>
      <p className="text-lg font-orbitron text-sky-100">{amount}</p>
    </div>
    <span className={`text-[10px] font-bold ${trend.startsWith('+') ? 'text-rose-400' : 'text-emerald-400'}`}>
      {trend}
    </span>
  </div>
);

export default RAGSystem;

'use client';
import { useState, useEffect, useRef } from 'react';
import { Server, DollarSign, FileCheck, BrainCircuit } from 'lucide-react';
import WorkflowStatus from '../../../components/WorkflowStatus';

export default function RFPProcessPage({ params }: { params: { id: string } }) {
  const [logs, setLogs] = useState<any[]>([]);
  const [currentStep, setCurrentStep] = useState("IDLE");
  const [isComplete, setIsComplete] = useState(false);
  const [matchScore, setMatchScore] = useState(0); 
  
  useEffect(() => {
    const eventSource = new EventSource(`http://localhost:8000/api/rfp/${params.id}/stream`);

    eventSource.onmessage = (event) => {
      const data = JSON.parse(event.data);
      setLogs(prev => [...prev, data]);
      setCurrentStep(data.step);
      if (data.detail && data.detail.includes("92%")) {
        setMatchScore(92);
      }
      
      if (data.step === "COMPLETE") {
        setIsComplete(true);
        eventSource.close();
      }
    };

    return () => eventSource.close();
  }, [params.id]);

  const getStatusColor = (targetStep: string) => {
    if (currentStep === targetStep) return "text-purple-600 animate-pulse";
    if (logs.some(l => l.step === targetStep && !l.active)) return "text-green-500";
    return "text-slate-300";
  };

  const getWorkflowStatus = () => {
    if (isComplete) return 'COMPLETE';
    if (currentStep !== 'IDLE') return 'PROCESSING';
    return 'IDLE';
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 p-8 font-mono">
      {/* Top Bar */}
      <div className="flex justify-between items-center border-b border-slate-700 pb-6 mb-8">
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-2">
             <BrainCircuit className="text-purple-500" /> 
             Agentic Orchestrator
          </h1>
          <p className="text-slate-400 text-sm mt-1">Processing RFP: {params.id}</p>
        </div>
      </div>

      <div className="mb-8">
        <WorkflowStatus 
            status={getWorkflowStatus()} 
            matchScore={matchScore} 
        />
      </div>

      <div className="grid grid-cols-12 gap-8">
        
        {/* Left Col: The Visual Flowchart */}
        <div className="col-span-4 space-y-8 relative">
           {/* Vertical Line */}
           <div className="absolute left-6 top-4 bottom-4 w-0.5 bg-slate-800 z-0"></div>

           {/* Sales Agent Node */}
           <div className={`relative z-10 flex items-center gap-4 p-4 rounded-lg bg-slate-800 border border-slate-700 ${currentStep === 'SALES_AGENT' ? 'border-purple-500 ring-1 ring-purple-500' : ''}`}>
              <div className={`p-2 rounded-full bg-slate-900 border ${getStatusColor('SALES_AGENT')}`}>
                  <FileCheck size={20} />
              </div>
              <div>
                  <h3 className="font-bold text-sm">Sales Agent</h3>
                  <p className="text-xs text-slate-400">RFP Discovery & Scan</p>
              </div>
           </div>

           {/* Main Agent Node */}
           <div className={`relative z-10 flex items-center gap-4 p-4 rounded-lg bg-slate-800 border border-slate-700 ${currentStep === 'MAIN_AGENT' ? 'border-purple-500 ring-1 ring-purple-500' : ''}`}>
              <div className={`p-2 rounded-full bg-slate-900 border ${getStatusColor('MAIN_AGENT')}`}>
                  <BrainCircuit size={20} />
              </div>
              <div>
                  <h3 className="font-bold text-sm">Main Orchestrator</h3>
                  <p className="text-xs text-slate-400">Task Delegation</p>
              </div>
           </div>

           {/* Split Container */}
           <div className="flex gap-4 ml-8">
               {/* Technical */}
               <div className={`flex-1 relative z-10 p-4 rounded-lg bg-slate-800 border border-slate-700 ${currentStep === 'TECHNICAL_AGENT' ? 'border-purple-500 ring-1 ring-purple-500' : ''}`}>
                  <div className={`p-2 w-min mb-2 rounded-full bg-slate-900 border ${getStatusColor('TECHNICAL_AGENT')}`}>
                      <Server size={20} />
                  </div>
                  <h3 className="font-bold text-sm">Technical Agent</h3>
                  <p className="text-xs text-slate-400">SKU Match & Specs</p>
               </div>

               {/* Pricing */}
               <div className={`flex-1 relative z-10 p-4 rounded-lg bg-slate-800 border border-slate-700 ${currentStep === 'PRICING_AGENT' ? 'border-purple-500 ring-1 ring-purple-500' : ''}`}>
                  <div className={`p-2 w-min mb-2 rounded-full bg-slate-900 border ${getStatusColor('PRICING_AGENT')}`}>
                      <DollarSign size={20} />
                  </div>
                  <h3 className="font-bold text-sm">Pricing Agent</h3>
                  <p className="text-xs text-slate-400">Cost Estimation</p>
               </div>
           </div>
        </div>

        {/* Right Col: Live Terminal Log */}
        <div className="col-span-8 bg-black rounded-xl border border-slate-800 p-6 font-mono text-sm shadow-2xl overflow-hidden flex flex-col h-[600px]">
            <div className="flex items-center gap-2 mb-4 text-slate-500 border-b border-slate-800 pb-2">
                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                <div className="w-3 h-3 rounded-full bg-green-500"></div>
                <span className="ml-2">agent_system_logs.log</span>
            </div>
            
            <div className="flex-1 overflow-y-auto space-y-3">
                {logs.map((log, i) => (
                    <div key={i} className="animate-in fade-in slide-in-from-bottom-2 duration-300">
                        <div className="flex items-start gap-3">
                            <span className="text-blue-500 min-w-[120px]">[{log.step}]</span>
                            <div>
                                <span className={log.active ? "text-yellow-300" : "text-green-400"}>
                                    {log.status}
                                </span>
                                <p className="text-slate-500 mt-0.5">{log.detail}</p>
                            </div>
                        </div>
                    </div>
                ))}
                
                {isComplete && (
                    <div className="mt-8 p-4 border border-green-500/30 bg-green-500/10 rounded text-green-400">
                        <h4 className="font-bold mb-2">Success: Bid Package Generated</h4>
                        <ul className="list-disc ml-4 space-y-1 text-slate-300">
                            <li>Technical Spec Sheet (PDF)</li>
                            <li>Pricing Model (XLSX)</li>
                            <li>Final Proposal Draft (DOCX)</li>
                        </ul>
                        <button className="mt-4 bg-green-600 text-black font-bold px-4 py-2 rounded hover:bg-green-500 transition-colors">
                            Download Bid Package
                        </button>
                    </div>
                )}
                {/* Auto-scroll anchor */}
                <div ref={(el) => { el?.scrollIntoView({ behavior: "smooth" }); }} />
            </div>
        </div>
      </div>
    </div>
  );
}
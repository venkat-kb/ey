'use client';
import { Settings, Sliders, Shield, Cpu, Zap } from 'lucide-react';

export default function SettingsPage() {
  return (
    <div className="p-8 max-w-4xl mx-auto font-sans text-slate-900">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900 flex items-center gap-3">
          <Settings className="text-purple-600" /> System Configuration
        </h1>
        <p className="text-slate-500 mt-2">Adjust agent parameters, model selection, and automation thresholds.</p>
      </div>

      {/* Model Selection */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden mb-6">
        <div className="p-6 border-b border-slate-100 bg-slate-50/50">
            <h2 className="text-lg font-bold flex items-center gap-2"><Cpu size={20} /> LLM Model Selection</h2>
            <p className="text-sm text-slate-500">Choose the underlying intelligence for the Orchestrator.</p>
        </div>
        <div className="p-6 space-y-4">
            <div className="flex items-center justify-between p-4 border border-purple-200 bg-purple-50 rounded-lg cursor-pointer">
                <div className="flex items-center gap-4">
                    <div className="w-4 h-4 rounded-full border-4 border-purple-600 bg-white"></div>
                    <div>
                        <p className="font-bold text-slate-900">Llama 3 (70B) - Fine Tuned</p>
                        <p className="text-xs text-slate-500">Optimized for Technical Specs & Pricing (Low Latency)</p>
                    </div>
                </div>
                <span className="text-xs font-bold bg-purple-200 text-purple-800 px-2 py-1 rounded">Active</span>
            </div>
            <div className="flex items-center justify-between p-4 border border-slate-200 rounded-lg opacity-60 cursor-not-allowed">
                <div className="flex items-center gap-4">
                    <div className="w-4 h-4 rounded-full border border-slate-400 bg-white"></div>
                    <div>
                        <p className="font-bold text-slate-900">GPT-4 Turbo</p>
                        <p className="text-xs text-slate-500">General Purpose (Higher Cost)</p>
                    </div>
                </div>
            </div>
        </div>
      </div>

      {/* Automation Thresholds */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden mb-6">
        <div className="p-6 border-b border-slate-100 bg-slate-50/50">
            <h2 className="text-lg font-bold flex items-center gap-2"><Sliders size={20} /> Automation Thresholds</h2>
            <p className="text-sm text-slate-500">Set the confidence levels required for autonomous actions.</p>
        </div>
        <div className="p-6 space-y-8">
            {/* Slider 1 */}
            <div>
                <div className="flex justify-between mb-2">
                    <label className="font-medium text-sm text-slate-700">Minimum SKU Match Score</label>
                    <span className="font-bold text-purple-600">90%</span>
                </div>
                <input type="range" className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-purple-600" min="0" max="100" defaultValue="90" />
                <p className="text-xs text-slate-400 mt-2">If AI confidence is below 90%, the Technical Agent will request human review.</p>
            </div>

            {/* Slider 2 */}
            <div>
                <div className="flex justify-between mb-2">
                    <label className="font-medium text-sm text-slate-700">Max Autonomous Bid Value</label>
                    <span className="font-bold text-purple-600">$500,000</span>
                </div>
                <input type="range" className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-purple-600" min="0" max="1000000" defaultValue="500000" />
                 <p className="text-xs text-slate-400 mt-2">Bids exceeding this value require VP approval.</p>
            </div>
        </div>
      </div>

       {/* Safety */}
       <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-100 bg-slate-50/50">
            <h2 className="text-lg font-bold flex items-center gap-2"><Shield size={20} /> Guardrails & Safety</h2>
        </div>
        <div className="p-6">
            <div className="flex items-center justify-between">
                <div>
                    <p className="font-medium text-slate-900">Hallucination Detection</p>
                    <p className="text-xs text-slate-500">Double-check SKU codes against SAP database.</p>
                </div>
                <div className="w-12 h-6 bg-green-500 rounded-full relative cursor-pointer">
                    <div className="w-4 h-4 bg-white rounded-full absolute right-1 top-1 shadow-sm"></div>
                </div>
            </div>
        </div>
       </div>

    </div>
  );
}
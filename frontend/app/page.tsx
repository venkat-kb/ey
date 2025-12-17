'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowRight, FileText, CheckCircle, Clock } from 'lucide-react';

export default function Dashboard() {
  const [rfps, setRfps] = useState<any[]>([]);

  useEffect(() => {
    fetch('http://localhost:8000/api/rfps')
      .then(res => res.json())
      .then(data => setRfps(data))
      .catch(err => console.error("Ensure backend is running on port 8000"));
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 px-8 py-4 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-purple-600 rounded-lg flex items-center justify-center text-white font-bold">EY</div>
          <h1 className="text-xl font-bold tracking-tight">Agentic RFP System</h1>
        </div>
        <div className="text-sm text-slate-500">Asian Paints / FMCG Pilot</div>
      </header>

      <main className="p-8 max-w-7xl mx-auto">
        <div className="flex justify-between items-end mb-6">
          <div>
            <h2 className="text-3xl font-bold text-slate-900">Incoming Tenders</h2>
            <p className="text-slate-500 mt-1">Sales Agent has identified {rfps.length} new opportunities.</p>
          </div>
        </div>

        {/* RFP Grid */}
        <div className="grid grid-cols-1 gap-4">
          {rfps.map((rfp) => (
            <div key={rfp.id} className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-all flex justify-between items-center">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <span className="bg-blue-100 text-blue-700 text-xs px-2 py-1 rounded-full font-medium">{rfp.id}</span>
                  <span className="text-slate-400 text-sm flex items-center gap-1"><Clock size={14}/> Due: {rfp.dueDate}</span>
                </div>
                <h3 className="text-lg font-semibold">{rfp.title}</h3>
                <p className="text-slate-500 text-sm">{rfp.client} • Est. Value: {rfp.value}</p>
              </div>
              
              <Link href={`/rfp/${rfp.id}`}>
                <button className="flex items-center gap-2 bg-slate-900 text-white px-5 py-2.5 rounded-lg font-medium hover:bg-purple-600 transition-colors">
                   Start Auto-Response <ArrowRight size={16} />
                </button>
              </Link>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
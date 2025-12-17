'use client';
import { History, TrendingUp, CheckCircle, XCircle, Clock, FileText, ChevronRight } from 'lucide-react';

export default function BidHistoryPage() {
  const history = [
    {
      id: "BID-2024-892",
      client: "Delhi Metro Rail Corp",
      project: "Phase 4 Tunnel Waterproofing",
      date: "Oct 12, 2024",
      amount: "$1.4M",
      status: "WON",
      agent_score: "98%"
    },
    {
      id: "BID-2024-855",
      client: "Tata Projects Ltd",
      project: "Residential Complex - Ext. Coatings",
      date: "Sep 28, 2024",
      amount: "$650k",
      status: "LOST",
      agent_score: "72%"
    },
    {
      id: "BID-2024-701",
      client: "NHAI",
      project: "Expressway Guardrail Painting",
      date: "Sep 15, 2024",
      amount: "$2.1M",
      status: "WON",
      agent_score: "94%"
    },
    {
      id: "BID-2024-688",
      client: "Larsen & Toubro",
      project: "Airport Terminal 3 Renovation",
      date: "Aug 30, 2024",
      amount: "$3.2M",
      status: "PENDING",
      agent_score: "88%"
    }
  ];

  return (
    <div className="p-8 max-w-7xl mx-auto font-sans text-slate-900">
      {/* Header Stats */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900 flex items-center gap-3">
          <History className="text-purple-600" /> Bid History Log
        </h1>
        <p className="text-slate-500 mt-2">Archive of all autonomous and semi-autonomous submissions.</p>
      </div>

      <div className="grid grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <p className="text-sm font-semibold text-slate-400 uppercase">Win Rate (YTD)</p>
          <div className="flex items-end gap-2">
             <h2 className="text-4xl font-bold text-slate-900">34%</h2>
             <span className="text-green-600 text-sm font-bold mb-1 flex items-center">
               <TrendingUp size={16} className="mr-1"/> +12%
             </span>
          </div>
          <p className="text-xs text-slate-400 mt-2">vs. Manual Process (22%)</p>
        </div>
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <p className="text-sm font-semibold text-slate-400 uppercase">Total Revenue Won</p>
          <h2 className="text-4xl font-bold text-slate-900">$8.4M</h2>
          <p className="text-xs text-slate-400 mt-2">Fiscal Year 2024-25</p>
        </div>
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
           <p className="text-sm font-semibold text-slate-400 uppercase">Avg. Response Time</p>
          <h2 className="text-4xl font-bold text-slate-900">4h 15m</h2>
          <p className="text-xs text-slate-400 mt-2">Down from 3.5 Days</p>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-slate-50 border-b border-slate-200">
            <tr>
              <th className="px-6 py-4 font-semibold text-slate-600 text-sm">Bid ID</th>
              <th className="px-6 py-4 font-semibold text-slate-600 text-sm">Client & Project</th>
              <th className="px-6 py-4 font-semibold text-slate-600 text-sm">Date</th>
              <th className="px-6 py-4 font-semibold text-slate-600 text-sm">Value</th>
              <th className="px-6 py-4 font-semibold text-slate-600 text-sm">AI Confidence</th>
              <th className="px-6 py-4 font-semibold text-slate-600 text-sm">Status</th>
              <th className="px-6 py-4 font-semibold text-slate-600 text-sm"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {history.map((bid) => (
              <tr key={bid.id} className="hover:bg-slate-50 transition-colors group cursor-pointer">
                <td className="px-6 py-4 font-mono text-sm text-slate-500">{bid.id}</td>
                <td className="px-6 py-4">
                  <div className="font-semibold text-slate-900">{bid.client}</div>
                  <div className="text-xs text-slate-500">{bid.project}</div>
                </td>
                <td className="px-6 py-4 text-sm text-slate-600">{bid.date}</td>
                <td className="px-6 py-4 font-medium text-slate-900">{bid.amount}</td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <div className="w-16 bg-slate-200 h-1.5 rounded-full overflow-hidden">
                      <div className="bg-purple-600 h-full" style={{width: bid.agent_score}}></div>
                    </div>
                    <span className="text-xs font-medium">{bid.agent_score}</span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  {bid.status === 'WON' && <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">Won</span>}
                  {bid.status === 'LOST' && <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">Lost</span>}
                  {bid.status === 'PENDING' && <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">Pending</span>}
                </td>
                <td className="px-6 py-4 text-right">
                    <ChevronRight className="text-slate-300 group-hover:text-purple-600" size={20} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        </div>
    </div>
  );
}
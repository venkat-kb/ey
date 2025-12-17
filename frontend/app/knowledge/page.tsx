'use client';
import { Database, Search, FileText, Upload, RefreshCw, Server } from 'lucide-react';

export default function KnowledgeBasePage() {
  const documents = [
    { name: "AsianPaints_Industrial_Master_Catalog_2024.pdf", type: "Technical Spec", size: "12.4 MB", status: "Indexed" },
    { name: "Global_Raw_Material_Indices_Q3.csv", type: "Pricing Data", size: "2.1 MB", status: "Indexed" },
    { name: "NHAI_Compliance_Standards_v4.pdf", type: "Regulatory", size: "4.5 MB", status: "Indexed" },
    { name: "Competitor_Benchmarking_Report_2025.pdf", type: "Market Intel", size: "8.2 MB", status: "Processing..." },
    { name: "ISO_12944_Corrosion_Protection.pdf", type: "Standard", size: "1.1 MB", status: "Indexed" },
    { name: "Internal_SKU_Inventory_Dump.json", type: "Inventory", size: "450 KB", status: "Indexed" },
  ];

  return (
    <div className="p-8 max-w-7xl mx-auto font-sans text-slate-900">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 flex items-center gap-3">
            <Database className="text-purple-600" /> Knowledge Graph
          </h1>
          <p className="text-slate-500 mt-2">Manage the vector embeddings used by the Technical & Pricing Agents.</p>
        </div>
        <button className="bg-slate-900 hover:bg-slate-800 text-white px-5 py-2.5 rounded-lg font-medium flex items-center gap-2 transition-colors">
          <Upload size={18} /> Upload New Source
        </button>
      </div>

      {/* Search Bar */}
      <div className="relative mb-8">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
        <input 
          type="text" 
          placeholder="Search indexed documents or embeddings..." 
          className="w-full pl-12 pr-4 py-4 rounded-xl border border-slate-200 shadow-sm focus:outline-none focus:ring-2 focus:ring-purple-500 text-slate-700"
        />
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-4 gap-4 mb-8">
         <div className="p-4 bg-slate-50 rounded-lg border border-slate-200">
            <p className="text-xs font-bold text-slate-400 uppercase">Total Vectors</p>
            <p className="text-2xl font-bold text-slate-900">14,205</p>
         </div>
         <div className="p-4 bg-slate-50 rounded-lg border border-slate-200">
            <p className="text-xs font-bold text-slate-400 uppercase">Storage Used</p>
            <p className="text-2xl font-bold text-slate-900">482 MB</p>
         </div>
         <div className="p-4 bg-slate-50 rounded-lg border border-slate-200">
            <p className="text-xs font-bold text-slate-400 uppercase">Last Sync</p>
            <p className="text-2xl font-bold text-slate-900">12m ago</p>
         </div>
         <div className="p-4 bg-green-50 rounded-lg border border-green-200">
            <p className="text-xs font-bold text-green-600 uppercase">System Status</p>
            <p className="text-2xl font-bold text-green-700 flex items-center gap-2">
                <Server size={20} /> Online
            </p>
         </div>
      </div>

      {/* Document Grid */}
      <h3 className="font-bold text-slate-700 mb-4">Active Data Sources</h3>
      <div className="grid grid-cols-3 gap-6">
        {documents.map((doc, idx) => (
          <div key={idx} className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow group">
            <div className="flex items-start justify-between mb-4">
              <div className="p-3 bg-blue-50 text-blue-600 rounded-lg group-hover:bg-blue-600 group-hover:text-white transition-colors">
                <FileText size={24} />
              </div>
              <span className={`text-xs px-2 py-1 rounded-full font-medium ${doc.status === 'Indexed' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                {doc.status}
              </span>
            </div>
            <h4 className="font-semibold text-slate-900 text-sm truncate" title={doc.name}>{doc.name}</h4>
            <div className="flex justify-between items-center mt-4 text-xs text-slate-500">
              <span>{doc.type}</span>
              <span>{doc.size}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
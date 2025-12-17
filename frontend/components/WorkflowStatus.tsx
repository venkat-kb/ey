import { Clock, TrendingUp, CheckCircle2,} from 'lucide-react';

interface WorkflowStatusProps {
  status: 'IDLE' | 'PROCESSING' | 'REVIEW' | 'COMPLETE';
  matchScore?: number;
}

export default function WorkflowStatus({ status, matchScore = 0 }: WorkflowStatusProps) {
  
  // Dynamic styles based on status
  const getStatusConfig = () => {
    switch (status) {
      case 'PROCESSING':
        return { color: 'text-blue-500', bg: 'bg-blue-500/10', border: 'border-blue-500/20', label: 'Agents Active' };
      case 'COMPLETE':
        return { color: 'text-green-500', bg: 'bg-green-500/10', border: 'border-green-500/20', label: 'Ready for Submission' };
      case 'REVIEW':
        return { color: 'text-yellow-500', bg: 'bg-yellow-500/10', border: 'border-yellow-500/20', label: 'Human Review Needed' };
      default:
        return { color: 'text-slate-500', bg: 'bg-slate-500/10', border: 'border-slate-500/20', label: 'Pending Start' };
    }
  };

  const config = getStatusConfig();

  return (
    <div className="grid grid-cols-4 gap-4 w-full mb-6">
      {/* Current State Card */}
      <div className={`p-4 rounded-xl border ${config.border} ${config.bg} flex items-center justify-between`}>
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider opacity-70">Current Status</p>
          <p className={`text-lg font-bold ${config.color}`}>{config.label}</p>
        </div>
        {status === 'PROCESSING' ? (
          <div className="w-3 h-3 rounded-full bg-blue-500 animate-ping" />
        ) : (
          <CheckCircle2 className={config.color} />
        )}
      </div>

      {/* AI Confidence Score (Mocked based on 'Spec-Match %' in PDF) */}
      <div className="p-4 rounded-xl border border-slate-700 bg-slate-800">
        <div className="flex justify-between items-start">
          <div>
            <p className="text-xs text-slate-400 uppercase tracking-wider">AI Confidence</p>
            <p className="text-2xl font-bold text-white mt-1">{matchScore}%</p>
          </div>
          <TrendingUp size={20} className="text-green-400" />
        </div>
        <div className="w-full bg-slate-700 h-1.5 mt-3 rounded-full overflow-hidden">
          <div 
            className="bg-green-400 h-full rounded-full transition-all duration-1000" 
            style={{ width: `${matchScore}%` }}
          />
        </div>
      </div>

      {/* Est. Time Saved (Metric from PDF: 'Reduce response time') */}
      <div className="p-4 rounded-xl border border-slate-700 bg-slate-800">
        <div className="flex justify-between items-start">
          <div>
            <p className="text-xs text-slate-400 uppercase tracking-wider">Time Saved</p>
            <p className="text-2xl font-bold text-white mt-1">~4.5 hrs</p>
          </div>
          <Clock size={20} className="text-purple-400" />
        </div>
        <p className="text-xs text-slate-500 mt-2">vs. Manual Process</p>
      </div>

      {/* Validation Status */}
      <div className="p-4 rounded-xl border border-slate-700 bg-slate-800">
         <div className="flex justify-between items-start">
          <div>
            <p className="text-xs text-slate-400 uppercase tracking-wider">Validation</p>
            <p className="text-lg font-bold text-white mt-1">Tier 1 Pass</p>
          </div>
          <CheckCircle2 size={20} className="text-blue-400" />
        </div>
        <p className="text-xs text-slate-500 mt-2">Critical Params Matched</p>
      </div>
    </div>
  );
}
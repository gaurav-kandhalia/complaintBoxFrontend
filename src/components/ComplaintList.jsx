import { AnimatePresence } from 'framer-motion';
import ComplaintCard from './CompalaintCard';

function ComplaintList({ complaints, loading, onRefresh, onToggleStatus, onDelete }) {
  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <span className="text-sm text-slate-400">
          {complaints.length} {complaints.length === 1 ? 'complaint' : 'complaints'}
        </span>
        <button
          onClick={onRefresh}
          className="rounded-lg border border-slate-700 bg-slate-900 px-3.5 py-1.5 text-sm font-medium text-slate-200 hover:border-cyan-500/50 hover:text-white transition-colors cursor-pointer"
        >
          {loading ? 'Refreshing...' : 'Refresh List'}
        </button>
      </div>

      {complaints.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-800 bg-slate-900/40 p-8 text-center text-sm text-slate-500">
          No complaints received yet.
        </div>
      ) : (
        <div className="space-y-3">
          <AnimatePresence>
            {complaints.map((c) => (
              <ComplaintCard
                key={c._id}
                complaint={c}
                onToggleStatus={onToggleStatus}
                onDelete={onDelete}
              />
            ))}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}

export default ComplaintList;
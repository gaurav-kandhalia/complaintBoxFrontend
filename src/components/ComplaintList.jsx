import ComplaintCard from './CompalaintCard';

function ComplaintList({ complaints, loading, onRefresh, onToggleStatus, onDelete }) {
  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <span className="text-sm text-slate-500">
          {complaints.length} {complaints.length === 1 ? 'complaint' : 'complaints'}
        </span>
        <button
          onClick={onRefresh}
          className="rounded-lg border border-slate-300 bg-white px-3.5 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
        >
          {loading ? 'Refreshing...' : 'Refresh List'}
        </button>
      </div>

      {complaints.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-8 text-center text-sm text-slate-500">
          No complaints received yet.
        </div>
      ) : (
        <div className="space-y-3">
          {complaints.map((c) => (
            <ComplaintCard
              key={c._id}
              complaint={c}
              onToggleStatus={onToggleStatus}
              onDelete={onDelete}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default ComplaintList;
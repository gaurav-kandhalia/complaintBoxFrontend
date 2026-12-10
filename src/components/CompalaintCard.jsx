import { motion } from 'framer-motion';

function ComplaintCard({ complaint, onToggleStatus, onDelete }) {
  const isResolved = complaint.status === 'Resolved';
  const floorLabel =
    complaint.floor === 0
      ? 'Ground Floor (0)'
      : complaint.floor !== undefined
      ? `Floor ${complaint.floor}`
      : complaint.floorName || 'N/A';

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      whileHover={{ y: -2 }}
      className="rounded-xl border border-slate-800 bg-slate-900/70 p-5 backdrop-blur-md shadow-lg"
    >
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-800 pb-3">
        <div>
          <h4 className="text-base font-semibold text-white">
            Class {complaint.className}
            {complaint.section ? ` — ${complaint.section} Section` : ''}
          </h4>
          <p className="text-xs font-medium text-cyan-400/80 mt-0.5">
            {floorLabel}
          </p>
        </div>

        <span
          className={`rounded-full px-3 py-1 text-xs font-semibold border ${
            isResolved
              ? 'bg-emerald-500/10 text-emerald-300 border-emerald-500/30'
              : 'bg-amber-500/10 text-amber-300 border-amber-500/30'
          }`}
        >
          {complaint.status || 'Pending'}
        </span>
      </div>

      <div className="mt-3">
        <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
          Complaint Details
        </span>
        <p className="mt-1 whitespace-pre-wrap text-sm leading-relaxed text-slate-300">
          {complaint.complaint || complaint.description || 'No description provided.'}
        </p>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-800 pt-3">
        <span className="text-xs text-slate-500">
          Submitted: {new Date(complaint.createdAt).toLocaleString()}
        </span>

        <div className="flex gap-2">
          <button
            onClick={() => onToggleStatus(complaint._id, complaint.status)}
            className="rounded-lg border border-slate-700 bg-slate-800 px-3 py-1.5 text-xs font-medium text-slate-200 hover:border-cyan-500/50 hover:text-white transition-colors cursor-pointer"
          >
            Mark as {isResolved ? 'Pending' : 'Resolved'}
          </button>
          <button
            onClick={() => onDelete(complaint._id)}
            className="rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-1.5 text-xs font-medium text-red-400 hover:bg-red-500/20 transition-colors cursor-pointer"
          >
            Delete
          </button>
        </div>
      </div>
    </motion.div>
  );
}

export default ComplaintCard;
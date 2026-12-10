function ComplaintCard({ complaint, onToggleStatus, onDelete }) {
  const isResolved = complaint.status === 'Resolved';
  const floorLabel =
    complaint.floor === 0 ? 'Ground Floor (0)' : `Floor ${complaint.floor}`;

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      {/* Header: Class, Section, Floor & Status */}
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-3">
        <div>
          <h4 className="text-base font-semibold text-slate-900">
            Class {complaint.className} — {complaint.section} Section
          </h4>
          <p className="text-xs font-medium text-slate-500 mt-0.5">
            {floorLabel} • ID: {complaint._id}
          </p>
        </div>

        <span
          className={`rounded-full px-3 py-1 text-xs font-semibold ${
            isResolved
              ? 'bg-emerald-100 text-emerald-800'
              : 'bg-amber-100 text-amber-800'
          }`}
        >
          {complaint.status}
        </span>
      </div>

      {/* Full Complaint Description */}
      <div className="mt-3">
        <span className="text-xs font-semibold uppercase tracking-wide text-slate-400">
          Complaint Details
        </span>
        <p className="mt-1 whitespace-pre-wrap text-sm leading-relaxed text-slate-800">
          {complaint.complaint}
        </p>
      </div>

      {/* Footer: Timestamps & Actions */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-3">
        <div className="text-xs text-slate-400 space-y-0.5">
          <p>Submitted: {new Date(complaint.createdAt).toLocaleString()}</p>
          {complaint.updatedAt && complaint.updatedAt !== complaint.createdAt && (
            <p>Updated: {new Date(complaint.updatedAt).toLocaleString()}</p>
          )}
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => onToggleStatus(complaint._id, complaint.status)}
            className="rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
          >
            Mark as {isResolved ? 'Pending' : 'Resolved'}
          </button>
          <button
            onClick={() => onDelete(complaint._id)}
            className="rounded-md border border-red-200 bg-red-50 px-3 py-1.5 text-xs font-medium text-red-600 hover:bg-red-100 transition-colors cursor-pointer"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}

export default ComplaintCard;
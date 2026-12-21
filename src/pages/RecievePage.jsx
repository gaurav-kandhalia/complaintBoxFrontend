import { useState, useEffect, useCallback } from 'react';
import ComplaintList from '../components/ComplaintList';
import {
  getAllComplaints,
  updateComplaintStatus,
  deleteComplaint,
} from '../service/complaint.service';

function ReceivePage() {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(false);

  // Filter & Search States
  const [statusFilter, setStatusFilter] = useState('all'); // 'all' | 'Pending' | 'Resolved'
  const [floorFilter, setFloorFilter] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  const loadComplaints = useCallback(async () => {
    setLoading(true);
    try {
      const data = await getAllComplaints({
        status: statusFilter,
        floor: floorFilter,
        search: searchQuery,
      });
      if (data.success) setComplaints(data.data);
    } catch (err) {
      console.error('Failed to load complaints:', err);
    } finally {
      setLoading(false);
    }
  }, [statusFilter, floorFilter, searchQuery]);

  // Debounce API calls when typing in search box
  useEffect(() => {
    const timer = setTimeout(() => {
      loadComplaints();
    }, 250);

    return () => clearTimeout(timer);
  }, [loadComplaints]);

  const handleToggleStatus = async (id, currentStatus) => {
    const nextStatus = currentStatus === 'Pending' ? 'Resolved' : 'Pending';
    try {
      const data = await updateComplaintStatus(id, nextStatus);
      if (data.success) {
        if (statusFilter !== 'all' && data.data.status !== statusFilter) {
          setComplaints((prev) => prev.filter((c) => c._id !== id));
        } else {
          setComplaints((prev) =>
            prev.map((c) => (c._id === id ? data.data : c))
          );
        }
      }
    } catch (err) {
      console.error('Failed to update status:', err);
    }
  };

  const handleDelete = async (id) => {
    try {
      const data = await deleteComplaint(id);
      if (data.success) {
        setComplaints((prev) => prev.filter((c) => c._id !== id));
      }
    } catch (err) {
      console.error('Failed to delete complaint:', err);
    }
  };

  const handleResetFilters = () => {
    setStatusFilter('all');
    setFloorFilter('');
    setSearchQuery('');
  };

  const hasActiveFilters =
    statusFilter !== 'all' || floorFilter !== '' || searchQuery !== '';

  return (
    <div className="space-y-5">
      {/* Section Header */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="text-lg font-semibold text-slate-100">
            Received Complaints <span className="text-sky-400">(Computer 1)</span>
          </h3>
          <p className="text-xs text-slate-400">
            Filter complaints by class, section, floor, or resolution status
          </p>
        </div>

        {hasActiveFilters && (
          <button
            type="button"
            onClick={handleResetFilters}
            className="rounded-lg border border-sky-500/30 bg-sky-500/10 px-3 py-1.5 text-xs font-medium text-sky-400 transition-colors hover:bg-sky-500/20 cursor-pointer"
          >
            Reset Filters
          </button>
        )}
      </div>

      {/* Dark Glass Filter & Search Bar */}
      <div className="grid grid-cols-1 gap-3 rounded-2xl border border-slate-800/90 bg-slate-900/60 p-4 shadow-lg backdrop-blur-xl sm:grid-cols-3">
        {/* Search by Class Name or Section */}
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search class or section (e.g., LKG, Rose)..."
          className="rounded-xl border border-slate-800 bg-slate-950/80 px-3.5 py-2 text-sm text-slate-100 placeholder-slate-500 transition-colors focus:border-sky-500 focus:outline-none"
        />

        {/* Filter by Floor */}
        <select
          value={floorFilter}
          onChange={(e) => setFloorFilter(e.target.value)}
          className="rounded-xl border border-slate-800 bg-slate-950/80 px-3.5 py-2 text-sm text-slate-100 transition-colors focus:border-sky-500 focus:outline-none"
        >
          <option value="" className="bg-slate-950 text-slate-100">
            All Floors
          </option>
          <option value="Ground" className="bg-slate-950 text-slate-100">
            Ground Floor
          </option>
          <option value="1" className="bg-slate-950 text-slate-100">
            Floor 1
          </option>
          <option value="2" className="bg-slate-950 text-slate-100">
            Floor 2
          </option>
          <option value="3" className="bg-slate-950 text-slate-100">
            Floor 3
          </option>
        </select>

        {/* Filter by Status: All / Pending / Resolved */}
        <div className="flex rounded-xl border border-slate-800 bg-slate-950/80 p-1">
          {[
            { label: 'All', value: 'all' },
            { label: 'Pending', value: 'Pending' },
            { label: 'Solved', value: 'Resolved' },
          ].map((tab) => (
            <button
              key={tab.value}
              type="button"
              onClick={() => setStatusFilter(tab.value)}
              className={`flex-1 rounded-lg py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                statusFilter === tab.value
                  ? 'bg-sky-500 text-slate-950 shadow-sm shadow-sky-500/25'
                  : 'text-slate-400 hover:text-slate-100'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <ComplaintList
        complaints={complaints}
        loading={loading}
        onRefresh={loadComplaints}
        onToggleStatus={handleToggleStatus}
        onDelete={handleDelete}
      />
    </div>
  );
}

export default ReceivePage;
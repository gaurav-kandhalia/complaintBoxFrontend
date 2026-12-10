import { useState } from 'react';
import { motion } from 'framer-motion';
import { createComplaint } from '../service/complaint.service';

const CLASSES = [
  'Nursery', 'LKG', 'UKG',
  '1st', '2nd', '3rd', '4th', '5th',
  '6th', '7th', '8th', '9th', '10th',
];

const SECTIONS = ['Rose', 'Yellow', 'Voilet', 'Green', 'Blue', 'Red'];

const FLOORS = [
  { label: 'Ground Floor (0)', value: 0 },
  { label: '1st Floor (1)', value: 1 },
  { label: '2nd Floor (2)', value: 2 },
  { label: '3rd Floor (3)', value: 3 },
];

function ComplaintForm() {
  const [formData, setFormData] = useState({
    className: '',
    section: '',
    floor: '',
    complaint: '',
  });
  const [status, setStatus] = useState({ message: '', type: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ message: 'Sending...', type: 'info' });
    try {
      const payload = {
        ...formData,
        floor: Number(formData.floor),
      };
      const data = await createComplaint(payload);
      if (data.success) {
        setStatus({ message: 'Complaint submitted successfully!', type: 'success' });
        setFormData({ className: '', section: '', floor: '', complaint: '' });
      }
    } catch (err) {
      const errorMsg = err.response?.data?.message || 'Cannot reach server on Computer 1.';
      setStatus({ message: errorMsg, type: 'error' });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div>
          <label className="block text-xs font-medium uppercase tracking-wider text-slate-400 mb-1.5">
            Class
          </label>
          <select
            value={formData.className}
            onChange={(e) => setFormData({ ...formData, className: e.target.value })}
            required
            className="w-full rounded-xl border border-slate-700 bg-slate-950/80 px-3 py-2.5 text-sm text-slate-100 focus:border-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/20"
          >
            <option value="">Select Class</option>
            {CLASSES.map((cls) => (
              <option key={cls} value={cls}>
                {cls}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-medium uppercase tracking-wider text-slate-400 mb-1.5">
            Section
          </label>
          <select
            value={formData.section}
            onChange={(e) => setFormData({ ...formData, section: e.target.value })}
            required
            className="w-full rounded-xl border border-slate-700 bg-slate-950/80 px-3 py-2.5 text-sm text-slate-100 focus:border-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/20"
          >
            <option value="">Select Section</option>
            {SECTIONS.map((sec) => (
              <option key={sec} value={sec}>
                {sec}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-medium uppercase tracking-wider text-slate-400 mb-1.5">
            Floor
          </label>
          <select
            value={formData.floor}
            onChange={(e) => setFormData({ ...formData, floor: e.target.value })}
            required
            className="w-full rounded-xl border border-slate-700 bg-slate-950/80 px-3 py-2.5 text-sm text-slate-100 focus:border-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/20"
          >
            <option value="">Select Floor</option>
            {FLOORS.map((f) => (
              <option key={f.value} value={f.value}>
                {f.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label className="block text-xs font-medium uppercase tracking-wider text-slate-400 mb-1.5">
          Complaint Details
        </label>
        <textarea
          placeholder="Describe the issue..."
          rows="4"
          value={formData.complaint}
          onChange={(e) => setFormData({ ...formData, complaint: e.target.value })}
          required
          className="w-full rounded-xl border border-slate-700 bg-slate-950/80 px-3.5 py-2.5 text-sm text-slate-100 placeholder-slate-500 focus:border-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/20"
        />
      </div>

      <motion.button
        whileHover={{ scale: 1.01 }}
        whileTap={{ scale: 0.98 }}
        type="submit"
        className="w-full rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-cyan-500/20 hover:shadow-cyan-500/35 transition-shadow cursor-pointer"
      >
        Submit Complaint
      </motion.button>

      {status.message && (
        <motion.p
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          className={`rounded-xl px-4 py-3 text-sm font-medium border ${
            status.type === 'success'
              ? 'bg-emerald-500/10 text-emerald-300 border-emerald-500/30'
              : status.type === 'error'
              ? 'bg-red-500/10 text-red-300 border-red-500/30'
              : 'bg-slate-800 text-slate-300 border-slate-700'
          }`}
        >
          {status.message}
        </motion.p>
      )}
    </form>
  );
}

export default ComplaintForm;
import { useState } from 'react';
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
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            Class
          </label>
          <select
            value={formData.className}
            onChange={(e) => setFormData({ ...formData, className: e.target.value })}
            required
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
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
          <label className="block text-sm font-medium text-slate-700 mb-1">
            Section
          </label>
          <select
            value={formData.section}
            onChange={(e) => setFormData({ ...formData, section: e.target.value })}
            required
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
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
          <label className="block text-sm font-medium text-slate-700 mb-1">
            Floor
          </label>
          <select
            value={formData.floor}
            onChange={(e) => setFormData({ ...formData, floor: e.target.value })}
            required
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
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
        <label className="block text-sm font-medium text-slate-700 mb-1">
          Complaint
        </label>
        <textarea
          placeholder="Describe the issue..."
          rows="4"
          value={formData.complaint}
          onChange={(e) => setFormData({ ...formData, complaint: e.target.value })}
          required
          className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
        />
      </div>

      <button
        type="submit"
        className="w-full rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 active:bg-blue-800 transition-colors cursor-pointer"
      >
        Submit Complaint
      </button>

      {status.message && (
        <p
          className={`rounded-lg px-3.5 py-2.5 text-sm font-medium ${
            status.type === 'success'
              ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
              : status.type === 'error'
              ? 'bg-red-50 text-red-700 border border-red-200'
              : 'bg-slate-100 text-slate-700'
          }`}
        >
          {status.message}
        </p>
      )}
    </form>
  );
}

export default ComplaintForm;
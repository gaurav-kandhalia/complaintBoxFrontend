import { useState, useEffect } from 'react';
import ComplaintList from '../components/ComplaintList';
import {
  getAllComplaints,
  updateComplaintStatus,
  deleteComplaint,
} from '../service/complaint.service';

function ReceivePage() {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(false);

  const loadComplaints = async () => {
    setLoading(true);
    try {
      const data = await getAllComplaints();
      if (data.success) setComplaints(data.data);
    } catch (err) {
      console.error('Failed to load complaints:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadComplaints();
  }, []);

  const handleToggleStatus = async (id, currentStatus) => {
    const nextStatus = currentStatus === 'Pending' ? 'Resolved' : 'Pending';
    try {
      const data = await updateComplaintStatus(id, nextStatus);
      if (data.success) {
        setComplaints((prev) => prev.map((c) => (c._id === id ? data.data : c)));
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

  return (
    <div>
      <h3 className="mb-4 text-lg font-semibold text-slate-900">
        Received Complaints (Computer 1)
      </h3>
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
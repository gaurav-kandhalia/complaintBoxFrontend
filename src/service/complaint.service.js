import apiClient from '../config/api.config';

export const createComplaint = async (complaintData) => {
  const response = await apiClient.post('complaints/createComplaint', complaintData);
  return response.data;
};

export const getAllComplaints = async ({ status = '', floor = '', search = '' } = {}) => {
  const token = localStorage.getItem('token'); // or 'adminToken' — match your login storage key
  const params = {};

  if (status && status !== 'all') params.status = status.trim();
  if (floor && floor.trim() !== '') params.floor = floor.trim();
  if (search && search.trim() !== '') params.search = search.trim();

  const response = await apiClient.get('admin/getAllComplaints', {
    params,
    headers: token ? { Authorization: `Bearer ${token}` } : {},
  });
  return response.data;
};
export const updateComplaintStatus = async (id, status) => {
  const response = await apiClient.patch(`admin/updateStatus/${id}`, { status });
  return response.data;
};

export const deleteComplaint = async (id) => {
  const response = await apiClient.delete(`complaints/deleteComplaint/${id}`);
  return response.data;
};
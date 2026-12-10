import apiClient from '../config/api.config';

export const createComplaint = async (complaintData) => {
  const response = await apiClient.post('/createComplaint', complaintData);
  return response.data;
};

export const getAllComplaints = async () => {
  const response = await apiClient.get('/admin/getAllComplaints');
  return response.data;
};

export const updateComplaintStatus = async (id, status) => {
  const response = await apiClient.patch(`/admin/updateStatus/${id}`, { status });
  return response.data;
};

export const deleteComplaint = async (id) => {
  const response = await apiClient.delete(`/deleteComplaint/${id}`);
  return response.data;
};
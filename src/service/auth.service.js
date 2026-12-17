import axios from 'axios';

const authClient = axios.create({
  baseURL: `http://${window.location.hostname}:5000/api/v1/admin`,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const loginAdmin = async (credentials) => {
  const response = await authClient.post('/login', credentials);
  return response.data;
};

export const logoutAdmin = () => {
  localStorage.removeItem('adminToken');
};

export const isAuthenticated = () => {
  return Boolean(localStorage.getItem('adminToken'));
};
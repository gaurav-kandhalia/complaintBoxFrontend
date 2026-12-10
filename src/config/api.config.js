import axios from 'axios';

const apiClient = axios.create({
  baseURL: `http://${window.location.hostname}:5000/api/v1/complaints`,
  headers: {
    'Content-Type': 'application/json',
  },
});

export default apiClient;
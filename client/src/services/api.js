import axios from 'axios';

// Instantiate pre-configured Axios endpoint manager
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  withCredentials: true, // Crucial for HTTP-only JWT Cookie administration
  headers: {
    'Content-Type': 'application/json',
  },
});

export default api;

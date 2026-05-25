const API = 'http://localhost:5000/api';

export const getToken = () => localStorage.getItem('token');

export const authHeader = () => ({
  'Content-Type': 'application/json',
  'Authorization': `Bearer ${getToken()}`
});

export default API;
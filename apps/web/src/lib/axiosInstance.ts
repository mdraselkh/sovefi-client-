import axios from 'axios';
const baseURL='http://localhost:5000';
// const baseURL='https://sovefi.onrender.com';

const axiosInstance = axios.create({
  
  baseURL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export default axiosInstance;

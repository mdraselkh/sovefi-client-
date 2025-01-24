import axios from 'axios';
// const baseURL='http://localhost:5000';
const baseURL='https://sovefi.onrender.com';

let accessToken: string | null = null;

if (typeof window !== "undefined") {
  accessToken = localStorage.getItem("accessToken");
}

const axiosInstance = axios.create({
  
  baseURL,
  headers: {
    'Content-Type': 'application/json',
    "Authorization": accessToken ? `Bearer ${accessToken}` : '',
  },
});

export default axiosInstance;

// src/api/axiosConfig.ts
import axios from "axios";

// 👇 Create a pre-configured Axios instance for your backend
const api = axios.create({
  baseURL: "http://localhost:3000/api", // backend base URL
  withCredentials: true, // if you’re using cookies or sessions
});

// Optional: Add interceptors for debugging or auth
api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error("API Error:", error.response?.data || error.message);
    return Promise.reject(error);
  }
);

export default api;

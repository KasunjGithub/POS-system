// frontend/src/api.js
import axios from "axios";

// Base URL for backend API
const baseURL =
  import.meta.env.VITE_API_URL || "http://localhost:5000/api";

// Export a single Axios instance
export const API = axios.create({
  baseURL,
});

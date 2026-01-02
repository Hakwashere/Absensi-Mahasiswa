import axios from "axios";

// ✅ Dynamic API URL - otomatis detect localhost atau network
const getAPIUrl = () => {
  const hostname = window.location.hostname;

  // Jika akses dari localhost
  if (hostname === "localhost" || hostname === "127.0.0.1") {
    return "http://localhost:5000/api/absensi";
  }

  // Jika akses dari network IP (misal: 192.168.100.105)
  return `http://${hostname}:5000/api/absensi`;
};

const API_URL = getAPIUrl();

// Log untuk debugging
console.log("🌐 API URL:", API_URL);

const api = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 10000, // 10 detik timeout
});

// ✅ Request Interceptor (optional - untuk debugging)
api.interceptors.request.use(
  (config) => {
    console.log(`📤 ${config.method?.toUpperCase()} ${config.url}`);
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// ✅ Response Interceptor (optional - untuk debugging)
api.interceptors.response.use(
  (response) => {
    console.log(`📥 Response:`, response.data);
    return response;
  },
  (error) => {
    console.error(`❌ Error:`, error.message);
    return Promise.reject(error);
  }
);

// GET - Semua data absensi
export const getAllAbsensi = async (params = {}) => {
  try {
    const response = await api.get("/", { params });
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

// GET - Absensi by ID
export const getAbsensiById = async (id) => {
  try {
    const response = await api.get(`/${id}`);
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

// POST - Tambah absensi
export const createAbsensi = async (data) => {
  try {
    const response = await api.post("/", data);
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

// PUT - Update absensi
export const updateAbsensi = async (id, data) => {
  try {
    const response = await api.put(`/${id}`, data);
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

// DELETE - Hapus absensi
export const deleteAbsensi = async (id) => {
  try {
    const response = await api.delete(`/${id}`);
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

// ✅ Export API URL untuk digunakan di komponen lain jika perlu
export { API_URL };
export default api;

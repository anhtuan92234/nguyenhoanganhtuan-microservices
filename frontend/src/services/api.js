import axios from "axios";

// Kết nối Room Service (Port 8081)
export const roomApi = axios.create({
  baseURL: import.meta.env.VITE_ROOM_API_URL,
  timeout: 10000,
});

// Kết nối Contract Service (Port 8082)
export const contractApi = axios.create({
  baseURL: import.meta.env.VITE_CONTRACT_API_URL,
  timeout: 10000,
});
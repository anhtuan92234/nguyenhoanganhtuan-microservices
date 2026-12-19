import axios from "axios";
import { getCurrentUser } from "./authService";

const createApiClient = (baseURL) => {
  const instance = axios.create({
    baseURL,
    timeout: 10000,
    headers: {
      "Content-Type": "application/json",
    },
  });

  // Đính kèm thông tin mock user vào header mỗi request
  instance.interceptors.request.use((config) => {
    const user = getCurrentUser();
    if (user) {
      config.headers["X-User-Id"] = user.id;
      config.headers["X-User-Username"] = user.username;
      config.headers["X-User-Role"] = user.role;
    }
    return config;
  });

  // Chuẩn hóa lỗi trả về từ Backend (GlobalExceptionHandler)
  instance.interceptors.response.use(
    (response) => response,
    (error) => {
      if (!error.response) {
        error.friendlyMessage =
          "Không thể kết nối tới máy chủ. Vui lòng kiểm tra service backend đang chạy.";
      } else {
        const data = error.response.data;
        error.friendlyMessage =
          data?.message ||
          data?.error ||
          `Lỗi hệ thống (Mã ${error.response.status})`;
      }
      return Promise.reject(error);
    }
  );

  return instance;
};

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8080/api";

// Tất cả request đều đi qua API Gateway (8080)
export const roomApi = createApiClient(API_URL);
export const contractApi = createApiClient(API_URL);
export const billingApi = createApiClient(API_URL);
export const tenantApi = createApiClient(API_URL);
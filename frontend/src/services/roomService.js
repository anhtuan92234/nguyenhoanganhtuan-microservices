import { roomApi } from "./api";

export const roomService = {
  getAll: async (status) => {
    const params = status ? { status } : {};
    const response = await roomApi.get("/rooms", { params });
    return response.data;
  },

  getById: async (id) => {
    const response = await roomApi.get(`/rooms/${id}`);
    return response.data;
  },
};
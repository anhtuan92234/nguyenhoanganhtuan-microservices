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

  create: async (data) => {
    const response = await roomApi.post("/rooms", data);
    return response.data;
  },

  update: async (id, data) => {
    const response = await roomApi.put(`/rooms/${id}`, data);
    return response.data;
  },

  delete: async (id) => {
    await roomApi.delete(`/rooms/${id}`);
  },
};
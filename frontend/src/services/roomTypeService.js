import { roomApi } from "./api";

export const roomTypeService = {
  getAll: async () => {
    const response = await roomApi.get("/room-types");
    return response.data;
  },

  create: async (data) => {
    const response = await roomApi.post("/room-types", data);
    return response.data;
  },

  update: async (id, data) => {
    const response = await roomApi.put(`/room-types/${id}`, data);
    return response.data;
  },

  delete: async (id) => {
    await roomApi.delete(`/room-types/${id}`);
  },
};
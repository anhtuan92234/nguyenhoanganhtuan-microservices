import { roomApi } from "./api";

export const buildingService = {
  getAll: async () => {
    const response = await roomApi.get("/buildings");
    return response.data;
  },

  create: async (data) => {
    const response = await roomApi.post("/buildings", data);
    return response.data;
  },

  update: async (id, data) => {
    const response = await roomApi.put(`/buildings/${id}`, data);
    return response.data;
  },

  delete: async (id) => {
    await roomApi.delete(`/buildings/${id}`);
  },
};
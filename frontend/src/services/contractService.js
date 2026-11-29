import { contractApi } from "./api";

export const contractService = {
  getAll: async (status) => {
    const params = status ? { status } : {};
    const response = await contractApi.get("/contracts", { params });
    return response.data;
  },

  getById: async (id) => {
    const response = await contractApi.get(`/contracts/${id}`);
    return response.data;
  },

  create: async (data) => {
    const response = await contractApi.post("/contracts", data);
    return response.data;
  },

  delete: async (id) => {
    await contractApi.delete(`/contracts/${id}`);
  },
};
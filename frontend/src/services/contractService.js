import { contractApi } from "./api";

export const contractService = {
  getAll: async () => {
    const response = await contractApi.get("/contracts");
    return response.data;
  },

  create: async (data) => {
    const response = await contractApi.post("/contracts", data);
    return response.data;
  },
};
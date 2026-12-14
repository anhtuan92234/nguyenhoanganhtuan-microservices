import { billingApi } from "./api";

export const billingService = {
  getAll: async (contractCode) => {
    const params = contractCode ? { contractCode } : {};
    const response = await billingApi.get("/invoices", { params });
    return response.data;
  },

  getById: async (id) => {
    const response = await billingApi.get(`/invoices/${id}`);
    return response.data;
  },

  getByContractId: async (contractId) => {
    const response = await billingApi.get(`/invoices/contract/${contractId}`);
    return response.data;
  },

  create: async (data) => {
    const response = await billingApi.post("/invoices", data);
    return response.data;
  },
  
  pay: async (id, amount) => {
    const response = await billingApi.post(`/invoices/${id}/pay`, { amount });
    return response.data;
  },
};
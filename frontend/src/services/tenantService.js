import { tenantApi } from "./api";

export const tenantService = {
  getAll: async ({ keyword, status } = {}) => {
    const params = {};
    if (keyword) params.keyword = keyword;
    if (status) params.status = status;
    const response = await tenantApi.get("/tenants", { params });
    return response.data;
  },

  getById: async (id) => {
    const response = await tenantApi.get(`/tenants/${id}`);
    return response.data;
  },

  create: async (data) => {
    const response = await tenantApi.post("/tenants", data);
    return response.data;
  },

  update: async (id, data) => {
    const response = await tenantApi.put(`/tenants/${id}`, data);
    return response.data;
  },

  delete: async (id) => {
    await tenantApi.delete(`/tenants/${id}`);
  },
};
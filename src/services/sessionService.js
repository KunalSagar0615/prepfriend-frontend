import { invalidateDashboardActivity } from "../utils/dashboardActivity";
import axiosClient from "../api/axiosClient";

export const sessionService = {
  create: async (payload) => (await axiosClient.post("/session/create-session", payload)).data,
  getByUserId: async (userId) => (await axiosClient.get(`/session/user/${userId}`)).data,
  getAll: async () => (await axiosClient.get("/session/get-all-sessions")).data,
  end: async (sessionId) => { const { data } = await axiosClient.put(`/session/end/${sessionId}`); invalidateDashboardActivity(); return data; },
  deleteReport: async (sessionId) => axiosClient.delete(`/session/report/${sessionId}`, { skipToast: true }),
  getReport: async (sessionId) => (await axiosClient.get(`/session/report/${sessionId}`)).data,
};

import { invalidateDashboardActivity } from "../utils/dashboardActivity";
import axiosClient from "../api/axiosClient";

export const tongueTwisterService = {
  start: async () =>
    (await axiosClient.post("/api/tongue-twister/start")).data,

  generate: async (sessionId) =>
    (await axiosClient.post(`/api/tongue-twister/generate/${sessionId}`)).data,

  end: async (sessionId) => { const { data } = await axiosClient.post(`/api/tongue-twister/end/${sessionId}`); invalidateDashboardActivity(); return data; },

  getStats: async () =>
    (await axiosClient.get("/api/tongue-twister/stats")).data,

  deleteHistory: async (passageId) => axiosClient.delete(`/api/tongue-twister/history/${passageId}`, { skipToast: true }),
  getHistory: async () =>
    (await axiosClient.get("/api/tongue-twister/history")).data,
};
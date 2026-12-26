import axiosClient from "../api/axiosClient";

export const userService = {
  updateProfile: async (payload) => (await axiosClient.patch("/profile/me", payload, { skipToast: true })).data,
  requestEmailOtp: async (payload) => (await axiosClient.post("/profile/me/email/request-otp", payload, { skipToast: true })).data,
  changeEmail: async (payload) => (await axiosClient.put("/profile/me/email", payload, { skipToast: true })).data,
  requestPasswordOtp: async (payload) => (await axiosClient.post("/profile/me/password/request-otp", payload, { skipToast: true })).data,
  changePassword: async (payload) => (await axiosClient.put("/profile/me/password", payload, { skipToast: true })).data,
  getProfile: async () => (await axiosClient.get("/profile/me")).data,
};

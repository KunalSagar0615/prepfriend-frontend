import axiosClient from "../api/axiosClient";

export const userService = {
  getProfile: async () => (await axiosClient.get("/profile/me")).data,
};

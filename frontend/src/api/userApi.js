import api from "./client";

export const userApi = {
  getMe: () => api.get("/user/me"),
  getByUsername: (username) => api.get(`/user/profile/${username}`),
  updateProfile: (details) => api.put("/user/update", details),
  updateProfilePicture: (formData) =>
    api.put("/user/update/profile", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    }),
  deleteProfile: () => api.delete("/user/delete"),
  follow: (userId) => api.post(`/user/follow/${userId}`),
  unfollow: (userId) => api.post(`/user/unfollow/${userId}`),
  getFollowers: () => api.get("/user/followers"),
  getFollowing: () => api.get("/user/following"),
};

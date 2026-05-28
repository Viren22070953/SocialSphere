import api from "./client";

export const notificationApi = {
  getAll: () => api.get("/notification"),
  markAsRead: (notificationId) => api.put(`/notification/read/${notificationId}`),
  remove: (notificationId) => api.delete(`/notification/${notificationId}`),
};

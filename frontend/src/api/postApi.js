import api from "./client";

export const postApi = {
  create: (formData) =>
    api.post("/post/create", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    }),
  getById: (postId) => api.get(`/post/post/${postId}`),
  like: (postId) => api.post(`/post/like/${postId}`),
  unlike: (postId) => api.post(`/post/unlike/${postId}`),
  delete: (postId) => api.delete(`/post/delete/${postId}`),
  comment: (postId, comment) => api.post(`/post/comment/${postId}`, comment),
};

import api from "./client";

export const feedApi = {
  home: () => api.get("/feed/feed"),
  explore: () => api.get("/feed/explore"),
};

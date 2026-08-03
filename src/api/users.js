import { apiRequest } from "./client";

export function getUser(id) {
  return apiRequest(`/users/${id}`, { method: "GET" });
}

export function getUserFavorites(id, { page, perPage } = {}) {
  return apiRequest(`/users/${id}/favorites`, {
    method: "GET",
    params: { page, perPage },
  });
}

export function getUserWatched(id, { page, perPage } = {}) {
  return apiRequest(`/users/${id}/watched`, {
    method: "GET",
    params: { page, perPage },
  });
}

export function getUserReviews(id, { page, perPage } = {}) {
  return apiRequest(`/users/${id}/reviews`, {
    method: "GET",
    params: { page, perPage },
  });
}

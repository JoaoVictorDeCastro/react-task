import { apiRequest } from "./client";

export function listGenres() {
  return apiRequest("/genres", { method: "GET" });
}

export function getGenre(id) {
  return apiRequest(`/genres/${id}`, { method: "GET" });
}

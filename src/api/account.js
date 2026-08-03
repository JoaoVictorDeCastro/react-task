import { apiRequest } from "./client";

// Favoritos
export function listFavorites({ page, perPage, search } = {}) {
  return apiRequest("/account/favorites", {
    method: "GET",
    params: { page, perPage, search },
    auth: true,
  });
}

export function addFavorite(movieId) {
  return apiRequest("/account/favorites", {
    method: "POST",
    body: { movieId },
    auth: true,
  });
}

export function removeFavorite(movieId) {
  return apiRequest(`/account/favorites/${movieId}`, {
    method: "DELETE",
    auth: true,
  });
}

// Assistidos
export function listWatched({ page, perPage, search } = {}) {
  return apiRequest("/account/watched", {
    method: "GET",
    params: { page, perPage, search },
    auth: true,
  });
}

export function addWatched(movieId) {
  return apiRequest("/account/watched", {
    method: "POST",
    body: { movieId },
    auth: true,
  });
}

export function removeWatched(movieId) {
  return apiRequest(`/account/watched/${movieId}`, {
    method: "DELETE",
    auth: true,
  });
}

// Minhas reviews
export function listMyReviews({ page, perPage } = {}) {
  return apiRequest("/account/reviews", {
    method: "GET",
    params: { page, perPage },
    auth: true,
  });
}

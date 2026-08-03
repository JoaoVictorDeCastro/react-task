import { apiRequest } from "./client";

// Lista reviews, opcionalmente filtradas por filme (usado na pagina do filme)
export function listReviews({ movieId, page, perPage } = {}) {
  return apiRequest("/reviews", {
    method: "GET",
    params: { movieId, page, perPage },
  });
}

// Reviews aleatorias para a Home
export function getRandomReviews({ count } = {}) {
  return apiRequest("/reviews/random", {
    method: "GET",
    params: { count },
  });
}

export function getReview(id) {
  return apiRequest(`/reviews/${id}`, { method: "GET" });
}

// Cria ou atualiza (upsert) a review do usuario autenticado para um filme
export function createOrUpdateReview({ movieId, rating, text }) {
  return apiRequest("/reviews", {
    method: "POST",
    body: { movieId, rating, text },
    auth: true,
  });
}

export function updateReview(id, { rating, text }) {
  return apiRequest(`/reviews/${id}`, {
    method: "PUT",
    body: { rating, text },
    auth: true,
  });
}

export function deleteReview(id) {
  return apiRequest(`/reviews/${id}`, {
    method: "DELETE",
    auth: true,
  });
}

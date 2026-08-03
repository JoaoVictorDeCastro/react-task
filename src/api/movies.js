import { apiRequest } from "./client";

// Lista filmes com busca por titulo e filtro por generos, paginado
export function listMovies({ q, genreIds, page, perPage } = {}) {
  return apiRequest("/movies", {
    method: "GET",
    params: { q, "genreIds[]": genreIds, page, perPage },
  });
}

// Filmes em destaque (aleatorios) - usado no carrossel da Home
export function getFeaturedMovies({ count } = {}) {
  return apiRequest("/movies/featured", {
    method: "GET",
    params: { count },
  });
}

// Detalhe completo de um filme. Auth opcional para trazer isFavorite/isWatched reais
export function getMovie(id) {
  return apiRequest(`/movies/${id}`, {
    method: "GET",
    auth: true,
  });
}

export function createMovie(data) {
  return apiRequest("/movies", {
    method: "POST",
    body: data,
    auth: true,
  });
}

export function updateMovie(id, data) {
  return apiRequest(`/movies/${id}`, {
    method: "PUT",
    body: data,
    auth: true,
  });
}

export function deleteMovie(id) {
  return apiRequest(`/movies/${id}`, {
    method: "DELETE",
    auth: true,
  });
}

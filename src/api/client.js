// Cliente HTTP base para a API do Film{IN}hos
const BASE_URL = "https://tarefaapi.onrender.com/api/v1";

function getToken() {
  return localStorage.getItem("filminhos_token");
}

export function setToken(token) {
  if (token) {
    localStorage.setItem("filminhos_token", token);
  } else {
    localStorage.removeItem("filminhos_token");
  }
}

/**
 * Faz uma requisição para a API.
 * @param {string} path - caminho relativo (ex: "/movies")
 * @param {object} options - { method, body, params, auth }
 */
export async function apiRequest(path, options = {}) {
  const { method = "GET", body, params, auth = false } = options;

  let url = `${BASE_URL}${path}`;

  if (params) {
    const searchParams = new URLSearchParams();
    Object.entries(params).forEach(([key, value]) => {
      if (value === undefined || value === null || value === "") return;
      if (Array.isArray(value)) {
        value.forEach((v) => searchParams.append(key, v));
      } else {
        searchParams.append(key, value);
      }
    });
    const qs = searchParams.toString();
    if (qs) url += `?${qs}`;
  }

  const headers = { "Content-Type": "application/json" };

  if (auth) {
    const token = getToken();
    if (token) headers["Authorization"] = `Bearer ${token}`;
  }

  const response = await fetch(url, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });

  // 204 No Content - sem corpo de resposta
  if (response.status === 204) {
    return null;
  }

  let payload = null;
  try {
    payload = await response.json();
  } catch (e) {
    payload = null;
  }

  if (!response.ok) {
    const error = new Error(
      payload?.errors?.[0]?.message || payload?.message || "Erro na requisição"
    );
    error.status = response.status;
    error.errors = payload?.errors;
    throw error;
  }

  return payload;
}

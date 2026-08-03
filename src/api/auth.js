import { apiRequest } from "./client";

export function signup({ fullName, email, password, passwordConfirmation }) {
  return apiRequest("/auth/signup", {
    method: "POST",
    body: { fullName, email, password, passwordConfirmation },
  });
}

export function login({ email, password }) {
  return apiRequest("/auth/login", {
    method: "POST",
    body: { email, password },
  });
}

export function logout() {
  return apiRequest("/account/logout", {
    method: "POST",
    auth: true,
  });
}

export function getProfile() {
  return apiRequest("/account/profile", {
    method: "GET",
    auth: true,
  });
}

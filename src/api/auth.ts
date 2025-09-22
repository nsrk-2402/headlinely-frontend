// src/api/auth.ts
import api from "./axios"

export interface AuthResponse {
  message: string
}

export async function signup(email: string, password: string, fullName?: string) {
  const res = await api.post<AuthResponse>("/auth/signup", {
    email,
    password,
    full_name: fullName,
  })
  return res.data
}

export async function login(email: string, password: string) {
  const res = await api.post<AuthResponse>("/auth/login", {
    email,
    password,
  })
  return res.data
}

export async function logout() {
  const res = await api.post<AuthResponse>("/auth/logout")
  return res.data
}

export async function getCurrentUser() {
  const res = await api.get("/auth/me")
  return res.data // {id, email, full_name}
}

// src/api/axios.ts
import axios from "axios"

// Pick up from .env (frontend) → NEXT_PUBLIC_ prefix for Next.js/Vite
const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:8000"

const api = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true, // ⬅️ Important for sending/receiving cookies
})

// Optional: add interceptors for logging, error handling, or token refresh
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // Standardize error messages
    if (error.response) {
      console.error("API error:", error.response.data)
    } else {
      console.error("Network error:", error.message)
    }
    return Promise.reject(error)
  }
)

export default api
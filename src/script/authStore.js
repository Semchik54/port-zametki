import { apiRequest, clearToken, getToken, setToken } from './api.js'

let currentUser = null

export function getCurrentUser() {
  return currentUser
}

export function isAuthenticated() {
  return Boolean(getToken() && currentUser)
}

export async function register(email, password) {
  const data = await apiRequest('/auth/register', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  })

  setToken(data.token)
  currentUser = data.user

  return currentUser
}

export async function login(email, password) {
  const data = await apiRequest('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  })

  setToken(data.token)
  currentUser = data.user

  return currentUser
}

export function logout() {
  clearToken()
  currentUser = null
}

export async function restoreSession() {
  if (!getToken()) {
    currentUser = null
    return null
  }

  try {
    const data = await apiRequest('/auth/me')
    currentUser = data.user
    return currentUser
  } catch {
    logout()
    return null
  }
}

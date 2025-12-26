export const login = (email: string, password: string) => {
  if (email && password.length >= 6) {
    localStorage.setItem("isAuth", "true")
    return true
  }
  return false
}

export const logout = () => {
  localStorage.removeItem("isAuth")
}

export const isAuthenticated = () => {
  if (typeof window === "undefined") return false
  return localStorage.getItem("isAuth") === "true"
}

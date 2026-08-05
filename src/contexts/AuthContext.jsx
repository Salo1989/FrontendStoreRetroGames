import { createContext, useContext, useEffect, useState } from 'react'

const AuthContext = createContext(null)

const parseJwtPayload = (token) => {
  try {
    const payload = token.split('.')[1]
    const decoded = atob(payload.replace(/-/g, '+').replace(/_/g, '/'))
    return JSON.parse(decodeURIComponent(escape(decoded)))
  } catch {
    return null
  }
}

const getStoredAuth = () => {
  const token = localStorage.getItem('authToken')
  const email = localStorage.getItem('authEmail')
  const role = localStorage.getItem('authRole')

  if (!token) {
    return { isAuthenticated: false, token: null, email: null, role: null }
  }

  return {
    isAuthenticated: true,
    token,
    email,
    role,
  }
}

export function AuthProvider({ children }) {
  const [authState, setAuthState] = useState(getStoredAuth())

  useEffect(() => {
    const storedToken = localStorage.getItem('authToken')

    if (storedToken && !authState.isAuthenticated) {
      const payload = parseJwtPayload(storedToken)
      const email = localStorage.getItem('authEmail') || payload?.email || payload?.sub || null
      const role = localStorage.getItem('authRole') || payload?.role || payload?.roles?.[0] || null

      setAuthState({
        isAuthenticated: true,
        token: storedToken,
        email,
        role,
      })
    }
  }, [authState.isAuthenticated])

  const login = ({ token, email, role }) => {
    const payload = parseJwtPayload(token)
    const normalizedEmail = email || payload?.email || payload?.sub || null
    const normalizedRole = role || payload?.role || payload?.roles?.[0] || 'USER'

    localStorage.setItem('authToken', token)
    if (normalizedEmail) {
      localStorage.setItem('authEmail', normalizedEmail)
    }
    if (normalizedRole) {
      localStorage.setItem('authRole', normalizedRole)
    }

    setAuthState({
      isAuthenticated: true,
      token,
      email: normalizedEmail,
      role: normalizedRole,
    })
  }

  const logout = () => {
    localStorage.removeItem('authToken')
    localStorage.removeItem('authEmail')
    localStorage.removeItem('authRole')
    setAuthState({ isAuthenticated: false, token: null, email: null, role: null })
  }

  return (
    <AuthContext.Provider value={{ ...authState, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}

import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import { fetchCurrentUser, loginUser, registerUser } from '../lib/api'

const TOKEN_STORAGE_KEY = 'farmpulse_auth_token'
const AuthContext = createContext(null)

function readStoredToken() {
  try {
    return window.localStorage.getItem(TOKEN_STORAGE_KEY)
  } catch {
    return null
  }
}

function saveStoredToken(token) {
  try {
    if (token) {
      window.localStorage.setItem(TOKEN_STORAGE_KEY, token)
    } else {
      window.localStorage.removeItem(TOKEN_STORAGE_KEY)
    }
  } catch {
    // Ignore storage errors when browser storage is restricted
  }
}

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => readStoredToken())
  const [user, setUser] = useState(null)
  const [isCheckingAuth, setIsCheckingAuth] = useState(() => Boolean(readStoredToken()))

  useEffect(() => {
    let active = true

    async function verifySession() {
      if (!token) {
        if (active) {
          setUser(null)
          setIsCheckingAuth(false)
        }
        return
      }

      try {
        const data = await fetchCurrentUser(token)
        if (active) {
          setUser(data.user)
        }
      } catch {
        if (active) {
          saveStoredToken(null)
          setToken(null)
          setUser(null)
        }
      } finally {
        if (active) {
          setIsCheckingAuth(false)
        }
      }
    }

    verifySession()
    return () => {
      active = false
    }
  }, [token])

  const register = useCallback(async (payload) => {
    const data = await registerUser(payload)
    saveStoredToken(data.token)
    setToken(data.token)
    setUser(data.user)
    return data.user
  }, [])

  const login = useCallback(async (payload) => {
    const data = await loginUser(payload)
    saveStoredToken(data.token)
    setToken(data.token)
    setUser(data.user)
    return data.user
  }, [])

  const logout = useCallback(() => {
    saveStoredToken(null)
    setToken(null)
    setUser(null)
  }, [])

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isAuthenticated: Boolean(user && token),
        isCheckingAuth,
        register,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return ctx
}


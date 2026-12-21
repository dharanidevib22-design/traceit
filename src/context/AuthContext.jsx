import { createContext, useContext, useState } from 'react'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUserState] = useState(null)

  function setUser(userData) {
    if (!userData) {
      setUserState(null)
      return
    }

    const normalizedEmail = userData.email.trim().toLowerCase()

    setUserState({
      ...userData,
      email: normalizedEmail,
      id: userData.id || normalizedEmail,
    })
  }

  function updateUser(updates) {
    setUserState((currentUser) =>
      currentUser ? { ...currentUser, ...updates } : currentUser
    )
  }

  return (
    <AuthContext.Provider value={{ user, setUser, updateUser }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)

  if (!context) {
    throw new Error('useAuth must be used inside AuthProvider')
  }

  return context
}
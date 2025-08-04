"use client"

import type React from "react"
import { createContext, useContext, useState, useEffect } from "react"

interface User {
  id: string
  name: string
  email: string
  role: "user" | "admin"
  status: "active" | "suspended"
  createdAt: string
}

interface AuthContextType {
  user: User | null
  login: (email: string, password: string) => Promise<boolean>
  register: (name: string, email: string, password: string) => Promise<boolean>
  logout: () => void
  isLoading: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Initialize users array if it doesn't exist
    const users = JSON.parse(localStorage.getItem("users") || "[]")

    // Always ensure admin user exists with correct credentials
    const adminExists = users.find((u: any) => u.email === "acegolfventure@gmail.com")

    if (!adminExists) {
      const adminUser = {
        id: "admin-1",
        name: "Admin",
        email: "acegolfventure@gmail.com",
        password: "TTPLamti",
        role: "admin",
        status: "active",
        createdAt: new Date().toISOString(),
      }
      users.push(adminUser)
      localStorage.setItem("users", JSON.stringify(users))
    } else {
      // Update existing admin with correct password
      const adminIndex = users.findIndex((u: any) => u.email === "acegolfventure@gmail.com")
      if (adminIndex !== -1) {
        users[adminIndex] = {
          ...users[adminIndex],
          password: "TTPLamti",
          role: "admin",
          status: "active",
        }
        localStorage.setItem("users", JSON.stringify(users))
      }
    }

    // Check for existing session
    const currentUser = localStorage.getItem("currentUser")
    if (currentUser) {
      try {
        setUser(JSON.parse(currentUser))
      } catch (error) {
        localStorage.removeItem("currentUser")
      }
    }
    setIsLoading(false)
  }, [])

  const login = async (email: string, password: string): Promise<boolean> => {
    try {
      // Direct admin check first
      if (email === "acegolfventure@gmail.com" && password === "TTPLamti") {
        const adminUser: User = {
          id: "admin-1",
          name: "Admin",
          email: "acegolfventure@gmail.com",
          role: "admin",
          status: "active",
          createdAt: new Date().toISOString(),
        }
        setUser(adminUser)
        localStorage.setItem("currentUser", JSON.stringify(adminUser))
        return true
      }

      // Check other users
      const users = JSON.parse(localStorage.getItem("users") || "[]")
      const foundUser = users.find((u: any) => u.email === email && u.password === password)

      if (foundUser) {
        if (foundUser.status === "suspended") {
          throw new Error("Account suspended. Contact support: acegolfventure@gmail.com")
        }

        const userSession: User = {
          id: foundUser.id,
          name: foundUser.name,
          email: foundUser.email,
          role: foundUser.role,
          status: foundUser.status,
          createdAt: foundUser.createdAt,
        }
        setUser(userSession)
        localStorage.setItem("currentUser", JSON.stringify(userSession))
        return true
      }

      return false
    } catch (error) {
      throw error
    }
  }

  const register = async (name: string, email: string, password: string): Promise<boolean> => {
    try {
      const users = JSON.parse(localStorage.getItem("users") || "[]")

      // Check if user already exists
      if (users.find((u: any) => u.email === email)) {
        return false
      }

      const newUser = {
        id: `user-${Date.now()}`,
        name,
        email,
        password,
        role: "user" as const,
        status: "active" as const,
        createdAt: new Date().toISOString(),
      }

      users.push(newUser)
      localStorage.setItem("users", JSON.stringify(users))

      const userSession: User = {
        id: newUser.id,
        name: newUser.name,
        email: newUser.email,
        role: newUser.role,
        status: newUser.status,
        createdAt: newUser.createdAt,
      }
      setUser(userSession)
      localStorage.setItem("currentUser", JSON.stringify(userSession))
      return true
    } catch (error) {
      console.error("Registration error:", error)
      return false
    }
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem("currentUser")
  }

  return <AuthContext.Provider value={{ user, login, register, logout, isLoading }}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}

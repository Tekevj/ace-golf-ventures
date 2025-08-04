// Authentication system
class AuthSystem {
  constructor() {
    this.currentUser = null
    this.init()
  }

  init() {
    this.loadCurrentUser()
  }

  loadCurrentUser() {
    const user = localStorage.getItem("currentUser")
    if (user) {
      this.currentUser = JSON.parse(user)
    }
  }

  async signIn(email, password) {
    // Admin credentials
    if (email === "acegolfventure@gmail.com" && password === "TTPLamti") {
      const user = {
        id: 1,
        email: email,
        name: "Admin",
        role: "admin",
        loginTime: new Date().toISOString(),
      }

      localStorage.setItem("currentUser", JSON.stringify(user))
      this.currentUser = user
      return { success: true, user }
    }

    // Check registered users
    const users = JSON.parse(localStorage.getItem("users") || "[]")
    const user = users.find((u) => u.email === email && u.password === password)

    if (user) {
      const loginUser = {
        ...user,
        loginTime: new Date().toISOString(),
      }
      delete loginUser.password // Don't store password in session

      localStorage.setItem("currentUser", JSON.stringify(loginUser))
      this.currentUser = loginUser
      return { success: true, user: loginUser }
    }

    return { success: false, message: "Invalid email or password" }
  }

  async signUp(userData) {
    const { name, email, password, confirmPassword } = userData

    // Validation
    if (!name || !email || !password || !confirmPassword) {
      return { success: false, message: "All fields are required" }
    }

    if (password !== confirmPassword) {
      return { success: false, message: "Passwords do not match" }
    }

    if (password.length < 6) {
      return { success: false, message: "Password must be at least 6 characters" }
    }

    // Check if user already exists
    const users = JSON.parse(localStorage.getItem("users") || "[]")
    if (users.find((u) => u.email === email)) {
      return { success: false, message: "User with this email already exists" }
    }

    // Create new user
    const newUser = {
      id: Date.now(),
      name,
      email,
      password, // In real app, this should be hashed
      role: "user",
      createdAt: new Date().toISOString(),
    }

    users.push(newUser)
    localStorage.setItem("users", JSON.stringify(users))

    // Auto sign in
    const loginUser = { ...newUser }
    delete loginUser.password

    localStorage.setItem("currentUser", JSON.stringify(loginUser))
    this.currentUser = loginUser

    return { success: true, user: loginUser }
  }

  signOut() {
    localStorage.removeItem("currentUser")
    this.currentUser = null
    return { success: true }
  }

  getCurrentUser() {
    return this.currentUser
  }

  isAuthenticated() {
    return this.currentUser !== null
  }

  isAdmin() {
    return this.currentUser && this.currentUser.role === "admin"
  }
}

// Create global auth instance
const auth = new AuthSystem()

// Auth helper functions
function requireAuth() {
  if (!auth.isAuthenticated()) {
    window.location.href = "signin.html"
    return false
  }
  return true
}

function requireAdmin() {
  if (!auth.isAdmin()) {
    window.location.href = "index.html"
    return false
  }
  return true
}

// Export for use in other files
window.auth = auth
window.requireAuth = requireAuth
window.requireAdmin = requireAdmin

// Main JavaScript functionality
document.addEventListener("DOMContentLoaded", () => {
  initializeApp()
  loadSiteSettings()
  loadFeaturedProducts()
  initializeEventListeners()
  checkAuthState()
})

// Global variables
let currentUser = null
let siteSettings = {
  siteName: "Ace Golf Venture",
  logo: "public/images/logo.jpg",
  businessHours: "Mon-Fri: 9AM-6PM<br>Sat-Sun: 10AM-4PM",
}

// Initialize application
function initializeApp() {
  // Load theme
  const savedTheme = localStorage.getItem("theme") || "light"
  document.documentElement.setAttribute("data-theme", savedTheme)
  updateThemeIcon(savedTheme)

  // Initialize scroll effects
  initializeScrollEffects()

  // Initialize navigation
  initializeNavigation()

  // Initialize chat widget
  initializeChatWidget()
}

// Load site settings
function loadSiteSettings() {
  const settings = JSON.parse(localStorage.getItem("siteSettings") || "{}")
  if (Object.keys(settings).length > 0) {
    siteSettings = { ...siteSettings, ...settings }
    updateSiteDisplay()
  }
}

// Update site display with current settings
function updateSiteDisplay() {
  // Update site name
  const siteNameElements = document.querySelectorAll("#siteNameDisplay, #footerSiteName, #footerCopyright")
  siteNameElements.forEach((element) => {
    if (element) element.textContent = siteSettings.siteName
  })

  // Update logo
  const logoElements = document.querySelectorAll(".logo-img")
  logoElements.forEach((element) => {
    if (element) element.src = siteSettings.logo
  })

  // Update business hours
  const businessHoursElement = document.getElementById("businessHours")
  if (businessHoursElement) {
    businessHoursElement.innerHTML = siteSettings.businessHours
  }
}

// Load featured products
function loadFeaturedProducts() {
  const products = JSON.parse(localStorage.getItem("products") || "[]")
  const featuredProducts = products.slice(0, 3) // Show first 3 products

  const container = document.getElementById("featuredProducts")
  if (!container) return

  if (featuredProducts.length === 0) {
    container.innerHTML = `
            <div class="col-span-full text-center py-8">
                <i class="fas fa-box-open text-6xl text-gray-300 mb-4"></i>
                <h3 class="text-xl font-semibold mb-2">No Products Available</h3>
                <p class="text-gray-600">Products will appear here once added by the admin.</p>
            </div>
        `
    return
  }

  container.innerHTML = featuredProducts
    .map(
      (product) => `
        <div class="product-card">
            <img src="${product.image}" alt="${product.name}" class="product-image">
            <div class="product-info">
                <h3 class="product-title">${product.name}</h3>
                <div class="product-price">$${product.price.toFixed(2)}</div>
                <p class="product-description">${product.description}</p>
                <button class="btn btn-primary" onclick="addToCart(${product.id})">
                    <i class="fas fa-cart-plus"></i>
                    Add to Cart
                </button>
            </div>
        </div>
    `,
    )
    .join("")
}

// Initialize event listeners
function initializeEventListeners() {
  // Theme toggle
  const themeToggle = document.getElementById("themeToggle")
  if (themeToggle) {
    themeToggle.addEventListener("click", toggleTheme)
  }

  // Cart button
  const cartBtn = document.getElementById("cartBtn")
  if (cartBtn) {
    cartBtn.addEventListener("click", toggleCart)
  }

  // Cart close
  const cartClose = document.getElementById("cartClose")
  if (cartClose) {
    cartClose.addEventListener("click", closeCart)
  }

  // User menu
  const userBtn = document.getElementById("userBtn")
  if (userBtn) {
    userBtn.addEventListener("click", toggleUserMenu)
  }

  // Contact form
  const contactForm = document.getElementById("contactForm")
  if (contactForm) {
    contactForm.addEventListener("submit", handleContactForm)
  }

  // Back to top
  const backToTop = document.getElementById("backToTop")
  if (backToTop) {
    backToTop.addEventListener("click", scrollToTop)
  }

  // Close dropdowns when clicking outside
  document.addEventListener("click", (e) => {
    if (!e.target.closest(".user-menu")) {
      closeUserMenu()
    }
    if (!e.target.closest(".cart-sidebar") && !e.target.closest("#cartBtn")) {
      closeCart()
    }
  })
}

// Navigation functions
function initializeNavigation() {
  const navToggle = document.getElementById("navToggle")
  const navMenu = document.getElementById("navMenu")

  if (navToggle && navMenu) {
    navToggle.addEventListener("click", () => {
      navToggle.classList.toggle("active")
      navMenu.classList.toggle("active")
    })
  }

  // Close mobile menu when clicking on links
  const navLinks = document.querySelectorAll(".nav-link")
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      navToggle.classList.remove("active")
      navMenu.classList.remove("active")
    })
  })
}

// Theme functions
function toggleTheme() {
  const currentTheme = document.documentElement.getAttribute("data-theme")
  const newTheme = currentTheme === "dark" ? "light" : "dark"

  document.documentElement.setAttribute("data-theme", newTheme)
  localStorage.setItem("theme", newTheme)
  updateThemeIcon(newTheme)
}

function updateThemeIcon(theme) {
  const themeToggle = document.getElementById("themeToggle")
  if (themeToggle) {
    const icon = themeToggle.querySelector("i")
    if (icon) {
      icon.className = theme === "dark" ? "fas fa-sun" : "fas fa-moon"
    }
  }
}

// Cart functions
function toggleCart() {
  const cartSidebar = document.getElementById("cartSidebar")
  if (cartSidebar) {
    cartSidebar.classList.toggle("open")
    updateCartDisplay()
  }
}

function closeCart() {
  const cartSidebar = document.getElementById("cartSidebar")
  if (cartSidebar) {
    cartSidebar.classList.remove("open")
  }
}

function updateCartDisplay() {
  const cart = JSON.parse(localStorage.getItem("cart") || "[]")
  const cartItems = document.getElementById("cartItems")
  const cartCount = document.getElementById("cartCount")
  const cartTotal = document.getElementById("cartTotal")

  if (cartCount) {
    cartCount.textContent = cart.reduce((sum, item) => sum + item.quantity, 0)
  }

  if (cartTotal) {
    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
    cartTotal.textContent = total.toFixed(2)
  }

  if (cartItems) {
    if (cart.length === 0) {
      cartItems.innerHTML = '<div class="text-center py-4">Your cart is empty</div>'
    } else {
      cartItems.innerHTML = cart
        .map(
          (item) => `
                <div class="cart-item">
                    <img src="${item.image}" alt="${item.name}" class="cart-item-image">
                    <div class="cart-item-info">
                        <div class="cart-item-title">${item.name}</div>
                        <div class="cart-item-price">$${item.price.toFixed(2)}</div>
                        <div class="cart-item-controls">
                            <button class="quantity-btn" onclick="updateCartQuantity(${item.id}, ${item.quantity - 1})">-</button>
                            <span>${item.quantity}</span>
                            <button class="quantity-btn" onclick="updateCartQuantity(${item.id}, ${item.quantity + 1})">+</button>
                            <button class="btn btn-sm" onclick="removeFromCart(${item.id})" style="margin-left: auto;">
                                <i class="fas fa-trash"></i>
                            </button>
                        </div>
                    </div>
                </div>
            `,
        )
        .join("")
    }
  }
}

function addToCart(productId) {
  const products = JSON.parse(localStorage.getItem("products") || "[]")
  const product = products.find((p) => p.id === productId)

  if (!product) return

  const cart = JSON.parse(localStorage.getItem("cart") || "[]")
  const existingItem = cart.find((item) => item.id === productId)

  if (existingItem) {
    existingItem.quantity += 1
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      quantity: 1,
    })
  }

  localStorage.setItem("cart", JSON.stringify(cart))
  updateCartDisplay()

  // Show success message
  showNotification("Product added to cart!", "success")
}

function updateCartQuantity(productId, newQuantity) {
  if (newQuantity <= 0) {
    removeFromCart(productId)
    return
  }

  const cart = JSON.parse(localStorage.getItem("cart") || "[]")
  const item = cart.find((item) => item.id === productId)

  if (item) {
    item.quantity = newQuantity
    localStorage.setItem("cart", JSON.stringify(cart))
    updateCartDisplay()
  }
}

function removeFromCart(productId) {
  const cart = JSON.parse(localStorage.getItem("cart") || "[]")
  const updatedCart = cart.filter((item) => item.id !== productId)
  localStorage.setItem("cart", JSON.stringify(updatedCart))
  updateCartDisplay()
}

function goToCheckout() {
  window.location.href = "checkout.html"
}

// User menu functions
function toggleUserMenu() {
  const dropdownMenu = document.getElementById("dropdownMenu")
  if (dropdownMenu) {
    dropdownMenu.classList.toggle("show")
  }
}

function closeUserMenu() {
  const dropdownMenu = document.getElementById("dropdownMenu")
  if (dropdownMenu) {
    dropdownMenu.classList.remove("show")
  }
}

// Auth functions
function checkAuthState() {
  const user = JSON.parse(localStorage.getItem("currentUser") || "null")
  const authButtons = document.getElementById("authButtons")
  const userMenu = document.getElementById("userMenu")
  const adminLink = document.getElementById("adminLink")

  if (user) {
    currentUser = user
    if (authButtons) authButtons.style.display = "none"
    if (userMenu) userMenu.style.display = "block"

    const userName = document.getElementById("userName")
    if (userName) userName.textContent = user.name || user.email

    // Show admin link for admin users
    if (adminLink && user.email === "acegolfventure@gmail.com") {
      adminLink.style.display = "block"
    }
  } else {
    if (authButtons) authButtons.style.display = "flex"
    if (userMenu) userMenu.style.display = "none"
    if (adminLink) adminLink.style.display = "none"
  }
}

function signOut() {
  localStorage.removeItem("currentUser")
  currentUser = null
  checkAuthState()
  showNotification("Signed out successfully!", "success")

  // Redirect to home if on admin page
  if (window.location.pathname.includes("admin")) {
    window.location.href = "index.html"
  }
}

// Contact form
function handleContactForm(e) {
  e.preventDefault()

  const formData = new FormData(e.target)
  const message = {
    id: Date.now(),
    name: formData.get("name"),
    email: formData.get("email"),
    subject: formData.get("subject"),
    message: formData.get("message"),
    timestamp: new Date().toISOString(),
    status: "unread",
  }

  // Save message
  const messages = JSON.parse(localStorage.getItem("messages") || "[]")
  messages.unshift(message)
  localStorage.setItem("messages", JSON.stringify(messages))

  // Reset form
  e.target.reset()

  showNotification("Message sent successfully! We'll get back to you soon.", "success")
}

// Scroll effects
function initializeScrollEffects() {
  window.addEventListener("scroll", () => {
    const scrollTop = window.pageYOffset
    const backToTop = document.getElementById("backToTop")

    // Show/hide back to top button
    if (backToTop) {
      if (scrollTop > 300) {
        backToTop.classList.add("show")
      } else {
        backToTop.classList.remove("show")
      }
    }

    // Navbar background on scroll
    const navbar = document.querySelector(".navbar")
    if (navbar) {
      if (scrollTop > 50) {
        navbar.style.background = "rgba(255, 255, 255, 0.98)"
        if (document.documentElement.getAttribute("data-theme") === "dark") {
          navbar.style.background = "rgba(17, 24, 39, 0.98)"
        }
      } else {
        navbar.style.background = "rgba(255, 255, 255, 0.95)"
        if (document.documentElement.getAttribute("data-theme") === "dark") {
          navbar.style.background = "rgba(17, 24, 39, 0.95)"
        }
      }
    }
  })
}

function scrollToTop() {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  })
}

// Chat widget
function initializeChatWidget() {
  const chatToggle = document.getElementById("chatToggle")
  const chatWindow = document.getElementById("chatWindow")
  const chatClose = document.getElementById("chatClose")
  const chatSend = document.getElementById("chatSend")
  const chatInput = document.getElementById("chatInput")

  if (chatToggle && chatWindow) {
    chatToggle.addEventListener("click", () => {
      chatWindow.classList.toggle("open")
    })
  }

  if (chatClose && chatWindow) {
    chatClose.addEventListener("click", () => {
      chatWindow.classList.remove("open")
    })
  }

  if (chatSend && chatInput) {
    chatSend.addEventListener("click", sendChatMessage)
    chatInput.addEventListener("keypress", (e) => {
      if (e.key === "Enter") {
        sendChatMessage()
      }
    })
  }
}

function sendChatMessage() {
  const chatInput = document.getElementById("chatInput")
  const chatMessages = document.getElementById("chatMessages")

  if (!chatInput || !chatMessages) return

  const message = chatInput.value.trim()
  if (!message) return

  // Add user message
  const userMessage = document.createElement("div")
  userMessage.className = "chat-message user"
  userMessage.innerHTML = `<p>${message}</p>`
  chatMessages.appendChild(userMessage)

  // Clear input
  chatInput.value = ""

  // Scroll to bottom
  chatMessages.scrollTop = chatMessages.scrollHeight

  // Simulate bot response
  setTimeout(() => {
    const botMessage = document.createElement("div")
    botMessage.className = "chat-message bot"
    botMessage.innerHTML = `<p>Thank you for your message! Our team will get back to you shortly.</p>`
    chatMessages.appendChild(botMessage)
    chatMessages.scrollTop = chatMessages.scrollHeight
  }, 1000)
}

// Notification system
function showNotification(message, type = "info") {
  const notification = document.createElement("div")
  notification.className = `notification notification-${type}`
  notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-${type === "success" ? "check-circle" : type === "error" ? "exclamation-circle" : "info-circle"}"></i>
            <span>${message}</span>
        </div>
    `

  // Add styles if not already added
  if (!document.querySelector("#notification-styles")) {
    const styles = document.createElement("style")
    styles.id = "notification-styles"
    styles.textContent = `
            .notification {
                position: fixed;
                top: 20px;
                right: 20px;
                background: var(--bg-primary);
                border: 1px solid var(--border-color);
                border-radius: var(--border-radius);
                box-shadow: var(--shadow-lg);
                padding: 1rem;
                z-index: 1002;
                animation: slideInRight 0.3s ease-out;
                max-width: 400px;
            }
            .notification-success {
                border-left: 4px solid var(--secondary-color);
            }
            .notification-error {
                border-left: 4px solid #ef4444;
            }
            .notification-info {
                border-left: 4px solid var(--primary-color);
            }
            .notification-content {
                display: flex;
                align-items: center;
                gap: 0.75rem;
            }
            .notification-success i {
                color: var(--secondary-color);
            }
            .notification-error i {
                color: #ef4444;
            }
            .notification-info i {
                color: var(--primary-color);
            }
            @keyframes slideInRight {
                from {
                    transform: translateX(100%);
                    opacity: 0;
                }
                to {
                    transform: translateX(0);
                    opacity: 1;
                }
            }
        `
    document.head.appendChild(styles)
  }

  document.body.appendChild(notification)

  // Remove after 5 seconds
  setTimeout(() => {
    notification.style.animation = "slideInRight 0.3s ease-out reverse"
    setTimeout(() => {
      if (notification.parentNode) {
        notification.parentNode.removeChild(notification)
      }
    }, 300)
  }, 5000)
}

// Listen for storage changes (for real-time updates)
window.addEventListener("storage", (e) => {
  if (e.key === "siteSettings") {
    loadSiteSettings()
  } else if (e.key === "products") {
    loadFeaturedProducts()
  } else if (e.key === "currentUser") {
    checkAuthState()
  }
})

// Smooth scrolling for anchor links
document.addEventListener("click", (e) => {
  if (e.target.matches('a[href^="#"]')) {
    e.preventDefault()
    const target = document.querySelector(e.target.getAttribute("href"))
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      })
    }
  }
})

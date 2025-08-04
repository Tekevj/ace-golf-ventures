// Shop functionality
class ShopManager {
  constructor() {
    this.products = []
    this.filteredProducts = []
    this.filters = {
      search: "",
      category: "all",
      condition: [],
      maxPrice: 50000,
    }
    this.sortBy = "name"
    this.init()
  }

  init() {
    this.loadProducts()
    this.initializeEventListeners()
    this.applyFilters()
  }

  loadProducts() {
    const products = JSON.parse(localStorage.getItem("products") || "[]")
    this.products = products
    this.filteredProducts = [...products]
  }

  initializeEventListeners() {
    // Search input
    const searchInput = document.getElementById("searchInput")
    if (searchInput) {
      searchInput.addEventListener("input", (e) => {
        this.filters.search = e.target.value.toLowerCase()
        this.applyFilters()
      })
    }

    // Category filters
    const categoryInputs = document.querySelectorAll('input[name="category"]')
    categoryInputs.forEach((input) => {
      input.addEventListener("change", (e) => {
        if (e.target.checked) {
          this.filters.category = e.target.value
          this.applyFilters()
        }
      })
    })

    // Condition filters
    const conditionInputs = document.querySelectorAll('input[name="condition"]')
    conditionInputs.forEach((input) => {
      input.addEventListener("change", () => {
        this.filters.condition = Array.from(conditionInputs)
          .filter((input) => input.checked)
          .map((input) => input.value)
        this.applyFilters()
      })
    })

    // Price range
    const priceRange = document.getElementById("priceRange")
    const maxPriceDisplay = document.getElementById("maxPrice")
    if (priceRange && maxPriceDisplay) {
      priceRange.addEventListener("input", (e) => {
        const value = Number.parseInt(e.target.value)
        this.filters.maxPrice = value
        maxPriceDisplay.textContent = `$${value.toLocaleString()}`
        this.applyFilters()
      })
    }

    // Sort dropdown
    const sortBy = document.getElementById("sortBy")
    if (sortBy) {
      sortBy.addEventListener("change", (e) => {
        this.sortBy = e.target.value
        this.applyFilters()
      })
    }

    // Listen for product updates
    window.addEventListener("storage", (e) => {
      if (e.key === "products") {
        this.loadProducts()
        this.applyFilters()
      }
    })
  }

  applyFilters() {
    let filtered = [...this.products]

    // Search filter
    if (this.filters.search) {
      filtered = filtered.filter(
        (product) =>
          product.name.toLowerCase().includes(this.filters.search) ||
          product.description.toLowerCase().includes(this.filters.search),
      )
    }

    // Category filter
    if (this.filters.category !== "all") {
      filtered = filtered.filter((product) => product.category === this.filters.category)
    }

    // Condition filter
    if (this.filters.condition.length > 0) {
      filtered = filtered.filter((product) => this.filters.condition.includes(product.condition))
    }

    // Price filter
    filtered = filtered.filter((product) => product.price <= this.filters.maxPrice)

    // Sort products
    this.sortProducts(filtered)

    this.filteredProducts = filtered
    this.displayProducts()
    this.updateResultsCount()
  }

  sortProducts(products) {
    switch (this.sortBy) {
      case "name":
        products.sort((a, b) => a.name.localeCompare(b.name))
        break
      case "price-low":
        products.sort((a, b) => a.price - b.price)
        break
      case "price-high":
        products.sort((a, b) => b.price - a.price)
        break
      case "newest":
        products.sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0))
        break
    }
  }

  displayProducts() {
    const productsGrid = document.getElementById("productsGrid")
    const noProducts = document.getElementById("noProducts")

    if (!productsGrid || !noProducts) return

    // Check if we have minimum required products
    if (this.products.length < 3) {
      productsGrid.style.display = "none"
      noProducts.style.display = "block"
      return
    }

    if (this.filteredProducts.length === 0) {
      productsGrid.innerHTML = `
                <div class="col-span-full text-center py-8">
                    <i class="fas fa-search text-4xl text-gray-300 mb-4"></i>
                    <h3 class="text-xl font-semibold mb-2">No products match your filters</h3>
                    <p class="text-gray-600">Try adjusting your search criteria</p>
                </div>
            `
      noProducts.style.display = "none"
      productsGrid.style.display = "grid"
      return
    }

    noProducts.style.display = "none"
    productsGrid.style.display = "grid"

    productsGrid.innerHTML = this.filteredProducts
      .map(
        (product) => `
            <div class="product-card">
                <img src="${product.image}" alt="${product.name}" class="product-image">
                <div class="product-info">
                    <span class="product-category">${product.category.replace("-", " ")}</span>
                    <h3 class="product-title">${product.name}</h3>
                    <p class="product-description">${product.description}</p>
                    <div class="product-meta">
                        <span class="product-condition ${product.condition}">${product.condition}</span>
                        <span class="product-stock">${product.stock > 0 ? `${product.stock} in stock` : "Out of stock"}</span>
                    </div>
                    <div class="product-price">$${product.price.toFixed(2)}</div>
                    <div class="product-actions">
                        <button class="btn btn-primary" onclick="addToCart(${product.id})" ${product.stock === 0 ? "disabled" : ""}>
                            <i class="fas fa-cart-plus"></i>
                            ${product.stock === 0 ? "Out of Stock" : "Add to Cart"}
                        </button>
                        <button class="btn btn-wishlist" onclick="toggleWishlist(${product.id})" title="Add to Wishlist">
                            <i class="fas fa-heart"></i>
                        </button>
                    </div>
                </div>
            </div>
        `,
      )
      .join("")
  }

  updateResultsCount() {
    const resultsCount = document.getElementById("resultsCount")
    if (resultsCount) {
      const count = this.filteredProducts.length
      const total = this.products.length
      resultsCount.textContent = `${count} of ${total} products found`
    }
  }
}

// Wishlist functionality
function toggleWishlist(productId) {
  const auth = window.auth // Declare auth variable
  const showNotification = window.showNotification // Declare showNotification variable

  if (!auth.isAuthenticated()) {
    showNotification("Please sign in to add items to your wishlist", "info")
    return
  }

  const wishlist = JSON.parse(localStorage.getItem("wishlist") || "[]")
  const index = wishlist.indexOf(productId)

  if (index > -1) {
    wishlist.splice(index, 1)
    showNotification("Removed from wishlist", "info")
  } else {
    wishlist.push(productId)
    showNotification("Added to wishlist", "success")
  }

  localStorage.setItem("wishlist", JSON.stringify(wishlist))
  updateWishlistButtons()
}

function updateWishlistButtons() {
  const wishlist = JSON.parse(localStorage.getItem("wishlist") || "[]")
  const wishlistButtons = document.querySelectorAll(".btn-wishlist")

  wishlistButtons.forEach((button) => {
    const productId = Number.parseInt(button.getAttribute("onclick").match(/\d+/)[0])
    if (wishlist.includes(productId)) {
      button.classList.add("active")
    } else {
      button.classList.remove("active")
    }
  })
}

function clearFilters() {
  // Reset search
  const searchInput = document.getElementById("searchInput")
  if (searchInput) searchInput.value = ""

  // Reset category
  const allCategory = document.querySelector('input[name="category"][value="all"]')
  if (allCategory) allCategory.checked = true

  // Reset conditions
  const conditionInputs = document.querySelectorAll('input[name="condition"]')
  conditionInputs.forEach((input) => (input.checked = false))

  // Reset price range
  const priceRange = document.getElementById("priceRange")
  const maxPriceDisplay = document.getElementById("maxPrice")
  if (priceRange && maxPriceDisplay) {
    priceRange.value = 50000
    maxPriceDisplay.textContent = "$50,000"
  }

  // Reset sort
  const sortBy = document.getElementById("sortBy")
  if (sortBy) sortBy.value = "name"

  // Reapply filters
  if (window.shopManager) {
    window.shopManager.filters = {
      search: "",
      category: "all",
      condition: [],
      maxPrice: 50000,
    }
    window.shopManager.sortBy = "name"
    window.shopManager.applyFilters()
  }
}

// Initialize shop when DOM is loaded
document.addEventListener("DOMContentLoaded", () => {
  window.shopManager = new ShopManager()

  // Update wishlist buttons after products are loaded
  setTimeout(updateWishlistButtons, 100)
})

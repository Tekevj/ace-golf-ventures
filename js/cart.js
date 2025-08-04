// Shopping cart system
class ShoppingCart {
  constructor() {
    this.items = []
    this.init()
  }

  init() {
    this.loadCart()
    this.updateDisplay()
  }

  loadCart() {
    const cart = localStorage.getItem("cart")
    if (cart) {
      this.items = JSON.parse(cart)
    }
  }

  saveCart() {
    localStorage.setItem("cart", JSON.stringify(this.items))
    this.updateDisplay()
  }

  addItem(product, quantity = 1) {
    const existingItem = this.items.find((item) => item.id === product.id)

    if (existingItem) {
      existingItem.quantity += quantity
    } else {
      this.items.push({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        quantity: quantity,
      })
    }

    this.saveCart()
    return true
  }

  removeItem(productId) {
    this.items = this.items.filter((item) => item.id !== productId)
    this.saveCart()
  }

  updateQuantity(productId, quantity) {
    if (quantity <= 0) {
      this.removeItem(productId)
      return
    }

    const item = this.items.find((item) => item.id === productId)
    if (item) {
      item.quantity = quantity
      this.saveCart()
    }
  }

  getTotal() {
    return this.items.reduce((total, item) => total + item.price * item.quantity, 0)
  }

  getItemCount() {
    return this.items.reduce((count, item) => count + item.quantity, 0)
  }

  clear() {
    this.items = []
    this.saveCart()
  }

  updateDisplay() {
    // Update cart count
    const cartCount = document.getElementById("cartCount")
    if (cartCount) {
      cartCount.textContent = this.getItemCount()
    }

    // Update cart total
    const cartTotal = document.getElementById("cartTotal")
    if (cartTotal) {
      cartTotal.textContent = this.getTotal().toFixed(2)
    }

    // Update cart items display
    this.updateCartItems()
  }

  updateCartItems() {
    const cartItems = document.getElementById("cartItems")
    if (!cartItems) return

    if (this.items.length === 0) {
      cartItems.innerHTML = `
                <div class="text-center py-8">
                    <i class="fas fa-shopping-cart text-4xl text-gray-300 mb-4"></i>
                    <p class="text-gray-600">Your cart is empty</p>
                </div>
            `
      return
    }

    cartItems.innerHTML = this.items
      .map(
        (item) => `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}" class="cart-item-image">
                <div class="cart-item-info">
                    <div class="cart-item-title">${item.name}</div>
                    <div class="cart-item-price">$${item.price.toFixed(2)}</div>
                    <div class="cart-item-controls">
                        <button class="quantity-btn" onclick="cart.updateQuantity(${item.id}, ${item.quantity - 1})">
                            <i class="fas fa-minus"></i>
                        </button>
                        <span class="quantity">${item.quantity}</span>
                        <button class="quantity-btn" onclick="cart.updateQuantity(${item.id}, ${item.quantity + 1})">
                            <i class="fas fa-plus"></i>
                        </button>
                        <button class="btn btn-sm btn-outline" onclick="cart.removeItem(${item.id})" style="margin-left: auto;">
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

// Create global cart instance
const cart = new ShoppingCart()

// Cart helper functions
function addToCart(productId) {
  const products = JSON.parse(localStorage.getItem("products") || "[]")
  const product = products.find((p) => p.id === productId)

  if (!product) {
    console.log("Product not found")
    return
  }

  cart.addItem(product)
  console.log("Product added to cart!")
}

function removeFromCart(productId) {
  cart.removeItem(productId)
  console.log("Product removed from cart")
}

function updateCartQuantity(productId, quantity) {
  cart.updateQuantity(productId, quantity)
}

function clearCart() {
  cart.clear()
  console.log("Cart cleared")
}

// Export for use in other files
window.cart = cart
window.addToCart = addToCart
window.removeFromCart = removeFromCart
window.updateCartQuantity = updateCartQuantity
window.clearCart = clearCart

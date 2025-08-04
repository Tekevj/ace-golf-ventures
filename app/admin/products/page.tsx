"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/components/auth-provider"
import { AdminSidebar } from "@/components/admin-sidebar"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { useToast } from "@/hooks/use-toast"
import { Plus, Edit, Trash2, Eye, Upload, X, Search, Package } from "lucide-react"
import Image from "next/image"

interface Product {
  id: string
  name: string
  price: number
  image: string
  category: string
  condition: string
  description: string
  stock: number
  images: string[]
  createdAt: string
}

export default function ProductsManagement() {
  const { user } = useAuth()
  const router = useRouter()
  const { toast } = useToast()
  const [products, setProducts] = useState<Product[]>([])
  const [searchTerm, setSearchTerm] = useState("")
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingProduct, setEditingProduct] = useState<Product | null>(null)
  const [formData, setFormData] = useState({
    name: "",
    price: "",
    category: "",
    condition: "New",
    description: "",
    stock: "",
    images: [] as string[],
  })

  useEffect(() => {
    if (!user || user.role !== "admin") {
      router.push("/signin")
      return
    }
    loadProducts()
  }, [user, router])

  const loadProducts = () => {
    if (typeof window === 'undefined') return
    
    const savedProducts = localStorage.getItem("products")
    if (savedProducts) {
      // Filter out any products that don't have at least 1 image
      const validProducts = JSON.parse(savedProducts).filter((p: Product) => p.images && p.images.length >= 1)
      setProducts(validProducts)
      // Update localStorage to remove invalid products
      if (validProducts.length !== JSON.parse(savedProducts).length) {
        localStorage.setItem("products", JSON.stringify(validProducts))
      }
    }
  }

  const filteredProducts = products.filter(
    (product) =>
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.description.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (files) {
      const imagePromises = Array.from(files).map((file) => {
        return new Promise<string>((resolve) => {
          const reader = new FileReader()
          reader.onload = (event) => {
            resolve(event.target?.result as string)
          }
          reader.readAsDataURL(file)
        })
      })

      Promise.all(imagePromises).then((imageUrls) => {
        setFormData((prev) => ({
          ...prev,
          images: [...prev.images, ...imageUrls],
        }))
      })
    }
  }

  const removeImage = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index),
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (formData.images.length < 3) {
      toast({
        title: "Error",
        description: "Please upload at least 3 images for the product",
        variant: "destructive",
      })
      return
    }

    // Only proceed if we're on the client side
    if (typeof window === 'undefined') {
      toast({
        title: "Error",
        description: "Cannot save product in this environment",
        variant: "destructive",
      })
      return
    }

    const productData: Product = {
      id: editingProduct?.id || `product-${Date.now()}`,
      name: formData.name,
      price: Number.parseFloat(formData.price),
      image: formData.images[0],
      category: formData.category,
      condition: formData.condition,
      description: formData.description,
      stock: Number.parseInt(formData.stock),
      images: formData.images,
      createdAt: editingProduct?.createdAt || new Date().toISOString(),
    }

    let updatedProducts
    if (editingProduct) {
      updatedProducts = products.map((p) => (p.id === editingProduct.id ? productData : p))
      toast({
        title: "Success",
        description: "Product updated successfully and will appear on the website",
      })
    } else {
      updatedProducts = [...products, productData]
      toast({
        title: "Success",
        description: "Product created successfully and will appear on the website",
      })
    }

    try {
      localStorage.setItem("products", JSON.stringify(updatedProducts))
      setProducts(updatedProducts)
      resetForm()
      setIsDialogOpen(false)
    } catch (error) {
      console.error("Failed to save product:", error)
      toast({
        title: "Error",
        description: "Failed to save product. Please try again.",
        variant: "destructive",
      })
    }
  }

  const resetForm = () => {
    setFormData({
      name: "",
      price: "",
      category: "",
      condition: "New",
      description: "",
      stock: "",
      images: [],
    })
    setEditingProduct(null)
  }

  const editProduct = (product: Product) => {
    setEditingProduct(product)
    setFormData({
      name: product.name,
      price: product.price.toString(),
      category: product.category,
      condition: product.condition,
      description: product.description,
      stock: product.stock.toString(),
      images: product.images,
    })
    setIsDialogOpen(true)
  }

  const clearAllProducts = () => {
    if (typeof window === 'undefined') {
      toast({
        title: "Error",
        description: "Cannot clear products in this environment",
        variant: "destructive",
      })
      return
    }

    if (confirm("Are you sure you want to delete ALL products? This action cannot be undone.")) {
      try {
        // Clear products from localStorage
        localStorage.setItem("products", JSON.stringify([]))
        
        // Clear products from any user's cart
        const carts = JSON.parse(localStorage.getItem("carts") || "{}")
        let cartUpdated = false
        
        Object.keys(carts).forEach(userId => {
          if (carts[userId] && carts[userId].length > 0) {
            carts[userId] = []
            cartUpdated = true
          }
        })
        
        if (cartUpdated) {
          localStorage.setItem("carts", JSON.stringify(carts))
        }
        
        // Update state
        setProducts([])
        
        toast({
          title: "Success",
          description: "All products have been deleted successfully",
        })
      } catch (error) {
        console.error("Failed to clear products:", error)
        toast({
          title: "Error",
          description: "Failed to delete all products. Please try again.",
          variant: "destructive",
        })
      }
    }
  }

  const deleteProduct = (id: string) => {
    if (typeof window === 'undefined') {
      toast({
        title: "Error",
        description: "Cannot delete product in this environment",
        variant: "destructive",
      })
      return
    }

    if (confirm("Are you sure you want to delete this product? It will be permanently removed from the website.")) {
      const updatedProducts = products.filter((p) => p.id !== id)
      
      try {
        localStorage.setItem("products", JSON.stringify(updatedProducts))
        setProducts(updatedProducts)
        
        // Also remove from any user's cart
        const carts = JSON.parse(localStorage.getItem("carts") || "{}")
        let cartUpdated = false
        
        Object.keys(carts).forEach(userId => {
          if (carts[userId]) {
            const newCart = carts[userId].filter((item: any) => item.id !== id)
            if (newCart.length !== carts[userId].length) {
              carts[userId] = newCart
              cartUpdated = true
            }
          }
        })
        
        if (cartUpdated) {
          localStorage.setItem("carts", JSON.stringify(carts))
        }
        
        toast({
          title: "Success",
          description: "Product deleted successfully",
        })
      } catch (error) {
        console.error("Error deleting product:", error)
        toast({
          title: "Error",
          description: "Failed to delete product. Please try again.",
          variant: "destructive",
        })
      }
    }
  }

  if (!user) {
    return <div>Loading...</div>
  }

  if (user.role !== "admin") {
    router.push("/")
    return null
  }

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      <AdminSidebar />
      <div className="flex-1 p-4 md:p-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Products Management</h1>
            <p className="text-gray-600 dark:text-gray-300">Manage your product catalog</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
            <Button 
              variant="outline" 
              className="bg-red-600 text-white hover:bg-red-700 hover:text-white"
              onClick={clearAllProducts}
            >
              <Trash2 className="mr-2 h-4 w-4" />
              Clear All Products
            </Button>
            <Button 
              onClick={() => {
                resetForm()
                setIsDialogOpen(true)
              }}
              className="bg-blue-600 hover:bg-blue-700 text-white"
            >
              <Plus className="mr-2 h-4 w-4" />
              Add Product
            </Button>
          </div>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto glass-card">
            <DialogHeader>
                <DialogTitle className="futuristic-font text-xl gradient-text">
                  {editingProduct ? "Edit Product" : "Add New Product"}
                </DialogTitle>
              </DialogHeader>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="name" className="futuristic-font">
                      Product Name *
                    </Label>
                    <Input
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="section-border"
                    />
                  </div>
                  <div>
                    <Label htmlFor="price" className="futuristic-font">
                      Price (USD) *
                    </Label>
                    <Input
                      id="price"
                      name="price"
                      type="number"
                      step="0.01"
                      value={formData.price}
                      onChange={handleInputChange}
                      required
                      className="section-border"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="category" className="futuristic-font">
                      Category *
                    </Label>
                    <Input
                      id="category"
                      name="category"
                      value={formData.category}
                      onChange={handleInputChange}
                      placeholder="e.g., Electric, Gas, Accessories"
                      required
                      className="section-border"
                    />
                  </div>
                  <div>
                    <Label htmlFor="condition" className="futuristic-font">
                      Condition *
                    </Label>
                    <Select
                      value={formData.condition}
                      onValueChange={(value) => setFormData((prev) => ({ ...prev, condition: value }))}
                    >
                      <SelectTrigger className="section-border">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="New">New</SelectItem>
                        <SelectItem value="Used">Used</SelectItem>
                        <SelectItem value="Refurbished">Refurbished</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div>
                  <Label htmlFor="stock" className="futuristic-font">
                    Stock Quantity *
                  </Label>
                  <Input
                    id="stock"
                    name="stock"
                    type="number"
                    value={formData.stock}
                    onChange={handleInputChange}
                    required
                    className="section-border"
                  />
                </div>

                <div>
                  <Label htmlFor="description" className="futuristic-font">
                    Description *
                  </Label>
                  <Textarea
                    id="description"
                    name="description"
                    value={formData.description}
                    onChange={handleInputChange}
                    rows={4}
                    required
                    className="section-border"
                  />
                </div>

                <div>
                  <Label htmlFor="images" className="futuristic-font">
                    Product Images *
                  </Label>
                  <div className="border-2 border-dashed border-primary/30 rounded-lg p-6 text-center glass-card">
                    <Upload className="h-12 w-12 mx-auto mb-4 text-primary" />
                    <p className="text-muted-foreground mb-4">Upload multiple product images</p>
                    <Input
                      id="images"
                      type="file"
                      multiple
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="max-w-xs mx-auto"
                    />
                  </div>
                  {formData.images.length > 0 && (
                    <div className="grid grid-cols-4 gap-3 mt-4">
                      {formData.images.map((image, index) => (
                        <div key={index} className="relative group">
                          <Image
                            src={image || "/placeholder.svg"}
                            alt={`Product ${index + 1}`}
                            width={120}
                            height={120}
                            className="w-full h-24 object-cover rounded-lg border-2 border-primary/20"
                          />
                          <Button
                            type="button"
                            variant="destructive"
                            size="icon"
                            className="absolute -top-2 -right-2 h-6 w-6 opacity-0 group-hover:opacity-100 transition-opacity"
                            onClick={() => removeImage(index)}
                          >
                            <X className="h-3 w-3" />
                          </Button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="flex justify-end space-x-3 pt-4">
                  <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>
                    Cancel
                  </Button>
                  <Button type="submit" className="futuristic-font">
                    {editingProduct ? "Update Product" : "Create Product"}
                  </Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>

        {/* Search */}
        <Card className="mb-6 glass-card section-border">
          <CardContent className="p-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search products by name, category, or description..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 section-border"
              />
            </div>
          </CardContent>
        </Card>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product) => (
            <Card key={product.id} className="glass-card section-border hover:scale-105 transition-all duration-300">
              <div className="relative">
                <Image
                  src={product.image || "/placeholder.svg"}
                  alt={product.name}
                  width={400}
                  height={200}
                  className="w-full h-48 object-cover rounded-t-lg"
                />
                <div className="absolute top-3 left-3 flex gap-2">
                  <Badge variant={product.condition === "New" ? "default" : "secondary"} className="futuristic-font">
                    {product.condition}
                  </Badge>
                  <Badge variant="outline" className="futuristic-font">
                    {product.category}
                  </Badge>
                </div>
              </div>
              <CardContent className="p-4">
                <h3 className="futuristic-font font-semibold mb-2 line-clamp-1">{product.name}</h3>
                <p className="text-muted-foreground text-sm mb-3 line-clamp-2">{product.description}</p>
                <div className="flex justify-between items-center mb-4">
                  <span className="futuristic-font text-xl font-bold text-primary">
                    ${product.price.toLocaleString()}
                  </span>
                  <span className="text-sm text-muted-foreground">Stock: {product.stock}</span>
                </div>
                <div className="flex gap-2">
                  <Button size="sm" variant="outline" onClick={() => editProduct(product)} className="flex-1">
                    <Edit className="h-4 w-4 mr-1" />
                    Edit
                  </Button>
                  <Button size="sm" variant="outline" asChild>
                    <a href={`/product/${product.id}`} target="_blank" rel="noreferrer">
                      <Eye className="h-4 w-4 mr-1" />
                      View
                    </a>
                  </Button>
                  <Button size="sm" variant="destructive" onClick={() => deleteProduct(product.id)}>
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <Card className="glass-card section-border">
            <CardContent className="p-12 text-center">
              <Package className="h-16 w-16 mx-auto mb-4 text-muted-foreground" />
              <h3 className="futuristic-font text-xl font-semibold mb-2">
                {searchTerm ? "No products found" : "No products yet"}
              </h3>
              <p className="text-muted-foreground mb-4">
                {searchTerm
                  ? "Try adjusting your search criteria"
                  : "Start by adding your first product to display on the website"}
              </p>
              {!searchTerm && (
                <Button onClick={() => setIsDialogOpen(true)} className="futuristic-font">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Your First Product
                </Button>
              )}
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}

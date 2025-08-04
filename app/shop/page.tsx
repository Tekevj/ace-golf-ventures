'use client';

import { useState, useEffect } from "react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { ProductCard } from "@/components/product-card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Search, Filter, Package } from "lucide-react";

export interface Product {
  id: string;
  name: string;
  price: number;
  slug: string;
  category: string;
  condition: string;
  description: string;
  stock: number;
  images: string[];
  image?: string; // For backward compatibility with ProductCard
  features: string[];
  isFeatured: boolean;
  rating: number;
  reviewCount: number;
  createdAt?: string;
  updatedAt?: string;
}

interface ShopPageProps {
  initialProducts: Product[];
}

// This is a client component that receives initial data from the server
export default function ShopPage({ initialProducts = [] }: { initialProducts?: Product[] }) {
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>(initialProducts);
  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [conditionFilter, setConditionFilter] = useState("all");
  const [sortBy, setSortBy] = useState("name");
  const [isLoading, setIsLoading] = useState(!initialProducts.length);

  // Fetch products if not provided as props
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch('/api/products');
        const data = await response.json();
        // Ensure all products have required fields with defaults
        const processedProducts = data.map((product: Product) => ({
          ...product,
          images: product.images || [],
          features: product.features || [],
          rating: product.rating || 0,
          reviewCount: product.reviewCount || 0,
          isFeatured: product.isFeatured || false,
          stock: product.stock || 0,
          // Ensure at least one image for the product card
          image: product.images?.[0] || product.image || '/placeholder-product.jpg',
        }));
        setProducts(processedProducts);
        setFilteredProducts(processedProducts);
      } catch (error) {
        console.error('Error fetching products:', error);
      } finally {
        setIsLoading(false);
      }
    };

    if (!initialProducts.length) {
      fetchProducts();
    } else {
      // Process initial products to ensure they have all required fields
      const processedInitialProducts = initialProducts.map((product) => ({
        ...product,
        images: product.images || [],
        features: product.features || [],
        rating: product.rating || 0,
        reviewCount: product.reviewCount || 0,
        isFeatured: product.isFeatured || false,
        stock: product.stock || 0,
        image: product.images?.[0] || product.image || '/placeholder-product.jpg',
      }));
      setProducts(processedInitialProducts);
      setFilteredProducts(processedInitialProducts);
      setIsLoading(false);
    }
  }, [initialProducts]);

  // Extract unique categories and conditions from products
  const categories = Array.from(new Set(products.map(p => p.category))).filter(Boolean);
  const conditions = Array.from(new Set(products.map(p => p.condition))).filter(Boolean);
  
  // Add default options
  if (categories.length === 0) {
    categories.push('Drivers', 'Irons', 'Putters', 'Wedges', 'Balls', 'Accessories');
  }
  if (conditions.length === 0) {
    conditions.push('New', 'Used - Like New', 'Used - Good', 'Used - Fair');
  }

  // Update filtered products when filters change
  useEffect(() => {
    if (!products.length) return;
    
    const filtered = products.filter((product) => {
      const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesCategory = categoryFilter === "all" || product.category === categoryFilter;
      const matchesCondition = conditionFilter === "all" || product.condition === conditionFilter;
      
      return matchesSearch && matchesCategory && matchesCondition;
    });
    
    const sorted = [...filtered].sort((a, b) => {
      if (sortBy === "name") return a.name.localeCompare(b.name);
      if (sortBy === "price") return a.price - b.price;
      if (sortBy === "newest" && a.createdAt && b.createdAt) {
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      }
      return 0;
    });
    
    setFilteredProducts(sorted);
  }, [products, searchTerm, categoryFilter, conditionFilter, sortBy]);

  useEffect(() => {
    const filtered = initialProducts.filter((product: Product) => {
      const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesCategory = categoryFilter === "all" || product.category === categoryFilter;
      const matchesCondition = conditionFilter === "all" || product.condition === conditionFilter;
      
      return matchesSearch && matchesCategory && matchesCondition;
    });
    
    const sorted = [...filtered].sort((a: Product, b: Product) => {
      if (sortBy === "name") return a.name.localeCompare(b.name);
      if (sortBy === "price") return a.price - b.price;
      if (sortBy === "newest" && a.createdAt && b.createdAt) {
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      }
      return 0;
    });
    
    setFilteredProducts(sorted);
  }, [initialProducts, searchTerm, categoryFilter, conditionFilter, sortBy]);

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navbar />
      <main className="pt-20 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
            <div>
              <h1 className="text-3xl font-bold mb-2">Our Golf Carts</h1>
              <p className="text-gray-400">Find the perfect golf cart for your needs</p>
            </div>
            <div className="w-full md:w-auto">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  type="text"
                  placeholder="Search products..."
                  className="pl-10 w-full md:w-64 bg-gray-800 border-gray-700 text-white"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Filters */}
            <div className="lg:col-span-1 space-y-6">
              <Card className="bg-gray-800 border-gray-700">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-white">
                    <Filter className="h-5 w-5" />
                    <span>Filters</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium mb-2 text-gray-300">Category</label>
                    <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                      <SelectTrigger className="bg-gray-700 border-gray-600 text-white">
                        <SelectValue placeholder="Select category" />
                      </SelectTrigger>
                      <SelectContent className="bg-gray-800 border-gray-700">
                        <SelectItem value="all">All Categories</SelectItem>
                        {categories.map((category) => (
                          <SelectItem key={category} value={category} className="hover:bg-gray-700">
                            {category}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2 text-gray-300">Condition</label>
                    <Select value={conditionFilter} onValueChange={setConditionFilter}>
                      <SelectTrigger className="bg-gray-700 border-gray-600 text-white">
                        <SelectValue placeholder="Select condition" />
                      </SelectTrigger>
                      <SelectContent className="bg-gray-800 border-gray-700">
                        <SelectItem value="all">All Conditions</SelectItem>
                        {conditions.map((condition) => (
                          <SelectItem key={condition} value={condition} className="hover:bg-gray-700">
                            {condition}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2 text-gray-300">Sort By</label>
                    <Select value={sortBy} onValueChange={setSortBy}>
                      <SelectTrigger className="bg-gray-700 border-gray-600 text-white">
                        <SelectValue placeholder="Sort by" />
                      </SelectTrigger>
                      <SelectContent className="bg-gray-800 border-gray-700">
                        <SelectItem value="name" className="hover:bg-gray-700">Name (A-Z)</SelectItem>
                        <SelectItem value="price" className="hover:bg-gray-700">Price (Low to High)</SelectItem>
                        <SelectItem value="newest" className="hover:bg-gray-700">Newest First</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Products Grid */}
            <div className="lg:col-span-3">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
                <p className="text-gray-400">
                  Showing <span className="font-medium text-white">{filteredProducts.length}</span> products
                </p>
              </div>

              {isLoading ? (
                <div className="flex items-center justify-center py-12">
                  <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
                </div>
              ) : filteredProducts.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredProducts.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <Package className="mx-auto h-12 w-12 text-gray-400" />
                  <h3 className="mt-2 text-lg font-medium text-white">No products found</h3>
                  <p className="mt-1 text-sm text-gray-400">
                    Try adjusting your search or filter to find what you're looking for.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

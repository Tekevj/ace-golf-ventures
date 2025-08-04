"use client"
import { useState, useEffect } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { User, Package, Clock, Settings, Mail, Phone, MapPin, ShoppingBag, Calendar, CreditCard, Truck, CheckCircle } from "lucide-react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { useToast } from "@/hooks/use-toast"
import { useAuth } from "@/components/auth-provider"

interface UserProfile {
  id: string
  name: string
  email: string
  phone: string
  address: string
  bio: string
  role: "user" | "admin"
  status: "active" | "suspended"
  joinDate: string
  lastModified?: string
  isModified?: boolean
}

interface OrderItem {
  id: string
  name: string
  price: number
  quantity: number
  image: string
}

interface Order {
  id: string
  userId: string
  items: OrderItem[]
  total: number
  status: "pending" | "processing" | "shipped" | "delivered"
  createdAt: string
  paymentMethod: string
  customerInfo: {
    fullName: string
    email: string
    phone: string
    address: string
    city: string
    zipCode: string
    paymentMethod: string
  }
}

export default function Dashboard() {
  const { toast } = useToast()
  const router = useRouter()
  const { user } = useAuth()
  
  const [profile, setProfile] = useState<UserProfile>({
    id: user?.id || "",
    name: user?.name || "",
    email: user?.email || "",
    phone: "",
    address: "",
    bio: "",
    role: user?.role || "user",
    status: user?.status || "active",
    joinDate: user?.createdAt || new Date().toISOString(),
  })

  const [orders, setOrders] = useState<Order[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    if (!user) {
      router.push("/signin")
      return
    }

    // Load user profile from localStorage
    const savedProfile = localStorage.getItem(`profile_${user.email}`)
    if (savedProfile) {
      setProfile(JSON.parse(savedProfile))
    } else {
      setProfile(prev => ({
        ...prev,
        id: user.id,
        name: user.name || "",
        email: user.email || "",
        role: user.role || "user",
        status: user.status || "active",
        joinDate: user.createdAt || new Date().toISOString()
      }))
    }

    // Load user's orders
    const allOrders = JSON.parse(localStorage.getItem("orders") || "[]")
    const userOrders = allOrders.filter((order: Order) => order.userId === user.id)
    setOrders(userOrders)
    setIsLoading(false)
  }, [user, router])

  const handleInputChange = (field: keyof UserProfile, value: string) => {
    const updatedProfile = {
      ...profile,
      [field]: value,
      lastModified: new Date().toISOString(),
      isModified: true,
    }

    setProfile(updatedProfile)

    // Auto-save to localStorage
    localStorage.setItem(`profile_${profile.email}`, JSON.stringify(updatedProfile))

    // Update users list for admin visibility
    const users = JSON.parse(localStorage.getItem("users") || "[]")
    const userIndex = users.findIndex((u: any) => u.email === profile.email)
    if (userIndex !== -1) {
      users[userIndex] = { ...users[userIndex], ...updatedProfile }
      localStorage.setItem("users", JSON.stringify(users))
    }

    toast({
      title: "Profile Updated",
      description: "Your changes have been saved automatically.",
    })
  }

  const formatDate = (dateString: string) => {
    const options: Intl.DateTimeFormatOptions = { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }
    return new Date(dateString).toLocaleDateString('en-US', options)
  }

  const getStatusBadge = (status: string) => {
    const variants: Record<string, "default" | "secondary" | "destructive" | "outline"> = {
      pending: "outline",
      processing: "secondary",
      shipped: "default",
      delivered: "default",
    }
    return <Badge variant={variants[status] || "default"}>{status}</Badge>
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      <Navbar />

      <div className="container mx-auto px-4 py-8 mt-20">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-2 font-orbitron">User Dashboard</h1>
          <p className="text-slate-600 dark:text-slate-300">Manage your profile and view your orders</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Profile Section */}
          <div className="lg:col-span-2">
            <Card className="border-2 border-slate-200 dark:border-slate-700 shadow-lg">
              <CardHeader className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-slate-800 dark:to-slate-700">
                <CardTitle className="flex items-center gap-2 text-slate-900 dark:text-white">
                  <User className="h-5 w-5" />
                  Profile Information
                  {profile.isModified && (
                    <Badge variant="secondary" className="ml-2">
                      Modified
                    </Badge>
                  )}
                </CardTitle>
                <CardDescription>Update your personal information and preferences</CardDescription>
              </CardHeader>
              <CardContent className="p-6 space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-slate-700 dark:text-slate-300">
                      <User className="h-4 w-4 inline mr-2" />
                      Full Name
                    </Label>
                    <Input
                      id="name"
                      value={profile.name}
                      onChange={(e) => handleInputChange("name", e.target.value)}
                      className="border-2 focus:border-blue-500"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-slate-700 dark:text-slate-300">
                      <Mail className="h-4 w-4 inline mr-2" />
                      Email Address
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      value={profile.email}
                      onChange={(e) => handleInputChange("email", e.target.value)}
                      className="border-2 focus:border-blue-500"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="phone" className="text-slate-700 dark:text-slate-300">
                      <Phone className="h-4 w-4 inline mr-2" />
                      Phone Number
                    </Label>
                    <Input
                      id="phone"
                      value={profile.phone}
                      onChange={(e) => handleInputChange("phone", e.target.value)}
                      className="border-2 focus:border-blue-500"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="address" className="text-slate-700 dark:text-slate-300">
                      <MapPin className="h-4 w-4 inline mr-2" />
                      Address
                    </Label>
                    <Input
                      id="address"
                      value={profile.address}
                      onChange={(e) => handleInputChange("address", e.target.value)}
                      className="border-2 focus:border-blue-500"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="bio" className="text-slate-700 dark:text-slate-300">
                    Bio
                  </Label>
                  <Textarea
                    id="bio"
                    value={profile.bio}
                    onChange={(e) => handleInputChange("bio", e.target.value)}
                    className="border-2 focus:border-blue-500 min-h-[100px]"
                    placeholder="Tell us about yourself..."
                  />
                </div>

                {profile.lastModified && (
                  <div className="text-sm text-slate-500 dark:text-slate-400">
                    Last modified: {new Date(profile.lastModified).toLocaleString()}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Account Stats */}
          <div className="space-y-6">
            <Card className="border-2 border-slate-200 dark:border-slate-700 shadow-lg">
              <CardHeader className="bg-gradient-to-r from-green-50 to-emerald-50 dark:from-slate-800 dark:to-slate-700">
                <CardTitle className="flex items-center gap-2 text-slate-900 dark:text-white">
                  <Settings className="h-5 w-5" />
                  Account Status
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-slate-600 dark:text-slate-300">Role:</span>
                  <Badge variant={profile.role === "admin" ? "default" : "secondary"}>{profile.role}</Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-600 dark:text-slate-300">Status:</span>
                  <Badge variant={profile.status === "active" ? "default" : "destructive"}>{profile.status}</Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-600 dark:text-slate-300">Member since:</span>
                  <span className="text-slate-900 dark:text-white">
                    {new Date(profile.joinDate).toLocaleDateString()}
                  </span>
                </div>
              </CardContent>
            </Card>

            <Card className="border-2 border-slate-200 dark:border-slate-700 shadow-lg">
              <CardHeader className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-slate-800 dark:to-slate-700">
                <CardTitle className="flex items-center gap-2 text-slate-900 dark:text-white">
                  <Package className="h-5 w-5" />
                  Order Summary
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-slate-600 dark:text-slate-300">Total Orders:</span>
                  <span className="text-2xl font-bold text-slate-900 dark:text-white">{orders.length}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-600 dark:text-slate-300">Total Spent:</span>
                  <span className="text-2xl font-bold text-green-600">
                    ${orders.reduce((sum, order) => sum + order.total, 0).toLocaleString()}
                  </span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Orders Section */}
        <Card className="mt-8 border-2 border-slate-200 dark:border-slate-700 shadow-lg">
          <CardHeader className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-slate-800 dark:to-slate-700">
            <CardTitle className="flex items-center gap-2 text-slate-900 dark:text-white">
              <Package className="h-5 w-5" />
              Order History
            </CardTitle>
            <CardDescription>View and track your recent orders</CardDescription>
          </CardHeader>
          <CardContent className="p-6">
            {isLoading ? (
              <div className="flex justify-center py-8">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
              </div>
            ) : orders.length === 0 ? (
              <div className="text-center py-8">
                <Package className="h-12 w-12 mx-auto text-gray-400" />
                <h3 className="mt-2 text-sm font-medium text-gray-900 dark:text-gray-100">No orders yet</h3>
                <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                  You haven't placed any orders yet. Start shopping to see your orders here.
                </p>
                <div className="mt-6">
                  <Link
                    href="/shop"
                    className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                  >
                    <ShoppingBag className="-ml-1 mr-2 h-5 w-5" aria-hidden="true" />
                    Start Shopping
                  </Link>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                {orders.map((order) => (
                  <div key={order.id} className="border-2 border-slate-100 dark:border-slate-700 rounded-lg p-4 hover:shadow-md transition-shadow">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                      <div className="mb-2 sm:mb-0">
                        <p className="font-semibold text-slate-900 dark:text-white">
                          Order #{order.id.slice(0, 8).toUpperCase()}
                        </p>
                        <div className="flex items-center text-sm text-slate-600 dark:text-slate-300 mt-1">
                          <Calendar className="h-4 w-4 mr-1" />
                          {formatDate(order.createdAt)}
                        </div>
                      </div>
                      <div className="text-left sm:text-right">
                        <p className="font-bold text-slate-900 dark:text-white">
                          ${order.total.toFixed(2)}
                        </p>
                        <div className="mt-1">{getStatusBadge(order.status)}</div>
                      </div>
                    </div>
                    <div className="mt-3 pt-3 border-t border-slate-200 dark:border-slate-700">
                      <div className="flex flex-wrap items-center gap-4 text-sm text-slate-600 dark:text-slate-300">
                        <div className="flex items-center">
                          <CreditCard className="h-4 w-4 mr-1" />
                          {order.paymentMethod}
                        </div>
                        <div className="flex items-center">
                          <Truck className="h-4 w-4 mr-1" />
                          {order.status === 'delivered' ? 'Delivered' : 'In Transit'}
                        </div>
                      </div>
                      <div className="mt-2 flex flex-wrap gap-2">
                        {order.items.slice(0, 3).map((item, idx) => (
                          <div key={idx} className="text-xs text-slate-500 dark:text-slate-400">
                            {item.name} × {item.quantity}
                          </div>
                        ))}
                        {order.items.length > 3 && (
                          <span className="text-xs text-slate-500 dark:text-slate-400">
                            +{order.items.length - 3} more
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="mt-3 pt-3 border-t dark:border-slate-700 flex justify-end">
                      <Button variant="outline" size="sm" asChild>
                        <Link href={`/orders/${order.id}`}>
                          View Details
                        </Link>
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      <Footer />
    </div>
  )
}

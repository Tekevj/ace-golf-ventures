"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/components/auth-provider"
import { AdminSidebar } from "@/components/admin-sidebar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ShoppingCart, Users, Package, DollarSign } from "lucide-react"

export default function AdminDashboard() {
  const { user } = useAuth()
  const router = useRouter()
  const [stats, setStats] = useState({
    totalOrders: 0,
    totalUsers: 0,
    totalProducts: 0,
    totalRevenue: 0,
  })

  useEffect(() => {
    if (!user || user.role !== "admin") {
      router.push("/signin")
      return
    }

    // Calculate stats
    const orders = JSON.parse(localStorage.getItem("orders") || "[]")
    const users = JSON.parse(localStorage.getItem("users") || "[]")
    const products = JSON.parse(localStorage.getItem("products") || "[]")
    
    // Filter out any products that don't have at least 1 image
    const validProducts = products.filter((p: any) => p.images && p.images.length >= 1)
    
    // Update localStorage to remove invalid products if needed
    if (validProducts.length !== products.length) {
      localStorage.setItem("products", JSON.stringify(validProducts))
    }

    const revenue = orders.reduce((sum: number, order: any) => sum + order.total, 0)

    // Get unique users from orders
    const orderUsers = new Set(orders.map((order: any) => order.userId))
    const totalUniqueUsers = new Set([...users.map((u: any) => u.id), ...Array.from(orderUsers)]).size

    setStats({
      totalOrders: orders.length,
      totalUsers: totalUniqueUsers,
      totalProducts: validProducts.length,
      totalRevenue: revenue,
    })
  }, [user, router])

  if (!user || user.role !== "admin") {
    return <div>Loading...</div>
  }

  return (
    <div className="flex min-h-screen">
      <AdminSidebar />
      <div className="flex-1 p-8">
        <div className="mb-8">
          <h1 className="futuristic-font text-3xl font-bold gradient-text">Admin Dashboard</h1>
          <p className="text-muted-foreground">Welcome back, {user.name}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="section-border">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Orders</CardTitle>
              <ShoppingCart className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalOrders}</div>
            </CardContent>
          </Card>

          <Card className="section-border">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Users</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalUsers}</div>
            </CardContent>
          </Card>

          <Card className="section-border">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Products</CardTitle>
              <Package className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalProducts}</div>
            </CardContent>
          </Card>

          <Card className="section-border">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">${stats.totalRevenue.toLocaleString()}</div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="section-border">
            <CardHeader>
              <CardTitle>Recent Orders</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {JSON.parse(localStorage.getItem("orders") || "[]")
                  .slice(-5)
                  .map((order: any) => (
                    <div key={order.id} className="flex justify-between items-center">
                      <div>
                        <p className="font-medium">{order.id}</p>
                        <p className="text-sm text-muted-foreground">
                          {new Date(order.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="font-medium">${order.total.toLocaleString()}</p>
                        <Badge variant="outline">{order.status}</Badge>
                      </div>
                    </div>
                  ))}
              </div>
            </CardContent>
          </Card>

          <Card className="section-border">
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">
                  Use the sidebar to navigate to different admin sections:
                </p>
                <ul className="text-sm space-y-1">
                  <li>• Manage products and inventory</li>
                  <li>• View and update orders</li>
                  <li>• Manage user accounts</li>
                  <li>• Respond to customer messages</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

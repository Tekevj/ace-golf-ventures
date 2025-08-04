"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/components/auth-provider"
import { AdminSidebar } from "@/components/admin-sidebar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { useToast } from "@/hooks/use-toast"
import { Trash2, Edit, Search, Users, Shield, ShieldOff } from "lucide-react"

interface User {
  id: string
  name: string
  email: string
  role: "user" | "admin"
  status: "active" | "suspended"
  createdAt: string
  phone?: string
  address?: string
  bio?: string
}

export default function UsersManagement() {
  const { user } = useAuth()
  const router = useRouter()
  const { toast } = useToast()
  const [users, setUsers] = useState<User[]>([])
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedUser, setSelectedUser] = useState<User | null>(null)
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)

  useEffect(() => {
    if (!user || user.role !== "admin") {
      router.push("/signin")
      return
    }
    loadUsers()
  }, [user, router])

  const loadUsers = () => {
    const savedUsers = localStorage.getItem("users")
    const usersList = savedUsers ? JSON.parse(savedUsers) : []
    setUsers(usersList)
  }

  const filteredUsers = users.filter(
    (userData) =>
      userData.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      userData.email.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const updateUserStatus = (userId: string, newStatus: "active" | "suspended") => {
    if (userId === "admin-1") {
      toast({
        title: "Error",
        description: "Cannot modify admin account status",
        variant: "destructive",
      })
      return
    }

    const updatedUsers = users.map((u) => (u.id === userId ? { ...u, status: newStatus } : u))
    localStorage.setItem("users", JSON.stringify(updatedUsers))
    setUsers(updatedUsers)

    toast({
      title: "Success",
      description: `User ${newStatus === "suspended" ? "suspended" : "activated"} successfully`,
    })
  }

  const updateUserRole = (userId: string, newRole: "user" | "admin") => {
    if (userId === "admin-1") {
      toast({
        title: "Error",
        description: "Cannot modify admin account role",
        variant: "destructive",
      })
      return
    }

    const updatedUsers = users.map((u) => (u.id === userId ? { ...u, role: newRole } : u))
    localStorage.setItem("users", JSON.stringify(updatedUsers))

    // Update current user session if they're updating their own role
    const currentUser = JSON.parse(localStorage.getItem("currentUser") || "{}")
    if (currentUser.id === userId) {
      const updatedCurrentUser = { ...currentUser, role: newRole }
      localStorage.setItem("currentUser", JSON.stringify(updatedCurrentUser))
    }

    setUsers(updatedUsers)

    toast({
      title: "Success",
      description: `User role updated to ${newRole}`,
    })
  }

  const deleteUser = (userId: string) => {
    if (userId === "admin-1") {
      toast({
        title: "Error",
        description: "Cannot delete admin account",
        variant: "destructive",
      })
      return
    }

    if (confirm("Are you sure you want to delete this user? This action cannot be undone.")) {
      const updatedUsers = users.filter((u) => u.id !== userId)
      localStorage.setItem("users", JSON.stringify(updatedUsers))
      setUsers(updatedUsers)

      toast({
        title: "Success",
        description: "User deleted successfully",
      })
    }
  }

  const handleEditUser = (userData: User) => {
    setSelectedUser(userData)
    setIsEditDialogOpen(true)
  }

  const saveUserChanges = () => {
    if (!selectedUser) return

    const updatedUsers = users.map((u) => (u.id === selectedUser.id ? selectedUser : u))
    localStorage.setItem("users", JSON.stringify(updatedUsers))
    setUsers(updatedUsers)
    setIsEditDialogOpen(false)
    setSelectedUser(null)

    toast({
      title: "Success",
      description: "User information updated successfully",
    })
  }

  if (!user || user.role !== "admin") {
    return <div>Loading...</div>
  }

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      <AdminSidebar />
      <div className="flex-1 p-8">
        <div className="mb-8">
          <h1 className="futuristic-font text-4xl font-bold gradient-text mb-2">Users Management</h1>
          <p className="text-muted-foreground">Manage user accounts, roles, and permissions</p>
        </div>

        {/* Search */}
        <Card className="mb-6 glass-card section-border">
          <CardContent className="p-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search users by name or email..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 section-border"
              />
            </div>
          </CardContent>
        </Card>

        {/* Users Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredUsers.map((userData) => (
            <Card key={userData.id} className="glass-card section-border hover:scale-105 transition-all duration-300">
              <CardHeader className="pb-3">
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="futuristic-font text-lg">{userData.name}</CardTitle>
                    <p className="text-sm text-muted-foreground">{userData.email}</p>
                    {userData.createdAt && (
                      <p className="text-xs text-muted-foreground mt-1">
                        Joined: {new Date(userData.createdAt).toLocaleDateString()}
                      </p>
                    )}
                  </div>
                  <div className="flex flex-col gap-1">
                    <Badge
                      variant={userData.role === "admin" ? "default" : "secondary"}
                      className="futuristic-font text-xs"
                    >
                      {userData.role}
                    </Badge>
                    <Badge
                      variant={userData.status === "active" ? "default" : "destructive"}
                      className="futuristic-font text-xs"
                    >
                      {userData.status}
                    </Badge>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                {userData.phone && <p className="text-sm text-muted-foreground">📞 {userData.phone}</p>}
                {userData.address && (
                  <p className="text-sm text-muted-foreground line-clamp-1">📍 {userData.address}</p>
                )}
                {userData.bio && <p className="text-sm text-muted-foreground line-clamp-2">💬 {userData.bio}</p>}

                <div className="space-y-2">
                  <Select
                    value={userData.role}
                    onValueChange={(value: "user" | "admin") => updateUserRole(userData.id, value)}
                    disabled={userData.id === "admin-1"}
                  >
                    <SelectTrigger className="section-border">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="user">User</SelectItem>
                      <SelectItem value="admin">Admin</SelectItem>
                    </SelectContent>
                  </Select>

                  <div className="flex gap-2">
                    <Button size="sm" variant="outline" onClick={() => handleEditUser(userData)} className="flex-1">
                      <Edit className="h-3 w-3 mr-1" />
                      Edit
                    </Button>

                    {userData.status === "active" ? (
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => updateUserStatus(userData.id, "suspended")}
                        disabled={userData.id === "admin-1"}
                        className="text-red-600 border-red-200 hover:border-red-300"
                      >
                        <ShieldOff className="h-3 w-3" />
                      </Button>
                    ) : (
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => updateUserStatus(userData.id, "active")}
                        className="text-green-600 border-green-200 hover:border-green-300"
                      >
                        <Shield className="h-3 w-3" />
                      </Button>
                    )}

                    <Button
                      size="sm"
                      variant="destructive"
                      onClick={() => deleteUser(userData.id)}
                      disabled={userData.id === "admin-1"}
                    >
                      <Trash2 className="h-3 w-3" />
                    </Button>
                  </div>
                </div>

                {userData.status === "suspended" && (
                  <div className="mt-3 p-2 bg-red-50 dark:bg-red-900/20 rounded text-sm text-red-600 dark:text-red-400">
                    ⚠️ This user is suspended and cannot access their account.
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredUsers.length === 0 && (
          <Card className="glass-card section-border">
            <CardContent className="p-12 text-center">
              <Users className="h-16 w-16 mx-auto mb-4 text-muted-foreground" />
              <h3 className="futuristic-font text-xl font-semibold mb-2">
                {searchTerm ? "No users found" : "No users yet"}
              </h3>
              <p className="text-muted-foreground">
                {searchTerm
                  ? "Try adjusting your search criteria"
                  : "Users will appear here when they register on the website"}
              </p>
            </CardContent>
          </Card>
        )}

        {/* Edit User Dialog */}
        <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
          <DialogContent className="max-w-md glass-card">
            <DialogHeader>
              <DialogTitle className="futuristic-font gradient-text">Edit User Information</DialogTitle>
            </DialogHeader>

            {selectedUser && (
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="edit-name" className="futuristic-font">
                    Name
                  </Label>
                  <Input
                    id="edit-name"
                    value={selectedUser.name}
                    onChange={(e) => setSelectedUser({ ...selectedUser, name: e.target.value })}
                    className="section-border"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="edit-email" className="futuristic-font">
                    Email
                  </Label>
                  <Input
                    id="edit-email"
                    type="email"
                    value={selectedUser.email}
                    onChange={(e) => setSelectedUser({ ...selectedUser, email: e.target.value })}
                    className="section-border"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="edit-phone" className="futuristic-font">
                    Phone
                  </Label>
                  <Input
                    id="edit-phone"
                    value={selectedUser.phone || ""}
                    onChange={(e) => setSelectedUser({ ...selectedUser, phone: e.target.value })}
                    className="section-border"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="edit-address" className="futuristic-font">
                    Address
                  </Label>
                  <Input
                    id="edit-address"
                    value={selectedUser.address || ""}
                    onChange={(e) => setSelectedUser({ ...selectedUser, address: e.target.value })}
                    className="section-border"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="edit-bio" className="futuristic-font">
                    Bio
                  </Label>
                  <Textarea
                    id="edit-bio"
                    value={selectedUser.bio || ""}
                    onChange={(e) => setSelectedUser({ ...selectedUser, bio: e.target.value })}
                    className="min-h-[80px] section-border"
                  />
                </div>

                <div className="flex justify-end gap-2 pt-4">
                  <Button variant="outline" onClick={() => setIsEditDialogOpen(false)}>
                    Cancel
                  </Button>
                  <Button onClick={saveUserChanges} className="futuristic-font">
                    Save Changes
                  </Button>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </div>
  )
}

"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/components/auth-provider"
import { AdminSidebar } from "@/components/admin-sidebar"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useToast } from "@/hooks/use-toast"
import { Send, MessageCircle, User } from "lucide-react"

interface Message {
  id: string
  userId: string
  userName: string
  userEmail: string
  message: string
  response?: string
  status: "unread" | "read" | "responded"
  timestamp: string
}

export default function MessagesManagement() {
  const { user } = useAuth()
  const router = useRouter()
  const { toast } = useToast()
  const [messages, setMessages] = useState<Message[]>([])
  const [selectedMessage, setSelectedMessage] = useState<Message | null>(null)
  const [response, setResponse] = useState("")

  useEffect(() => {
    if (!user || user.role !== "admin") {
      router.push("/signin")
      return
    }

    loadMessages()
  }, [user, router])

  const loadMessages = () => {
    const savedMessages = localStorage.getItem("adminMessages")
    if (savedMessages) {
      setMessages(JSON.parse(savedMessages))
    } else {
      // Initialize with sample messages
      const sampleMessages: Message[] = [
        {
          id: "msg-1",
          userId: "user-1",
          userName: "John Doe",
          userEmail: "john@example.com",
          message: "Hi, I'm interested in the Elite Pro Golf Cart. Can you tell me more about the warranty?",
          status: "unread",
          timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
        },
        {
          id: "msg-2",
          userId: "user-2",
          userName: "Sarah Smith",
          userEmail: "sarah@example.com",
          message: "Do you offer financing options for golf carts?",
          status: "read",
          timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
        },
      ]
      localStorage.setItem("adminMessages", JSON.stringify(sampleMessages))
      setMessages(sampleMessages)
    }
  }

  const markAsRead = (messageId: string) => {
    const updatedMessages = messages.map((msg) => (msg.id === messageId ? { ...msg, status: "read" as const } : msg))
    localStorage.setItem("adminMessages", JSON.stringify(updatedMessages))
    setMessages(updatedMessages)
  }

  const sendResponse = (messageId: string) => {
    if (!response.trim()) {
      toast({
        title: "Error",
        description: "Please enter a response",
        variant: "destructive",
      })
      return
    }

    const updatedMessages = messages.map((msg) =>
      msg.id === messageId ? { ...msg, response, status: "responded" as const } : msg,
    )

    localStorage.setItem("adminMessages", JSON.stringify(updatedMessages))
    setMessages(updatedMessages)
    setResponse("")
    setSelectedMessage(null)

    toast({
      title: "Success",
      description: "Response sent successfully",
    })
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "unread":
        return "bg-red-500"
      case "read":
        return "bg-yellow-500"
      case "responded":
        return "bg-green-500"
      default:
        return "bg-gray-500"
    }
  }

  const unreadCount = messages.filter((msg) => msg.status === "unread").length

  if (!user || user.role !== "admin") {
    return <div>Loading...</div>
  }

  return (
    <div className="flex min-h-screen">
      <AdminSidebar />
      <div className="flex-1 p-8">
        <div className="mb-8">
          <div className="flex items-center gap-4">
            <h1 className="futuristic-font text-3xl font-bold gradient-text">Messages Management</h1>
            {unreadCount > 0 && <Badge className="bg-red-500">{unreadCount} unread</Badge>}
          </div>
          <p className="text-muted-foreground">Manage customer messages and inquiries</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Messages List */}
          <div className="space-y-4">
            <h2 className="text-xl font-semibold">Customer Messages</h2>
            {messages.map((message) => (
              <Card
                key={message.id}
                className={`section-border cursor-pointer transition-colors ${
                  selectedMessage?.id === message.id ? "ring-2 ring-primary" : ""
                }`}
                onClick={() => {
                  setSelectedMessage(message)
                  if (message.status === "unread") {
                    markAsRead(message.id)
                  }
                }}
              >
                <CardContent className="p-4">
                  <div className="flex justify-between items-start mb-2">
                    <div className="flex items-center gap-2">
                      <User className="h-4 w-4" />
                      <span className="font-semibold">{message.userName}</span>
                    </div>
                    <Badge className={getStatusColor(message.status)}>{message.status}</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground mb-2">{message.userEmail}</p>
                  <p className="text-sm line-clamp-2 mb-2">{message.message}</p>
                  <p className="text-xs text-muted-foreground">{new Date(message.timestamp).toLocaleString()}</p>
                </CardContent>
              </Card>
            ))}

            {messages.length === 0 && (
              <div className="text-center py-12">
                <MessageCircle className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">No messages yet</p>
              </div>
            )}
          </div>

          {/* Message Detail & Response */}
          <div>
            {selectedMessage ? (
              <Card className="section-border">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <User className="h-5 w-5" />
                    {selectedMessage.userName}
                  </CardTitle>
                  <p className="text-sm text-muted-foreground">{selectedMessage.userEmail}</p>
                  <p className="text-xs text-muted-foreground">
                    {new Date(selectedMessage.timestamp).toLocaleString()}
                  </p>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h4 className="font-semibold mb-2">Customer Message:</h4>
                    <div className="p-3 bg-muted rounded-lg">
                      <p className="text-sm">{selectedMessage.message}</p>
                    </div>
                  </div>

                  {selectedMessage.response && (
                    <div>
                      <h4 className="font-semibold mb-2">Your Response:</h4>
                      <div className="p-3 bg-primary/10 rounded-lg">
                        <p className="text-sm">{selectedMessage.response}</p>
                      </div>
                    </div>
                  )}

                  {selectedMessage.status !== "responded" && (
                    <div>
                      <h4 className="font-semibold mb-2">Send Response:</h4>
                      <div className="space-y-2">
                        <Input
                          placeholder="Type your response..."
                          value={response}
                          onChange={(e) => setResponse(e.target.value)}
                          onKeyPress={(e) => {
                            if (e.key === "Enter") {
                              sendResponse(selectedMessage.id)
                            }
                          }}
                        />
                        <Button onClick={() => sendResponse(selectedMessage.id)} className="w-full">
                          <Send className="h-4 w-4 mr-2" />
                          Send Response
                        </Button>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            ) : (
              <Card className="section-border">
                <CardContent className="p-12 text-center">
                  <MessageCircle className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground">Select a message to view details and respond</p>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

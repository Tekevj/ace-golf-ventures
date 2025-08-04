"use client"

import { useState } from "react"
import { MessageCircle, X, Send } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useAuth } from "@/components/auth-provider"
import { useToast } from "@/hooks/use-toast"

export function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false)
  const [message, setMessage] = useState("")
  const [messages, setMessages] = useState([
    { id: 1, text: "Hello! How can I help you today?", sender: "admin", timestamp: new Date() },
  ])
  const { user } = useAuth()
  const { toast } = useToast()

  const sendMessage = () => {
    if (!message.trim()) return

    if (!user) {
      toast({
        title: "Authentication Required",
        description: "Please sign in to use the chat feature.",
        variant: "destructive",
      })
      return
    }

    const newMessage = {
      id: messages.length + 1,
      text: message,
      sender: "user",
      timestamp: new Date(),
    }

    setMessages([...messages, newMessage])

    // Save message to admin dashboard
    const chatMessages = JSON.parse(localStorage.getItem("chatMessages") || "[]")
    chatMessages.push({
      id: `msg-${Date.now()}`,
      userId: user.id,
      userName: user.name,
      userEmail: user.email,
      message: message,
      timestamp: new Date().toISOString(),
      status: "unread",
    })
    localStorage.setItem("chatMessages", JSON.stringify(chatMessages))

    setMessage("")

    // Simulate admin response
    setTimeout(() => {
      const adminResponse = {
        id: messages.length + 2,
        text: "Thank you for your message! Our team will get back to you shortly.",
        sender: "admin",
        timestamp: new Date(),
      }
      setMessages((prev) => [...prev, adminResponse])
    }, 1000)

    toast({
      title: "Message Sent",
      description: "Your message has been sent to our support team.",
    })
  }

  return (
    <div className="chat-widget">
      {/* Chat Button */}
      <Button
        onClick={() => setIsOpen(!isOpen)}
        size="icon"
        className="chat-bubble rounded-full shadow-2xl animate-pulse btn-3d"
      >
        {isOpen ? <X className="h-5 w-5" /> : <MessageCircle className="h-5 w-5" />}
      </Button>

      {/* Chat Window */}
      {isOpen && (
        <Card className="absolute bottom-16 left-0 w-80 h-96 shadow-2xl glass-card section-border">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm futuristic-font gradient-text">Live Chat Support</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col h-full">
            {/* Messages */}
            <div className="flex-1 overflow-y-auto space-y-2 mb-4">
              {messages.map((msg) => (
                <div key={msg.id} className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}>
                  <div
                    className={`max-w-xs px-3 py-2 rounded-lg text-sm ${
                      msg.sender === "user" ? "bg-primary text-primary-foreground" : "bg-muted glass-card"
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}
            </div>

            {/* Input */}
            <div className="flex space-x-2">
              <Input
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Type your message..."
                onKeyPress={(e) => e.key === "Enter" && sendMessage()}
                className="flex-1 section-border"
              />
              <Button size="icon" onClick={sendMessage} className="btn-3d">
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}

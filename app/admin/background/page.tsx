"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/components/auth-provider"
import { AdminSidebar } from "@/components/admin-sidebar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useToast } from "@/hooks/use-toast"
import { Image as ImageIcon, Upload } from "lucide-react"
import Image from "next/image"

export default function BackgroundSettings() {
  const { user } = useAuth()
  const router = useRouter()
  const { toast } = useToast()
  const [backgroundImage, setBackgroundImage] = useState<string | null>(null)
  const [isUploading, setIsUploading] = useState(false)

  useEffect(() => {
    if (!user || user.role !== "admin") {
      router.push("/signin")
      return
    }
    loadBackgroundImage()
  }, [user, router])

  const loadBackgroundImage = () => {
    const savedBackground = localStorage.getItem("homeBackground")
    if (savedBackground) {
      setBackgroundImage(savedBackground)
    }
  }

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    if (!file.type.startsWith('image/')) {
      toast({
        title: "Invalid file type",
        description: "Please upload an image file",
        variant: "destructive",
      })
      return
    }

    setIsUploading(true)
    const reader = new FileReader()
    reader.onload = (event) => {
      const imageDataUrl = event.target?.result as string
      localStorage.setItem("homeBackground", imageDataUrl)
      setBackgroundImage(imageDataUrl)
      setIsUploading(false)
      toast({
        title: "Success",
        description: "Home page background has been updated",
      })
    }
    reader.onerror = () => {
      setIsUploading(false)
      toast({
        title: "Error",
        description: "Failed to upload image. Please try again.",
        variant: "destructive",
      })
    }
    reader.readAsDataURL(file)
  }

  const removeBackground = () => {
    localStorage.removeItem("homeBackground")
    setBackgroundImage(null)
    toast({
      title: "Success",
      description: "Background image has been removed",
    })
  }

  if (!user || user.role !== "admin") {
    return <div>Loading...</div>
  }

  return (
    <div className="flex min-h-screen">
      <AdminSidebar />
      <div className="flex-1 p-8">
        <div className="mb-8">
          <h1 className="futuristic-font text-3xl font-bold gradient-text">Home Page Background</h1>
          <p className="text-muted-foreground">Upload or change the background image for the home page</p>
        </div>

        <Card className="max-w-3xl">
          <CardHeader>
            <CardTitle>Background Settings</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-medium mb-2">Current Background</h3>
                {backgroundImage ? (
                  <div className="relative rounded-lg overflow-hidden border border-border">
                    <Image
                      src={backgroundImage}
                      alt="Current background"
                      width={1200}
                      height={600}
                      className="w-full h-auto max-h-[400px] object-cover"
                    />
                  </div>
                ) : (
                  <div className="border-2 border-dashed border-border rounded-lg p-12 flex flex-col items-center justify-center text-muted-foreground">
                    <ImageIcon className="h-12 w-12 mb-2" />
                    <p>No background image set</p>
                  </div>
                )}
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Upload New Background</label>
                  <div className="flex items-center gap-2">
                    <label
                      className={`inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ${isUploading ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'} bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-4 py-2`}
                      htmlFor="background-upload"
                      aria-disabled={isUploading}
                    >
                      <Upload className="h-4 w-4 mr-2" />
                      {isUploading ? 'Uploading...' : 'Choose Image'}
                    </label>
                    <input
                      id="background-upload"
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={handleImageUpload}
                      disabled={isUploading}
                    />
                    {backgroundImage && (
                      <Button
                        variant="outline"
                        onClick={removeBackground}
                        disabled={isUploading}
                      >
                        Remove Background
                      </Button>
                    )}
                  </div>
                  <p className="text-xs text-muted-foreground mt-2">
                    Recommended size: 1920x1080px (16:9 aspect ratio)
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

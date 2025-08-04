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
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useToast } from "@/hooks/use-toast"
import { Save, Upload } from "lucide-react"
import Image from "next/image"

interface SiteSettings {
  siteName: string
  siteDescription: string
  logo: string
  contactEmail: string
  contactPhone: string
  address: string
  businessHours: {
    open: string
    close: string
  }
  socialMedia: {
    facebook: string
    instagram: string
    telegram: string
    whatsapp: string
  }
  seoSettings: {
    metaTitle: string
    metaDescription: string
    keywords: string
  }
}

export default function AdminSettings() {
  const { user } = useAuth()
  const router = useRouter()
  const { toast } = useToast()
  const [settings, setSettings] = useState<SiteSettings>({
    siteName: "Ace Golf Venture",
    siteDescription: "Premium golf carts and accessories since 2021. Quality, innovation, and excellence.",
    logo: "/images/logo.jpg",
    contactEmail: "acegolfventure@gmail.com",
    contactPhone: "+1 (904) 689‑2710",
    address: "Orlando, Florida, USA",
    businessHours: {
      open: "08:00",
      close: "20:00",
    },
    socialMedia: {
      facebook: "https://www.facebook.com/share/19zVo7QgwT/?mibextid=wwXIfr",
      instagram: "https://instagram.com/acegolfventure",
      telegram: "https://t.me/+WrXEw3sMRF1kNDJk",
      whatsapp: "+1 (904) 689‑2710",
    },
    seoSettings: {
      metaTitle: "Ace Golf Venture - Premium Golf Carts & Accessories",
      metaDescription:
        "Discover premium golf carts and accessories at Ace Golf Venture. Quality, innovation, and excellence since 2021.",
      keywords: "golf carts, electric golf carts, golf cart accessories, premium golf carts",
    },
  })

  useEffect(() => {
    if (!user || user.role !== "admin") {
      router.push("/signin")
      return
    }

    loadSettings()
  }, [user, router])

  const loadSettings = () => {
    const savedSettings = localStorage.getItem("siteSettings")
    if (savedSettings) {
      setSettings(JSON.parse(savedSettings))
    }
  }

  const handleInputChange = (section: string, field: string, value: string) => {
    setSettings((prev) => ({
      ...prev,
      [section]:
        typeof prev[section as keyof SiteSettings] === "object"
          ? { ...(prev[section as keyof SiteSettings] as any), [field]: value }
          : value,
    }))
  }

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (event) => {
        if (event.target?.result) {
          setSettings((prev) => ({
            ...prev,
            logo: event.target!.result as string,
          }))
        }
      }
      reader.readAsDataURL(file)
    }
  }

  const saveSettings = () => {
    localStorage.setItem("siteSettings", JSON.stringify(settings))

    // Trigger a custom event to notify other components about settings change
    window.dispatchEvent(new CustomEvent("siteSettingsUpdated", { detail: settings }))

    toast({
      title: "Success",
      description: "Settings saved successfully! Changes will appear across the website immediately.",
    })
  }

  if (!user || user.role !== "admin") {
    return <div>Loading...</div>
  }

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      <AdminSidebar />
      <div className="flex-1 p-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="futuristic-font text-4xl font-bold gradient-text mb-2">Site Settings</h1>
            <p className="text-muted-foreground">
              Manage your website configuration - changes apply instantly across the site
            </p>
          </div>
          <Button
            onClick={saveSettings}
            className="futuristic-font bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700"
          >
            <Save className="h-4 w-4 mr-2" />
            Save All Settings
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* General Settings */}
          <Card className="glass-card section-border">
            <CardHeader>
              <CardTitle className="futuristic-font gradient-text">General Settings</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="siteName" className="futuristic-font">
                  Site Name
                </Label>
                <Input
                  id="siteName"
                  value={settings.siteName}
                  onChange={(e) => setSettings((prev) => ({ ...prev, siteName: e.target.value }))}
                  className="section-border"
                />
              </div>
              <div>
                <Label htmlFor="siteDescription" className="futuristic-font">
                  Site Description
                </Label>
                <Textarea
                  id="siteDescription"
                  value={settings.siteDescription}
                  onChange={(e) => setSettings((prev) => ({ ...prev, siteDescription: e.target.value }))}
                  rows={3}
                  className="section-border"
                />
              </div>
              <div>
                <Label htmlFor="logo" className="futuristic-font">
                  Site Logo
                </Label>
                <div className="flex items-center gap-4">
                  <div className="relative w-16 h-16 rounded-full overflow-hidden border-2 border-primary/20">
                    <Image src={settings.logo || "/placeholder.svg"} alt="Site Logo" fill className="object-cover" />
                  </div>
                  <div className="flex-1">
                    <div className="border-2 border-dashed border-primary/30 rounded-lg p-4 text-center">
                      <Upload className="h-8 w-8 mx-auto mb-2 text-primary" />
                      <Input id="logo" type="file" accept="image/*" onChange={handleLogoUpload} />
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Contact Information */}
          <Card className="glass-card section-border">
            <CardHeader>
              <CardTitle className="futuristic-font gradient-text">Contact Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="contactEmail" className="futuristic-font">
                  Contact Email
                </Label>
                <Input
                  id="contactEmail"
                  type="email"
                  value={settings.contactEmail}
                  onChange={(e) => setSettings((prev) => ({ ...prev, contactEmail: e.target.value }))}
                  className="section-border"
                />
              </div>
              <div>
                <Label htmlFor="contactPhone" className="futuristic-font">
                  Contact Phone
                </Label>
                <Input
                  id="contactPhone"
                  value={settings.contactPhone}
                  onChange={(e) => setSettings((prev) => ({ ...prev, contactPhone: e.target.value }))}
                  className="section-border"
                />
              </div>
              <div>
                <Label htmlFor="address" className="futuristic-font">
                  Business Address
                </Label>
                <Input
                  id="address"
                  value={settings.address}
                  onChange={(e) => setSettings((prev) => ({ ...prev, address: e.target.value }))}
                  className="section-border"
                />
              </div>
            </CardContent>
          </Card>

          {/* Business Hours */}
          <Card className="glass-card section-border">
            <CardHeader>
              <CardTitle className="futuristic-font gradient-text">Business Hours</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="openTime" className="futuristic-font">
                    Opening Time
                  </Label>
                  <Input
                    id="openTime"
                    type="time"
                    value={settings.businessHours.open}
                    onChange={(e) => handleInputChange("businessHours", "open", e.target.value)}
                    className="section-border"
                  />
                </div>
                <div>
                  <Label htmlFor="closeTime" className="futuristic-font">
                    Closing Time
                  </Label>
                  <Input
                    id="closeTime"
                    type="time"
                    value={settings.businessHours.close}
                    onChange={(e) => handleInputChange("businessHours", "close", e.target.value)}
                    className="section-border"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Social Media */}
          <Card className="glass-card section-border">
            <CardHeader>
              <CardTitle className="futuristic-font gradient-text">Social Media Links</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="facebook" className="futuristic-font">
                  Facebook URL
                </Label>
                <Input
                  id="facebook"
                  value={settings.socialMedia.facebook}
                  onChange={(e) => handleInputChange("socialMedia", "facebook", e.target.value)}
                  className="section-border"
                />
              </div>
              <div>
                <Label htmlFor="instagram" className="futuristic-font">
                  Instagram URL
                </Label>
                <Input
                  id="instagram"
                  value={settings.socialMedia.instagram}
                  onChange={(e) => handleInputChange("socialMedia", "instagram", e.target.value)}
                  className="section-border"
                />
              </div>
              <div>
                <Label htmlFor="telegram" className="futuristic-font">
                  Telegram URL
                </Label>
                <Input
                  id="telegram"
                  value={settings.socialMedia.telegram}
                  onChange={(e) => handleInputChange("socialMedia", "telegram", e.target.value)}
                  className="section-border"
                />
              </div>
              <div>
                <Label htmlFor="whatsapp" className="futuristic-font">
                  WhatsApp Number
                </Label>
                <Input
                  id="whatsapp"
                  value={settings.socialMedia.whatsapp}
                  onChange={(e) => handleInputChange("socialMedia", "whatsapp", e.target.value)}
                  className="section-border"
                />
              </div>
            </CardContent>
          </Card>

          {/* SEO Settings */}
          <Card className="glass-card section-border lg:col-span-2">
            <CardHeader>
              <CardTitle className="futuristic-font gradient-text">SEO Settings</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="metaTitle" className="futuristic-font">
                  Meta Title
                </Label>
                <Input
                  id="metaTitle"
                  value={settings.seoSettings.metaTitle}
                  onChange={(e) => handleInputChange("seoSettings", "metaTitle", e.target.value)}
                  className="section-border"
                />
              </div>
              <div>
                <Label htmlFor="metaDescription" className="futuristic-font">
                  Meta Description
                </Label>
                <Textarea
                  id="metaDescription"
                  value={settings.seoSettings.metaDescription}
                  onChange={(e) => handleInputChange("seoSettings", "metaDescription", e.target.value)}
                  rows={3}
                  className="section-border"
                />
              </div>
              <div>
                <Label htmlFor="keywords" className="futuristic-font">
                  Keywords (comma separated)
                </Label>
                <Input
                  id="keywords"
                  value={settings.seoSettings.keywords}
                  onChange={(e) => handleInputChange("seoSettings", "keywords", e.target.value)}
                  className="section-border"
                />
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

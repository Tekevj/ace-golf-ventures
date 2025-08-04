"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { useAuth } from "@/components/auth-provider"
import { useCart } from "@/components/cart-provider"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ThemeToggle } from "@/components/theme-toggle"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { ShoppingCart, User, Menu, X } from "lucide-react"

interface SiteSettings {
  siteName: string
  logo: string
}

export function Navbar() {
  const { user, logout } = useAuth()
  const { itemCount } = useCart()
  const [isOpen, setIsOpen] = useState(false)
  const [siteSettings, setSiteSettings] = useState<SiteSettings>({
    siteName: "Ace Golf Venture",
    logo: "/images/logo.jpg",
  })

  useEffect(() => {
    // Load site settings
    const loadSiteSettings = () => {
      const savedSettings = localStorage.getItem("siteSettings")
      if (savedSettings) {
        const settings = JSON.parse(savedSettings)
        setSiteSettings({
          siteName: settings.siteName || "Ace Golf Venture",
          logo: settings.logo || "/images/logo.jpg",
        })
      }
    }

    loadSiteSettings()

    // Listen for settings updates
    const handleSettingsUpdate = (event: CustomEvent) => {
      setSiteSettings({
        siteName: event.detail.siteName || "Ace Golf Venture",
        logo: event.detail.logo || "/images/logo.jpg",
      })
    }

    window.addEventListener("siteSettingsUpdated", handleSettingsUpdate as EventListener)

    return () => {
      window.removeEventListener("siteSettingsUpdated", handleSettingsUpdate as EventListener)
    }
  }, [])

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/shop", label: "Shop" },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
  ]

  return (
    <nav className="sticky top-0 w-full z-50 bg-background/95 backdrop-blur-md shadow-lg border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="relative w-10 h-10 rounded-full overflow-hidden">
              <Image
                src={siteSettings.logo || "/placeholder.svg"}
                alt={siteSettings.siteName}
                fill
                className="object-cover"
              />
            </div>
            <span className="futuristic-font text-xl font-bold gradient-text">{siteSettings.siteName}</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-foreground hover:text-primary transition-colors futuristic-font font-medium"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Right Side Actions */}
          <div className="flex items-center space-x-4">
            {/* Cart */}
            <Link href="/cart">
              <Button variant="ghost" size="icon" className="relative">
                <ShoppingCart className="h-5 w-5" />
                {itemCount > 0 && (
                  <Badge className="absolute -top-2 -right-2 h-5 w-5 flex items-center justify-center p-0 text-xs">
                    {itemCount}
                  </Badge>
                )}
              </Button>
            </Link>

            {/* User Menu */}
            {user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon">
                    <User className="h-5 w-5" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem asChild>
                    <Link href={user.role === "admin" ? "/admin" : "/dashboard"}>Dashboard</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={logout}>Logout</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <div className="hidden md:flex space-x-2">
                <Button asChild variant="outline" size="sm">
                  <Link href="/signin">Sign In</Link>
                </Button>
                <Button asChild size="sm">
                  <Link href="/signup">Sign Up</Link>
                </Button>
              </div>
            )}

            {/* Mobile Menu Button */}
            <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
              {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 bg-background/95 backdrop-blur-md rounded-lg mt-2">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="block px-3 py-2 text-foreground hover:text-primary transition-colors futuristic-font"
                  onClick={() => setIsOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              {!user && (
                <div className="flex space-x-2 px-3 py-2">
                  <Button asChild variant="outline" size="sm" className="flex-1 bg-transparent">
                    <Link href="/signin">Sign In</Link>
                  </Button>
                  <Button asChild size="sm" className="flex-1">
                    <Link href="/signup">Sign Up</Link>
                  </Button>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}

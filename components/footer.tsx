"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { Facebook, Instagram, MessageCircle, Send, Twitter, Youtube, Mail, MapPin } from "lucide-react"

export function Footer() {
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    const checkBusinessHours = () => {
      const now = new Date()
      const hour = now.getHours()
      // Business hours: 8 AM to 8 PM
      setIsOpen(hour >= 8 && hour < 20)
    }

    checkBusinessHours()
    const interval = setInterval(checkBusinessHours, 60000) // Check every minute

    return () => clearInterval(interval)
  }, [])

  return (
    <footer className="bg-background border-t section-border mt-20 professional-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Image src="/images/logo.jpg" alt="Ace Golf Venture" width={40} height={40} className="rounded-full" />
              <span className="futuristic-font text-xl font-bold gradient-text">Ace Golf Venture</span>
            </div>
            <p className="text-muted-foreground">
              Premium golf carts and accessories since 2021. Quality, innovation, and excellence.
            </p>
            <div className="flex items-center space-x-2">
              <div className={`w-3 h-3 rounded-full ${isOpen ? "bg-green-500 animate-pulse" : "bg-red-500"}`} />
              <span className="text-sm text-muted-foreground">{isOpen ? "Open" : "Closed"} • 8 AM - 8 PM EST</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="futuristic-font font-semibold mb-4 gradient-text">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-muted-foreground hover:text-primary transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/shop" className="text-muted-foreground hover:text-primary transition-colors">
                  Shop
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-muted-foreground hover:text-primary transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-muted-foreground hover:text-primary transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/cart" className="text-muted-foreground hover:text-primary transition-colors">
                  Cart
                </Link>
              </li>
              <li>
                <Link href="/wishlist" className="text-muted-foreground hover:text-primary transition-colors">
                  Wishlist
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="futuristic-font font-semibold mb-4 gradient-text">Legal</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/terms" className="text-muted-foreground hover:text-primary transition-colors">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="text-muted-foreground hover:text-primary transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/cookies" className="text-muted-foreground hover:text-primary transition-colors">
                  Cookie Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="futuristic-font font-semibold mb-4 gradient-text">Contact Info</h3>
            <ul className="space-y-3">
              <li>
                <a
                  href="mailto:acegolfventure@gmail.com"
                  className="flex items-center space-x-2 text-muted-foreground hover:text-primary transition-colors"
                >
                  <Mail className="h-4 w-4" />
                  <span>acegolfventure@gmail.com</span>
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/19046892710"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-2 text-muted-foreground hover:text-primary transition-colors"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>+1 (904) 689‑2710</span>
                </a>
              </li>
              <li>
                <div className="flex items-center space-x-2 text-muted-foreground">
                  <MapPin className="h-4 w-4" />
                  <span>Orlando, Florida, USA</span>
                </div>
              </li>
            </ul>

            {/* Social Media Icons */}
            <div className="mt-4">
              <h4 className="futuristic-font font-medium mb-3 gradient-text">Follow Us</h4>
              <div className="flex space-x-3">
                <a
                  href="https://www.facebook.com/share/19zVo7QgwT/?mibextid=wwXIfr"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-full bg-primary/10 text-primary hover:bg-primary hover:text-primary-foreground transition-all btn-3d"
                >
                  <Facebook className="h-4 w-4" />
                </a>
                <a
                  href="https://instagram.com/acegolfventure"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-full bg-primary/10 text-primary hover:bg-primary hover:text-primary-foreground transition-all btn-3d"
                >
                  <Instagram className="h-4 w-4" />
                </a>
                <a
                  href="https://t.me/+WrXEw3sMRF1kNDJk"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-full bg-primary/10 text-primary hover:bg-primary hover:text-primary-foreground transition-all btn-3d"
                >
                  <Send className="h-4 w-4" />
                </a>
                <a
                  href="#"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-full bg-primary/10 text-primary hover:bg-primary hover:text-primary-foreground transition-all btn-3d"
                >
                  <Twitter className="h-4 w-4" />
                </a>
                <a
                  href="#"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-full bg-primary/10 text-primary hover:bg-primary hover:text-primary-foreground transition-all btn-3d"
                >
                  <Youtube className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-muted-foreground text-sm">© 2025 Ace Golf Venture. All rights reserved.</p>
          <p className="text-muted-foreground text-sm mt-2 md:mt-0">Created by TB-group</p>
        </div>
      </div>
    </footer>
  )
}

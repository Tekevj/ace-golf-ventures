"use client"

import { useEffect, useState } from "react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { HeroCarousel } from "@/components/hero-carousel"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Star, Award, Shield, Truck, Users, Quote, Sparkles } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { cn } from "@/lib/utils"

const features = [
  {
    icon: Award,
    title: "Premium Quality",
    description: "Industry-leading golf carts with superior craftsmanship and attention to detail",
  },
  {
    icon: Shield,
    title: "Warranty Protection",
    description: "Comprehensive warranty coverage with 24/7 support for complete peace of mind",
  },
  {
    icon: Truck,
    title: "Fast Delivery",
    description: "Quick and secure delivery nationwide with professional installation service",
  },
  {
    icon: Users,
    title: "Expert Support",
    description: "Professional customer service team with decades of golf cart expertise",
  },
]

const testimonials = [
  {
    name: "John Smith",
    role: "Golf Course Manager",
    content:
      "Outstanding quality and service. Our members absolutely love the new carts! The performance is exceptional and the customer service is top-notch.",
    rating: 5,
    image: "/placeholder.svg?height=60&width=60&text=JS",
    company: "Pine Valley Golf Club",
  },
  {
    name: "Sarah Johnson",
    role: "Private Owner",
    content:
      "Best investment I've made for my property. The cart performs flawlessly every day and looks amazing. Highly recommend Ace Golf Venture!",
    rating: 5,
    image: "/placeholder.svg?height=60&width=60&text=SJ",
    company: "Private Estate",
  },
  {
    name: "Mike Davis",
    role: "Resort Owner",
    content:
      "Excellent customer service and top-notch products. Our guests are impressed with the quality and our staff loves the reliability.",
    rating: 5,
    image: "/placeholder.svg?height=60&width=60&text=MD",
    company: "Oceanview Resort",
  },
]

const certifications = [
  { name: "ISO 9001", description: "Quality Management System", icon: "🏆" },
  { name: "CE Certified", description: "European Conformity Standards", icon: "✅" },
  { name: "EPA Approved", description: "Environmental Protection Agency", icon: "🌱" },
  { name: "DOT Compliant", description: "Department of Transportation", icon: "🚗" },
]

const stats = [
  { number: "2500+", label: "Happy Customers", icon: Users },
  { number: "5000+", label: "Carts Delivered", icon: Truck },
  { number: "99.8%", label: "Satisfaction Rate", icon: Star },
  { number: "24/7", label: "Support Available", icon: Shield },
]


export default function HomePage() {
  const [backgroundImage, setBackgroundImage] = useState<string | null>(null)

  useEffect(() => {
    // Set the background image directly to the new image
    const newBackground = "/background.png"
    setBackgroundImage(newBackground)
    localStorage.setItem("homeBackground", newBackground)

    // Listen for background changes (kept for potential future use)
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === "homeBackground") {
        setBackgroundImage(e.newValue)
      }
    }

    window.addEventListener("storage", handleStorageChange)
    return () => window.removeEventListener("storage", handleStorageChange)
  }, [])

  useEffect(() => {
    // Clear existing products on homepage load
    localStorage.setItem("products", JSON.stringify([]))

    // Scroll animations
    const observerOptions = {
      threshold: 0.1,
      rootMargin: "0px 0px -50px 0px",
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("animate")
        }
      })
    }, observerOptions)

    const animateElements = document.querySelectorAll(".scroll-animate")
    animateElements.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  return (
    <div className={cn(
      "min-h-screen flex flex-col relative",
      "bg-cover bg-center bg-no-repeat bg-fixed"
    )} style={backgroundImage ? { backgroundImage: `url(${backgroundImage})` } : {}}>
      <div className="absolute inset-0 bg-background/80 backdrop-blur-sm" />
      <div className="relative z-10">
        <Navbar />
        <main className="flex-1">
          {/* Hero Carousel */}
          <HeroCarousel />

          {/* Announcement Bar */}
          <div className="announcement-bar text-primary-foreground py-4">
            <div className="max-w-7xl mx-auto px-4 text-center">
              <p className="futuristic-font font-medium flex items-center justify-center gap-2">
                <Sparkles className="h-5 w-5" />🎉 New 2025 Models Now Available! Free Delivery on Orders Over $5,000
                <Sparkles className="h-5 w-5" />
              </p>
            </div>
          </div>

          {/* Stats Section */}
          <section className="py-16 section-border mx-4 my-8 rounded-2xl scroll-animate professional-section">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                {stats.map((stat, index) => (
                  <div key={index} className="text-center">
                    <stat.icon className="h-12 w-12 mx-auto mb-4 text-primary" />
                    <div className="futuristic-font text-3xl md:text-4xl font-bold gradient-text mb-2">{stat.number}</div>
                    <p className="text-muted-foreground font-medium">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Features Section */}
          <section className="py-20 section-border mx-4 my-8 rounded-2xl scroll-animate professional-section">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-16">
                <h2 className="futuristic-font text-3xl md:text-5xl font-bold mb-4 gradient-text">
                  Why Choose Ace Golf Venture?
                </h2>
                <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                  Experience the difference with our premium golf carts and exceptional service
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {features.map((feature, index) => (
                  <Card key={index} className="glass-card hover:scale-105 transition-all duration-500 btn-3d">
                    <CardContent className="p-6 text-center">
                      <feature.icon className="h-12 w-12 text-primary mx-auto mb-4" />
                      <h3 className="futuristic-font font-semibold mb-2 gradient-text">{feature.title}</h3>
                      <p className="text-muted-foreground text-sm">{feature.description}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </section>

          {/* Testimonials */}
          <section className="py-20 section-border mx-4 my-8 rounded-2xl scroll-animate professional-section">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-16">
                <h2 className="futuristic-font text-3xl md:text-5xl font-bold mb-4 gradient-text">
                  What Our Customers Say
                </h2>
                <p className="text-muted-foreground text-lg">
                  Don't just take our word for it - hear from our satisfied customers
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {testimonials.map((testimonial, index) => (
                  <Card key={index} className="glass-card testimonial-card">
                    <CardContent className="p-6">
                      <div className="flex items-center mb-4">
                        <Image
                          src={testimonial.image || "/placeholder.svg"}
                          alt={testimonial.name}
                          width={60}
                          height={60}
                          className="rounded-full mr-4"
                        />
                        <div>
                          <p className="futuristic-font font-semibold gradient-text">{testimonial.name}</p>
                          <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                          <p className="text-xs text-muted-foreground">{testimonial.company}</p>
                        </div>
                      </div>
                      <div className="flex mb-4">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                        ))}
                      </div>
                      <p className="text-muted-foreground italic">"{testimonial.content}"</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </section>

          {/* Certifications */}
          <section className="py-20 section-border mx-4 my-8 rounded-2xl scroll-animate professional-section">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-16">
                <h2 className="futuristic-font text-3xl md:text-5xl font-bold mb-4 gradient-text">Certified Excellence</h2>
                <p className="text-muted-foreground text-lg">
                  Our commitment to quality is backed by industry certifications
                </p>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                {certifications.map((cert, index) => (
                  <Card key={index} className="glass-card text-center hover:scale-105 transition-all duration-500 btn-3d">
                    <CardContent className="p-6">
                      <div className="text-4xl mb-4">{cert.icon}</div>
                      <h3 className="futuristic-font font-semibold mb-2 gradient-text">{cert.name}</h3>
                      <p className="text-sm text-muted-foreground">{cert.description}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </section>

          {/* Quote Section */}
          <section className="py-20 section-border mx-4 my-8 rounded-2xl bg-gradient-to-r from-primary/10 to-yellow-500/10 scroll-animate professional-section">
            <div className="max-w-4xl mx-auto px-4 text-center">
              <Quote className="h-16 w-16 text-primary mx-auto mb-8 animate-pulse" />
              <blockquote className="futuristic-font text-2xl md:text-4xl font-bold mb-8 gradient-text">
                "The future of golf transportation is electric, efficient, and extraordinary. Every ride should be an
                experience worth remembering."
              </blockquote>
              <p className="text-muted-foreground text-lg mb-8">
                Join thousands of satisfied customers who have chosen Ace Golf Venture for their premium golf cart needs.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="futuristic-font btn-3d" asChild>
                  <Link href="/shop">Start Your Journey</Link>
                </Button>
                <Button size="lg" variant="outline" className="futuristic-font bg-transparent btn-3d" asChild>
                  <Link href="/about">Learn More</Link>
                </Button>
              </div>
            </div>
          </section>
        </main>
        <Footer />
      </div>
    </div>
  )
}

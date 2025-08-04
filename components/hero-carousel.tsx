"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight, Play } from "lucide-react"
import Link from "next/link"

const slides = [
  {
    id: 1,
    title: "Premium Golf Carts",
    subtitle: "Experience Excellence",
    description: "Discover our collection of premium golf carts designed for performance, luxury, and innovation",
    image: "/placeholder.svg?height=1200&width=1920&text=Premium+Golf+Cart+Collection",
    cta: "Shop Now",
    ctaLink: "/shop",
  },
  {
    id: 2,
    title: "Electric Innovation",
    subtitle: "Future of Golf",
    description: "Advanced electric technology meets superior craftsmanship in our latest 2025 models",
    image: "/placeholder.svg?height=1200&width=1920&text=Electric+Golf+Cart+Innovation",
    cta: "Explore Electric",
    ctaLink: "/shop?category=electric",
  },
  {
    id: 3,
    title: "Luxury & Performance",
    subtitle: "Unmatched Quality",
    description: "Where luxury meets performance - experience the ultimate in golf cart sophistication",
    image: "/placeholder.svg?height=1200&width=1920&text=Luxury+Golf+Cart+Performance",
    cta: "View Luxury",
    ctaLink: "/shop?category=luxury",
  },
]

export function HeroCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)

  useEffect(() => {
    if (!isAutoPlaying) return

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
    }, 5000)

    return () => clearInterval(interval)
  }, [isAutoPlaying])

  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.pageYOffset
      const parallaxElements = document.querySelectorAll(".parallax-hero")

      parallaxElements.forEach((element) => {
        const speed = scrolled * 0.5
        ;(element as HTMLElement).style.transform = `translateY(${speed}px)`
      })
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length)
    setIsAutoPlaying(false)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
    setIsAutoPlaying(false)
  }

  const goToSlide = (index: number) => {
    setCurrentSlide(index)
    setIsAutoPlaying(false)
  }

  return (
    <section className="relative h-screen overflow-hidden carousel-3d">
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 carousel-slide ${
            index === currentSlide
              ? "active"
              : index === (currentSlide - 1 + slides.length) % slides.length
                ? "prev"
                : "next"
          }`}
          style={{ zIndex: index === currentSlide ? 10 : 1 }}
        >
          <div
            className="parallax-hero absolute inset-0 hero-slide"
            style={{
              backgroundImage: `linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4)), url('${slide.image}')`,
            }}
          />

          <div className="relative h-full flex items-center justify-center z-20">
            <div className="text-center text-white max-w-4xl px-4">
              <h2 className="futuristic-font text-sm md:text-lg font-medium mb-2 opacity-90 animate-float">
                {slide.subtitle}
              </h2>
              <h1 className="futuristic-font text-4xl md:text-7xl font-bold mb-6 animate-float gradient-text">
                {slide.title}
              </h1>
              <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto opacity-90">{slide.description}</p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="futuristic-font animate-glow btn-3d" asChild>
                  <Link href={slide.ctaLink}>{slide.cta}</Link>
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="futuristic-font bg-white/10 backdrop-blur-md border-white/20 text-white hover:bg-white/20 btn-3d"
                  onClick={() => {
                    const modal = document.createElement("div")
                    modal.className = "fixed inset-0 bg-black/80 flex items-center justify-center z-50"
                    modal.innerHTML = `
                      <div class="bg-white rounded-lg p-6 max-w-2xl w-full mx-4">
                        <h3 class="text-xl font-bold mb-4">Golf Cart Demo Video</h3>
                        <div class="aspect-video bg-gray-200 rounded-lg flex items-center justify-center mb-4">
                          <p class="text-gray-600">Demo video would play here</p>
                        </div>
                        <button onclick="this.parentElement.parentElement.remove()" class="bg-primary text-white px-4 py-2 rounded btn-3d">Close</button>
                      </div>
                    `
                    document.body.appendChild(modal)
                  }}
                >
                  <Play className="mr-2 h-4 w-4" />
                  Watch Demo
                </Button>
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Navigation Arrows */}
      <Button
        variant="ghost"
        size="icon"
        className="absolute left-8 top-1/2 -translate-y-1/2 z-30 bg-black/20 text-white hover:bg-black/40 btn-3d"
        onClick={prevSlide}
      >
        <ChevronLeft className="h-8 w-8" />
      </Button>

      <Button
        variant="ghost"
        size="icon"
        className="absolute right-8 top-1/2 -translate-y-1/2 z-30 bg-black/20 text-white hover:bg-black/40 btn-3d"
        onClick={nextSlide}
      >
        <ChevronRight className="h-8 w-8" />
      </Button>

      {/* Slide Indicators */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 flex space-x-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === currentSlide ? "bg-white scale-125" : "bg-white/50 hover:bg-white/75"
            }`}
          />
        ))}
      </div>

      {/* Progress Bar */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/20 z-30">
        <div
          className="h-full bg-gradient-to-r from-primary to-yellow-500 transition-all duration-300"
          style={{ width: `${((currentSlide + 1) / slides.length) * 100}%` }}
        />
      </div>
    </section>
  )
}

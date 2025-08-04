"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, Target, Award, Users, Zap, Globe, CheckCircle, Star, Sparkles } from "lucide-react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import Image from "next/image"

const roadmapData = [
  {
    year: "2021",
    title: "Foundation & Launch",
    status: "completed",
    achievements: [
      "Company establishment in Orlando, Florida",
      "First premium golf cart line launch",
      "Initial team formation with industry experts",
      "Local market entry and first 100 customers",
      "Quality certification processes initiated",
    ],
    description:
      "Ace Golf Venture was founded with a vision to revolutionize the golf cart industry through premium quality and innovative design.",
    milestone: "🚀 Company Founded",
  },
  {
    year: "2022",
    title: "Market Expansion & Growth",
    status: "completed",
    achievements: [
      "Regional expansion across Southeast US",
      "Premium electric cart series launch",
      "Customer service excellence program",
      "Strategic partnership development",
      "First 1,000 carts delivered milestone",
    ],
    description:
      "Expanded our reach and established key partnerships while maintaining our commitment to quality and customer satisfaction.",
    milestone: "📈 1,000+ Customers",
  },
  {
    year: "2023",
    title: "Innovation & Technology",
    status: "completed",
    achievements: [
      "Advanced electric cart technology integration",
      "Smart features and GPS navigation systems",
      "Sustainability initiatives and eco-friendly practices",
      "Industry award recognition for excellence",
      "Research & development facility establishment",
    ],
    description:
      "Introduced cutting-edge technology and sustainable practices, setting new industry standards for golf cart innovation.",
    milestone: "🏆 Industry Awards",
  },
  {
    year: "2024",
    title: "Digital Transformation",
    status: "completed",
    achievements: [
      "E-commerce platform launch and optimization",
      "Mobile app development for customers",
      "AI-powered recommendation systems",
      "Global shipping network establishment",
      "Customer portal and tracking systems",
    ],
    description:
      "Successfully transformed our digital presence and enhanced customer experience through technology integration.",
    milestone: "💻 Digital Excellence",
  },
  {
    year: "2025",
    title: "Future Vision & Global Leadership",
    status: "in-progress",
    achievements: [
      "Autonomous golf cart development program",
      "International market expansion initiatives",
      "Green technology leadership and innovation",
      "Strategic industry partnerships and collaborations",
      "Next-generation smart cart features",
    ],
    description:
      "Our vision for the future includes autonomous vehicles, global market leadership, and revolutionary smart technology integration.",
    milestone: "🌍 Global Expansion",
  },
]

const testimonials = [
  {
    name: "Robert Chen",
    role: "Country Club Director",
    content:
      "Ace Golf Venture has transformed our club experience. The quality and reliability of their carts is unmatched in the industry.",
    rating: 5,
    image: "/placeholder.svg?height=80&width=80&text=RC",
    company: "Prestigious Country Club",
  },
  {
    name: "Maria Rodriguez",
    role: "Resort Manager",
    content:
      "Outstanding service and premium products. Our guests consistently praise the comfort and performance of these golf carts.",
    rating: 5,
    image: "/placeholder.svg?height=80&width=80&text=MR",
    company: "Luxury Golf Resort",
  },
  {
    name: "David Thompson",
    role: "Private Collector",
    content:
      "The attention to detail and craftsmanship is exceptional. These aren't just golf carts, they're works of art.",
    rating: 5,
    image: "/placeholder.svg?height=80&width=80&text=DT",
    company: "Private Estate",
  },
]

const companyValues = [
  {
    icon: Award,
    title: "Excellence",
    description: "We strive for excellence in every product and service we deliver, never compromising on quality.",
    color: "text-blue-500",
  },
  {
    icon: Zap,
    title: "Innovation",
    description: "Continuous innovation drives our product development and technological advancement.",
    color: "text-green-500",
  },
  {
    icon: Users,
    title: "Customer Focus",
    description: "Our customers are at the heart of everything we do, driving our commitment to service.",
    color: "text-purple-500",
  },
  {
    icon: Globe,
    title: "Sustainability",
    description: "Environmental responsibility guides our manufacturing and business practices.",
    color: "text-emerald-500",
  },
]

export default function About() {
  const [isVisible, setIsVisible] = useState(false)
  const [backgroundImage, setBackgroundImage] = useState<string | null>(null)

  useEffect(() => {
    // Set the background image directly to the new about page image
    if (typeof window !== 'undefined') {
      const newBackground = "/aboutpageimage.png"
      setBackgroundImage(newBackground)
      localStorage.setItem('backgroundImage', newBackground)
    }

    setIsVisible(true)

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

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-green-500"
      case "in-progress":
        return "bg-blue-500 animate-pulse"
      case "planned":
        return "bg-gray-400"
      default:
        return "bg-gray-400"
    }
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "completed":
        return <Badge className="bg-green-500 hover:bg-green-600 futuristic-font">Completed</Badge>
      case "in-progress":
        return <Badge className="bg-blue-500 hover:bg-blue-600 animate-pulse futuristic-font">In Progress</Badge>
      case "planned":
        return (
          <Badge variant="outline" className="futuristic-font">
            Planned
          </Badge>
        )
      default:
        return (
          <Badge variant="outline" className="futuristic-font">
            Unknown
          </Badge>
        )
    }
  }

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero Section with Parallax */}
      <div className="relative h-[70vh] overflow-hidden">
        <div
          className="absolute inset-0 bg-gradient-to-r from-blue-900 via-purple-900 to-indigo-900"
          style={{
            backgroundImage: `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), ${backgroundImage || 'url(\'/placeholder.svg?height=800&width=1200&text=About+Ace+Golf+Venture\')'}`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundAttachment: "fixed",
          }}
        >
          <div className="absolute inset-0 bg-black/40" />
        </div>
        <div className="relative z-10 flex items-center justify-center h-full text-center text-white">
          <div
            className={`transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
          >
            <h1 className="futuristic-font text-4xl md:text-7xl font-bold mb-4 gradient-text animate-float">
              About Ace Golf Venture
            </h1>
            <p className="text-xl md:text-2xl max-w-3xl mx-auto">
              Pioneering the future of golf cart technology since 2021
            </p>
            <div className="flex items-center justify-center gap-2 mt-6">
              <Sparkles className="h-6 w-6 text-yellow-400" />
              <span className="futuristic-font text-lg">Excellence • Innovation • Quality</span>
              <Sparkles className="h-6 w-6 text-yellow-400" />
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16">
        {/* Mission & Vision */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16 scroll-animate">
          <Card className="glass-card section-border shadow-2xl btn-3d">
            <CardHeader className="bg-gradient-to-r from-blue-50/50 to-indigo-50/50 dark:from-slate-800/50 dark:to-slate-700/50">
              <CardTitle className="flex items-center gap-2 futuristic-font gradient-text">
                <Target className="h-6 w-6" />
                Our Mission
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                To provide premium golf carts and accessories that enhance the golfing experience through innovation,
                quality, and exceptional customer service. We strive to be the leading provider of sustainable and
                technologically advanced golf transportation solutions that exceed expectations.
              </p>
            </CardContent>
          </Card>

          <Card className="glass-card section-border shadow-2xl btn-3d">
            <CardHeader className="bg-gradient-to-r from-purple-50/50 to-pink-50/50 dark:from-slate-800/50 dark:to-slate-700/50">
              <CardTitle className="flex items-center gap-2 futuristic-font gradient-text">
                <Globe className="h-6 w-6" />
                Our Vision
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                To revolutionize the golf cart industry by becoming the global leader in sustainable, smart, and
                autonomous golf transportation. We envision a future where every golf course worldwide is equipped with
                our innovative, environmentally conscious solutions.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Company Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16 scroll-animate">
          <Card className="glass-card section-border text-center btn-3d">
            <CardContent className="p-6">
              <Users className="h-12 w-12 mx-auto mb-4 text-blue-500" />
              <h3 className="futuristic-font text-3xl font-bold gradient-text">2500+</h3>
              <p className="text-slate-600 dark:text-slate-300">Happy Customers</p>
            </CardContent>
          </Card>

          <Card className="glass-card section-border text-center btn-3d">
            <CardContent className="p-6">
              <Zap className="h-12 w-12 mx-auto mb-4 text-green-500" />
              <h3 className="futuristic-font text-3xl font-bold gradient-text">5000+</h3>
              <p className="text-slate-600 dark:text-slate-300">Carts Delivered</p>
            </CardContent>
          </Card>

          <Card className="glass-card section-border text-center btn-3d">
            <CardContent className="p-6">
              <Award className="h-12 w-12 mx-auto mb-4 text-yellow-500" />
              <h3 className="futuristic-font text-3xl font-bold gradient-text">25+</h3>
              <p className="text-slate-600 dark:text-slate-300">Industry Awards</p>
            </CardContent>
          </Card>

          <Card className="glass-card section-border text-center btn-3d">
            <CardContent className="p-6">
              <Globe className="h-12 w-12 mx-auto mb-4 text-purple-500" />
              <h3 className="futuristic-font text-3xl font-bold gradient-text">50+</h3>
              <p className="text-slate-600 dark:text-slate-300">States Served</p>
            </CardContent>
          </Card>
        </div>

        {/* Roadmap Section */}
        <div className="mb-16 scroll-animate">
          <div className="text-center mb-12">
            <h2 className="futuristic-font text-4xl md:text-6xl font-bold gradient-text mb-4">
              Our Journey: 2021-2025
            </h2>
            <p className="text-xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto">
              From a small startup to industry leaders - here's our roadmap to success and beyond
            </p>
          </div>

          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gradient-to-b from-blue-500 via-purple-500 to-indigo-500 rounded-full" />

            <div className="space-y-12">
              {roadmapData.map((item, index) => (
                <div
                  key={item.year}
                  className={`flex items-center ${index % 2 === 0 ? "flex-row" : "flex-row-reverse"}`}
                >
                  <div className={`w-1/2 ${index % 2 === 0 ? "pr-8 text-right" : "pl-8 text-left"}`}>
                    <Card className="glass-card section-border shadow-2xl hover:shadow-3xl transition-all duration-500 btn-3d">
                      <CardHeader className="bg-gradient-to-r from-slate-50/50 to-slate-100/50 dark:from-slate-800/50 dark:to-slate-700/50">
                        <div className="flex items-center justify-between">
                          <CardTitle className="flex items-center gap-2 futuristic-font gradient-text">
                            <Calendar className="h-5 w-5" />
                            {item.year}
                          </CardTitle>
                          {getStatusBadge(item.status)}
                        </div>
                        <CardDescription className="text-lg font-semibold futuristic-font">
                          {item.title}
                        </CardDescription>
                        <div className="text-2xl">{item.milestone}</div>
                      </CardHeader>
                      <CardContent className="p-6">
                        <p className="text-slate-700 dark:text-slate-300 mb-4">{item.description}</p>
                        <div className="space-y-2">
                          {item.achievements.map((achievement, i) => (
                            <div key={i} className="flex items-center gap-2">
                              <CheckCircle className="h-4 w-4 text-green-500 flex-shrink-0" />
                              <span className="text-sm text-slate-600 dark:text-slate-300">{achievement}</span>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  {/* Timeline Node */}
                  <div className="relative z-10">
                    <div
                      className={`w-8 h-8 rounded-full border-4 border-white ${getStatusColor(item.status)} shadow-2xl`}
                    />
                  </div>

                  <div className="w-1/2" />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Testimonials Section */}
        <div className="mb-16 scroll-animate">
          <div className="text-center mb-12">
            <h2 className="futuristic-font text-4xl md:text-6xl font-bold gradient-text mb-4">
              Customer Success Stories
            </h2>
            <p className="text-xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto">
              Hear from industry leaders who trust Ace Golf Venture
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="glass-card section-border testimonial-card">
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    <Image
                      src={testimonial.image || "/placeholder.svg"}
                      alt={testimonial.name}
                      width={80}
                      height={80}
                      className="rounded-full mr-4 border-2 border-primary/20"
                    />
                    <div>
                      <p className="futuristic-font font-semibold gradient-text">{testimonial.name}</p>
                      <p className="text-sm text-muted-foreground font-medium">{testimonial.role}</p>
                      <p className="text-xs text-muted-foreground">{testimonial.company}</p>
                    </div>
                  </div>
                  <div className="flex mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                    ))}
                  </div>
                  <p className="text-muted-foreground italic leading-relaxed">"{testimonial.content}"</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Values Section */}
        <Card className="glass-card section-border shadow-2xl scroll-animate">
          <CardHeader className="bg-gradient-to-r from-emerald-50/50 to-teal-50/50 dark:from-slate-800/50 dark:to-slate-700/50">
            <CardTitle className="text-center futuristic-font gradient-text text-3xl">Our Core Values</CardTitle>
            <CardDescription className="text-center text-lg">
              The principles that guide everything we do
            </CardDescription>
          </CardHeader>
          <CardContent className="p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {companyValues.map((value, index) => (
                <div key={index} className="text-center group">
                  <value.icon
                    className={`h-16 w-16 mx-auto mb-4 ${value.color} group-hover:scale-110 transition-transform duration-300`}
                  />
                  <h3 className="futuristic-font text-xl font-semibold gradient-text mb-2">{value.title}</h3>
                  <p className="text-slate-600 dark:text-slate-300 leading-relaxed">{value.description}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <Footer />
    </div>
  )
}

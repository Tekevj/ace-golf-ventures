"use client"

import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Cookie, Settings, BarChart, Shield, Mail, ToggleLeft } from "lucide-react"

export default function CookiesPage() {
  return (
    <div className="min-h-screen">
      <Navbar />

      <div className="pt-20 pb-12">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-12">
            <h1 className="futuristic-font text-4xl md:text-6xl font-bold gradient-text mb-4">Cookie Policy</h1>
            <p className="text-muted-foreground text-lg">Last updated: January 1, 2025</p>
          </div>

          <div className="space-y-8">
            <Card className="glass-card section-border">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 futuristic-font gradient-text">
                  <Cookie className="h-5 w-5" />
                  What Are Cookies
                </CardTitle>
              </CardHeader>
              <CardContent className="prose dark:prose-invert max-w-none">
                <p>
                  Cookies are small text files that are placed on your computer or mobile device when you visit our
                  website. They help us provide you with a better experience by remembering your preferences and
                  understanding how you use our site.
                </p>
              </CardContent>
            </Card>

            <Card className="glass-card section-border">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 futuristic-font gradient-text">
                  <Settings className="h-5 w-5" />
                  Essential Cookies
                </CardTitle>
              </CardHeader>
              <CardContent className="prose dark:prose-invert max-w-none">
                <p>
                  These cookies are necessary for the website to function properly. They enable basic functions like:
                </p>
                <ul>
                  <li>Page navigation and access to secure areas</li>
                  <li>Shopping cart functionality</li>
                  <li>User authentication and security</li>
                  <li>Form submissions and data processing</li>
                </ul>
                <p>These cookies cannot be disabled as they are essential for the site to work.</p>
              </CardContent>
            </Card>

            <Card className="glass-card section-border">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 futuristic-font gradient-text">
                  <BarChart className="h-5 w-5" />
                  Analytics Cookies
                </CardTitle>
              </CardHeader>
              <CardContent className="prose dark:prose-invert max-w-none">
                <p>We use analytics cookies to understand how visitors interact with our website. This helps us:</p>
                <ul>
                  <li>Analyze website traffic and usage patterns</li>
                  <li>Improve website performance and user experience</li>
                  <li>Identify popular content and features</li>
                  <li>Detect and fix technical issues</li>
                </ul>
                <p>These cookies collect anonymous information and do not identify individual users.</p>
              </CardContent>
            </Card>

            <Card className="glass-card section-border">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 futuristic-font gradient-text">
                  <Shield className="h-5 w-5" />
                  Functional Cookies
                </CardTitle>
              </CardHeader>
              <CardContent className="prose dark:prose-invert max-w-none">
                <p>Functional cookies enhance your experience by remembering your choices and preferences:</p>
                <ul>
                  <li>Language and region preferences</li>
                  <li>Theme settings (dark/light mode)</li>
                  <li>Shopping cart contents</li>
                  <li>Login status and user preferences</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="glass-card section-border">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 futuristic-font gradient-text">
                  <ToggleLeft className="h-5 w-5" />
                  Managing Cookies
                </CardTitle>
              </CardHeader>
              <CardContent className="prose dark:prose-invert max-w-none">
                <p>You can control and manage cookies in several ways:</p>
                <ul>
                  <li>Browser settings: Most browsers allow you to block or delete cookies</li>
                  <li>Cookie preferences: Use our cookie preference center when available</li>
                  <li>Opt-out tools: Use industry opt-out tools for advertising cookies</li>
                  <li>Mobile settings: Adjust privacy settings on mobile devices</li>
                </ul>
                <p>Please note that blocking certain cookies may impact your experience on our website.</p>
              </CardContent>
            </Card>

            <Card className="glass-card section-border">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 futuristic-font gradient-text">
                  <Mail className="h-5 w-5" />
                  Contact Us
                </CardTitle>
              </CardHeader>
              <CardContent className="prose dark:prose-invert max-w-none">
                <p>If you have questions about our use of cookies, please contact us at:</p>
                <ul>
                  <li>Email: acegolfventure@gmail.com</li>
                  <li>Phone: +1 (904) 689-2710</li>
                  <li>Address: Orlando, Florida, USA</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}

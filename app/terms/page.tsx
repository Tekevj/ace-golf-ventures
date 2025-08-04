"use client"

import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ScrollText, Shield, AlertTriangle, Users, Mail } from "lucide-react"

export default function TermsPage() {
  return (
    <div className="min-h-screen">
      <Navbar />

      <div className="pt-20 pb-12">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-12">
            <h1 className="futuristic-font text-4xl md:text-6xl font-bold gradient-text mb-4">Terms of Service</h1>
            <p className="text-muted-foreground text-lg">Last updated: January 1, 2025</p>
          </div>

          <div className="space-y-8">
            <Card className="glass-card section-border">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 futuristic-font gradient-text">
                  <ScrollText className="h-5 w-5" />
                  Agreement to Terms
                </CardTitle>
              </CardHeader>
              <CardContent className="prose dark:prose-invert max-w-none">
                <p>
                  By accessing and using the Ace Golf Venture website and services, you accept and agree to be bound by
                  the terms and provision of this agreement. If you do not agree to abide by the above, please do not
                  use this service.
                </p>
              </CardContent>
            </Card>

            <Card className="glass-card section-border">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 futuristic-font gradient-text">
                  <Users className="h-5 w-5" />
                  Use License
                </CardTitle>
              </CardHeader>
              <CardContent className="prose dark:prose-invert max-w-none">
                <p>
                  Permission is granted to temporarily download one copy of the materials on Ace Golf Venture's website
                  for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer
                  of title, and under this license you may not:
                </p>
                <ul>
                  <li>modify or copy the materials</li>
                  <li>use the materials for any commercial purpose or for any public display</li>
                  <li>attempt to reverse engineer any software contained on the website</li>
                  <li>remove any copyright or other proprietary notations from the materials</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="glass-card section-border">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 futuristic-font gradient-text">
                  <Shield className="h-5 w-5" />
                  Product Information & Pricing
                </CardTitle>
              </CardHeader>
              <CardContent className="prose dark:prose-invert max-w-none">
                <p>
                  We strive to provide accurate product information and pricing. However, we do not warrant that product
                  descriptions, pricing, or other content is accurate, complete, reliable, current, or error-free.
                  Prices are subject to change without notice.
                </p>
                <p>
                  All purchases are subject to product availability. We reserve the right to discontinue any product at
                  any time.
                </p>
              </CardContent>
            </Card>

            <Card className="glass-card section-border">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 futuristic-font gradient-text">
                  <AlertTriangle className="h-5 w-5" />
                  Disclaimer
                </CardTitle>
              </CardHeader>
              <CardContent className="prose dark:prose-invert max-w-none">
                <p>
                  The materials on Ace Golf Venture's website are provided on an 'as is' basis. Ace Golf Venture makes
                  no warranties, expressed or implied, and hereby disclaims and negates all other warranties including
                  without limitation, implied warranties or conditions of merchantability, fitness for a particular
                  purpose, or non-infringement of intellectual property or other violation of rights.
                </p>
              </CardContent>
            </Card>

            <Card className="glass-card section-border">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 futuristic-font gradient-text">
                  <Mail className="h-5 w-5" />
                  Contact Information
                </CardTitle>
              </CardHeader>
              <CardContent className="prose dark:prose-invert max-w-none">
                <p>If you have any questions about these Terms of Service, please contact us at:</p>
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

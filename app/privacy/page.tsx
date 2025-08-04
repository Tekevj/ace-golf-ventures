"use client"

import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Shield, Eye, Database, Lock, Mail, UserCheck } from "lucide-react"

export default function PrivacyPage() {
  return (
    <div className="min-h-screen">
      <Navbar />

      <div className="pt-20 pb-12">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-12">
            <h1 className="futuristic-font text-4xl md:text-6xl font-bold gradient-text mb-4">Privacy Policy</h1>
            <p className="text-muted-foreground text-lg">Last updated: January 1, 2025</p>
          </div>

          <div className="space-y-8">
            <Card className="glass-card section-border">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 futuristic-font gradient-text">
                  <Shield className="h-5 w-5" />
                  Information We Collect
                </CardTitle>
              </CardHeader>
              <CardContent className="prose dark:prose-invert max-w-none">
                <p>
                  We collect information you provide directly to us, such as when you create an account, make a
                  purchase, or contact us for support. This may include:
                </p>
                <ul>
                  <li>Name and contact information</li>
                  <li>Payment and billing information</li>
                  <li>Account credentials</li>
                  <li>Communication preferences</li>
                  <li>Customer service interactions</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="glass-card section-border">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 futuristic-font gradient-text">
                  <Eye className="h-5 w-5" />
                  How We Use Your Information
                </CardTitle>
              </CardHeader>
              <CardContent className="prose dark:prose-invert max-w-none">
                <p>We use the information we collect to:</p>
                <ul>
                  <li>Process and fulfill your orders</li>
                  <li>Provide customer support</li>
                  <li>Send you important updates about your orders</li>
                  <li>Improve our products and services</li>
                  <li>Comply with legal obligations</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="glass-card section-border">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 futuristic-font gradient-text">
                  <Database className="h-5 w-5" />
                  Information Sharing
                </CardTitle>
              </CardHeader>
              <CardContent className="prose dark:prose-invert max-w-none">
                <p>
                  We do not sell, trade, or otherwise transfer your personal information to third parties without your
                  consent, except as described in this policy. We may share information with:
                </p>
                <ul>
                  <li>Service providers who assist in our operations</li>
                  <li>Payment processors for transaction processing</li>
                  <li>Shipping companies for order fulfillment</li>
                  <li>Legal authorities when required by law</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="glass-card section-border">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 futuristic-font gradient-text">
                  <Lock className="h-5 w-5" />
                  Data Security
                </CardTitle>
              </CardHeader>
              <CardContent className="prose dark:prose-invert max-w-none">
                <p>
                  We implement appropriate security measures to protect your personal information against unauthorized
                  access, alteration, disclosure, or destruction. However, no method of transmission over the internet
                  is 100% secure.
                </p>
              </CardContent>
            </Card>

            <Card className="glass-card section-border">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 futuristic-font gradient-text">
                  <UserCheck className="h-5 w-5" />
                  Your Rights
                </CardTitle>
              </CardHeader>
              <CardContent className="prose dark:prose-invert max-w-none">
                <p>You have the right to:</p>
                <ul>
                  <li>Access your personal information</li>
                  <li>Correct inaccurate information</li>
                  <li>Request deletion of your information</li>
                  <li>Opt-out of marketing communications</li>
                  <li>Data portability</li>
                </ul>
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
                <p>If you have questions about this Privacy Policy, please contact us at:</p>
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

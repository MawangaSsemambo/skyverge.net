'use client'
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Phone, Mail, MapPin, Clock } from "lucide-react"

export default function ContactsPage() {
  return (
    <div className="container mx-auto px-4 py-12 bg-blue-500">
      
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4">Contact Us</h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Get in touch with our team of financial experts. We're here to help you with all your insurance, banking, and
          real estate needs.
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-12">
        {/* Contact Form */}
        <Card >
          <CardHeader>
            <CardTitle>Send us a Message</CardTitle>
            <CardDescription>Fill out the form below and we'll get back to you within 24 hours.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="cursor-target">
                <Label htmlFor="firstName">First Name</Label>
                <Input id="firstName" placeholder="AISHA " />
              </div>
              <div>
                <Label htmlFor="lastName">Last Name</Label>
                <Input id="lastName" placeholder="NATUKUNDA " />
              </div>
            </div>
            <div>
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" placeholder="aisha.natukundu@example.com" />
            </div>
            <div>
              <Label htmlFor="phone">Phone</Label>
              <Input id="phone" type="tel" placeholder="+256 774 236 692" />
              
            </div>
            <div>
              <Label htmlFor="service">Service Interest</Label>
              <select className="w-full p-2 border border-gray-300 rounded-md">
                <option value="">Select a service</option>
                <option value="insurance">Insurance</option>
                <option value="banking">Banking</option>
                <option value="real-estate">Real Estate</option>
                <option value="general">General Inquiry</option>
              </select>
            </div>
            <div>
              <Label htmlFor="message">Message</Label>
              <Textarea id="message" placeholder="Tell us how we can help you..." rows={6} />
            </div>
            <Button className="w-full onclick={()=> setMessage()}" > Send Message </Button>
          </CardContent>
        </Card>

        {/* Contact Information */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Get in Touch</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-blue-600" />
                <div>
                  <p className="font-medium">Phone</p>
                  <p className="text-gray-600">  +256 774 236 692 </p>
                   <p className="text-gray-600"> +256 703 028 897 </p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-blue-600" />
                <div>
                  <p className="font-medium">Email</p>
                  <p className="text-gray-600">info@skyverge.com</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin className="h-5 w-5 text-blue-600" />
                <div>
                  <p className="font-medium">Address</p>
                  <p className="text-gray-600">
                    Plot 3 Kafu Road
                    <br />
                    Nakasero ,Kampala Uganda
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Clock className="h-5 w-5 text-blue-600" />
                <div>
                  <p className="font-medium">Business Hours</p>
                  <p className="text-gray-600">
                    Mon-Fri: 9:00 AM - 6:00 PM
                    <br />
                    Sat: 9:00 AM - 2:00 PM
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Office Locations</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <h4 className="font-medium">Main Office</h4>
                  <p className="text-gray-600">FAIRWAY HOTEL Plot 3 Kafu Road, Nakasero Kampala Uganda</p>
                </div>
                <div>
                  <h4 className="font-medium">Branch Office</h4>
                  <p className="text-gray-600">Serogoye Road Buloba,P.O.Box 184698 Kampala Uganda</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

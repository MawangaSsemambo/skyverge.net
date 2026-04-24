"use client"

import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Shield, Building2, CreditCard, TrendingUp, Users, Award } from "lucide-react"
import { useState } from 'react';
import { ChevronDown } from "lucide-react";
import AfricanFlagsCarousel from"@/components/africanflagsCarousel.jsx";
import navbar from "@/components/navbar.jsx";
import Link from "next/link"



export default function HomePage() {
const [isInsuranceOpen, setInsuranceOpen] = useState(false);
const [isBankingOpen, setBankingOpen] = useState(false);
const [isRealEstateOpen, setRealEstateOpen] = useState(false); 




  return (
    <div className="flex flex-col min-h-screen">
    
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-blue-900 to-blue-700 text-white py-20">
    
        <div className="container mx-auto px-4">

          <div className="grid lg:grid-cols-2 gap-12 items-center">
   
  <div className="absolute inset-0 bg-amber-400/50  overflow-hidden opacity-80">

    <img 
      src="/map-1.png" 
      alt="Background map"
      className="w-full h-full object-cover object-center"
    />

  </div>


            
  <div>
            
              <p className="text-xl mb-8 text-blue-100">
                Comprehensive solutions for insurance, banking, and real estate needs. Building your financial future
                with expertise and trust.
              </p>
              
  </div>

          <div className="relative">
  <Image
    src="/skyvergelogo.svg"
    alt="Financial Services"
    width={300}
    height={300}
    className="rounded-lg shadow-2xl animate-float" // Added animation class
  />
</div>
          </div>
        </div>
      </section>
      {/* Services Overview */}
        <AfricanFlagsCarousel/>
      <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">          
            <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Services</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Comprehensive financial solutions tailored to meet your personal and business needs
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
           <Card className="text-center hover:shadow-lg transition-all duration-300 hover:-translate-y-1 group">
        <CardHeader className="relative overflow-hidden rounded-t-lg"> 
          <div className="relative h-75 w-full">
          <Image
                src="/insurance.jpg"
                alt="Insurance"
                fill
                className="object-cover transition-all duration-500 group-hover:scale-105"
             />
         <div className="absolute inset-0 bg-blue-600/20" />
          </div>
         </CardHeader>
  <CardContent className="pt-6">
           <CardTitle className="text-xl mb-2">   Insurance     </CardTitle>
               <CardDescription className="mb-4">
                      Protect what matters most with our comprehensive insurance solutions
                       </CardDescription>
      <div className="mb-4">
       <button 
               className="flex items-center justify-center gap-2 w-full text-sm text-gray-600 hover:text-blue-600 transition-colors py-2 relative"
               onClick={() => setInsuranceOpen(!isInsuranceOpen)}
             >
             <span className="text-center">View Insurance Options</span>
            <ChevronDown className={`h-4 w-4 absolute right-4 transition-transform ${isInsuranceOpen ? 'rotate-180' : ''}`} />
  </button>
  <div className={`overflow-hidden transition-all duration-300 ${isInsuranceOpen ? 'max-h-40' : 'max-h-0'}`}>
    <ul className="text-sm text-gray-600 space-y-2 pl-4 pt-2">
      <li className="hover:text-blue-600 transition-colors hover:pl-2">Life Insurance</li>
      <li className="hover:text-blue-600 transition-colors hover:pl-2">Health Insurance</li>
      <li className="hover:text-blue-600 transition-colors hover:pl-2">Property Insurance</li>
      <li className="hover:text-blue-600 transition-colors hover:pl-2">Auto Insurance</li>
    </ul>
  </div>
      </div> 
    <Link href="/insurance">

      <Button      variant="outline"  className="w-full border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white transition-colors" >
        Learn More
      </Button>
    </Link>
  </CardContent>
</Card>
         <Card className="text-center hover:shadow-lg transition-all duration-300 hover:-translate-y-1 group">
              <CardHeader>
                 <div className="relative h-75 w-full">
          <Image
                src="/bankinghall.webp"
                alt="Insurance"
                fill
                className="object-cover transition-all duration-500 group-hover:scale-105"
             />
         <div className="absolute inset-0 bg-blue-600/20" />
          </div>
                <CreditCard className="h-12 w-12 text-green-600 mx-auto mb-4" />
                <CardTitle>  Banking  </CardTitle>
                <CardDescription>Modern banking solutions for individuals and businesses</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="mb-4">
   <button className="flex items-center justify-center gap-2 w-full text-sm text-gray-600 hover:text-blue-600 transition-colors py-2 relative" onClick={() => setBankingOpen(!isBankingOpen)}>
             
             <span> Banking  Options   </span>
              <ChevronDown className={`h-4 w-4 transition-transform ${isBankingOpen ? 'rotate-180' : ''}`} />
       </button>
  <div className={`overflow-hidden transition-all duration-300 ${isBankingOpen ? 'max-h-40' : 'max-h-0'}`}>
    <ul className="text-sm text-gray-600 space-y-2 mb-4">
                  <li>Personal Banking</li>
                  <li>Business Accounts</li>
                  <li>Loans & Mortgages</li>
                  <li>Investment Services</li>
                </ul>
      </div>
         </div>
                <Link href="/banking">
                    <Button      variant="outline"  className="w-full border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white transition-colors" >
                    Learn More
                  </Button>

                </Link>
              </CardContent>
            </Card>
            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                 <div className="relative h-75 w-full">
          <Image
                src="/kampala-city.jpg"
                alt="Real Estate"
                fill
                className="object-cover transition-all duration-500 group-hover:scale-105"
             />
         <div className="absolute inset-0 bg-blue-600/20" />
          </div>   
                <Building2 className="h-12 w-12 text-purple-600 mx-auto mb-4" />
                <CardTitle> Real Estate </CardTitle>
                <CardDescription> Expert guidance for all your property investment needs </CardDescription>
              </CardHeader>
              <CardContent>
               <button  className="flex items-center justify-center gap-2 w-full text-sm text-gray-600 hover:text-blue-600 transition-colors py-2 relative" onClick={() => setRealEstateOpen(!isRealEstateOpen)}>
                 <span> Real Estate  Options   </span>
                       <ChevronDown className={`h-4 w-4 transition-transform ${isRealEstateOpen ? 'rotate-180' : ''}`} />    
                       </button>
                 <div className={`overflow-hidden transition-all duration-300 ${isRealEstateOpen ? 'max-h-40' : 'max-h-0'}`}>   
                <ul className="text-sm text-gray-600 space-y-2 mb-4">
                  <li>Property Sales</li>
                  <li>Property Management</li>
                  <li>Investment Consulting</li>
                  <li>Market Analysis</li>
                </ul>
                  </div>
                <Link href="/real-estate">
                   <Button      variant="outline"  className="w-full border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white transition-colors" >
                    Learn More
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
<section className="py-16 bg-amber-300 relative  overflow-hidden">
  {/* Background SVG Pattern */}
    <div 
    className="absolute inset-0 bg-[url('/chase-1.png')] bg-center  opacity-50"
    style={{ 
      backgroundSize: '500px',  // Adjust this value to control pattern density
      backgroundAttachment: 'fixed'  // Makes the pattern stay fixed during scroll
    }}
  ></div>
  <div className="container mx-auto px-4 relative z-10">
    <div className="text-center mb-12">
      <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Choose Us</h2>
      <p className="text-xl text-gray-600">Trusted by thousands of clients for over two decades</p>
    </div>
    <div className="grid md:grid-cols-3 gap-8">
      <div className="text-center bg-white/90 p-6 rounded-lg backdrop-blur-sm hover:bg-white transition-all">
        <img 
          src="/profile.jpeg"
          alt="Happy clients" 
          className="h-50 w-50 object-cover mx-auto mb-4 rounded-full"
        />
        <h3 className="text-xl font-semibold mb-2">14+ Years Experience</h3>
        <p className="text-gray-600">Decades of expertise in financial services and market knowledge</p>
      </div>

      <div className="text-center bg-white/90 p-6 rounded-lg backdrop-blur-sm hover:bg-white transition-all">
        <img 
          src="/clientel.jpeg"
          alt="Happy clients" 
          className="h-50 w-50 object-cover mx-auto mb-4 rounded-full"
        />
        <h3 className="text-xl font-semibold mb-2">10,000+ Happy Clients</h3>
        <p className="text-gray-600">Trusted by individuals and businesses across the region</p>
      </div>
      <div className="text-center bg-white/90 p-6 rounded-lg backdrop-blur-sm hover:bg-white transition-all">
        <img 
          src="/happyclients.jpeg"
          alt="Happy clients" 
          className="h-50 w-50 object-cover mx-auto mb-4 rounded-full"
        />
        <h3 className="text-xl font-semibold mb-2">Award Winning Service</h3>
        <p className="text-gray-600">Recognized for excellence in customer service and innovation</p>
      </div>
    </div>
  </div>
</section>
      {/* CTA Section */}
      <section className="py-16 bg-blue-900 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Get Started?</h2>
          <p className="text-xl mb-8 text-blue-100">
            Contact us today for a free consultation and discover how we can help you achieve your financial goals
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contacts">
              <Button size="lg" className="bg-white text-blue-900 hover:bg-blue-50">
                Contact Us
              </Button>
            </Link>
            <Link href="/registration">
              <Button
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-blue-900"
              >
                Register Now
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

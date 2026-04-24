"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Menu, Building2 } from "lucide-react"
import Image from "next/image"

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  const navItems = [
    { name: <Button className='border-black text-black hover:bg-black hover:text-white text-xs font-medium tracking-widest uppercase bg-transparent px-6 transition-all duration-300 hover:scale-105'> <a href="/">  Home  </a> </Button>},
    { name: <Button className='border-black text-black hover:bg-black hover:text-white text-xs font-medium tracking-widest uppercase bg-transparent px-6 transition-all duration-300 hover:scale-105'> <a href='/services'>  Services  </a>  </Button> },
    { name: <Button className='border-black text-black hover:bg-black hover:text-white text-xs font-medium tracking-widest uppercase bg-transparent px-6 transition-all duration-300 hover:scale-105'> <a href='/insurance'> Insurance  </a> </Button> },
    { name: <Button className='border-black text-black hover:bg-black hover:text-white text-xs font-medium tracking-widest uppercase bg-transparent px-6 transition-all duration-300 hover:scale-105'> <a href='/banking'> Banking </a> </Button>},
    { name: <Button className='border-black text-black hover:bg-black hover:text-white text-xs font-medium tracking-widest uppercase bg-transparent px-6 transition-all duration-300 hover:scale-105'> <a href='/real-Estate'> Real Estate </a> </Button> },
    { name: <Button className='border-black text-black hover:bg-black hover:text-white text-xs font-medium tracking-widest uppercase bg-transparent px-6 transition-all duration-300 hover:scale-105'> <a href='/gallery'> Gallery </a> </Button>},
    { name: <Button className='border-black text-black hover:bg-black hover:text-white text-xs font-medium tracking-widest uppercase bg-transparent px-6 transition-all duration-300 hover:scale-105'> <a href= '/news'> News </a> </Button>},
    { name: <Button className='border-black text-black hover:bg-black hover:text-white text-xs font-medium tracking-widest uppercase bg-transparent px-6 transition-all duration-300 hover:scale-105'> <a href='/downloads'> DownLoads </a> </Button> },
    { name: <Button className='border-black text-black hover:bg-black hover:text-white text-xs font-medium tracking-widest uppercase bg-transparent px-6 transition-all duration-300 hover:scale-105'> <a href='/contacts'> Contacts  </a> </Button> },
  ]

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center space-x-3">
        
           <div className="flex items-center">
            <Image
              src="/skyvergelogo.svg" // Path to your logo image
              alt="SKYVERGE Logo"
              width={900} // Adjust width as needed
              height={900} // Adjust height as needed
              // Adjust styling as needed
            />
          </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-6">
            {navItems.map((item) => (
              <ul
                key={item.id}
                className="text-xl font-bold text-gray-700 hover:text-blue-600 transition-colors"
              >
                {item.name}
              </ul>
            ))}
          </div>

          <div className="hidden lg:flex items-center space-x-4">
            <Button variant="outline">
                       <a href='/registration'>
                                 Register
                        </a>
                </Button>
            
            <Button>
              Get Quote
              </Button>
          </div>

          {/* Mobile Navigation */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild className="lg:hidden">
              <Button variant="outline" size="icon">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Toggle navigation menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[400px]">
              <div className="flex flex-col space-y-4 mt-8">
                {navItems.map((itemNav) => (
                  <Link
                    key={itemNav.name}
                    className="text-lg font-medium text-gray-700 hover:text-blue-600 transition-colors"
                    onClick={() => setIsOpen(false)}
                  >
                    {itemNav.name}
                  </Link>
                ))}
                <div className="flex flex-col space-y-2 pt-4 border-t">
                  <Link href="/registration" onClick={() => setIsOpen(false)}>
                    <Button variant="outline" className="w-full">
                      Register
                    </Button>
                  </Link>
                  <Button className="w-full">Get Quote</Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
      
    </header>
  )
}

import React from "react"
import { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import { Toaster } from 'sonner';


const inter = Inter({ subsets: ["latin"] })

export const metadata = {
        title: "SKYVERGE - Insurance, Banking & Real Estate Services",
  description:"Comprehensive financial services including insurance, banking, and real estate solutions. Your trusted partner for all financial needs.",
  
}

export default function RootLayout( {children} ) 

{
  return (
    <html lang="en">
      <body className={inter.className}>
          <Navbar/>
          <main >
            {children}
            </main>
        <Footer/>
      </body>
    </html>
  )
}

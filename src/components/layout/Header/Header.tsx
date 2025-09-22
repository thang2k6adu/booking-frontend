"use client"
import { useState } from "react"
import Logo from "./Logo"
import Navigation from "./Navigation"
import MobileMenuButton from "./MobileMenuButton"
import UserProfileButton from "./UserProfileButton"
import MobileNavigation from "./MobileNavigation"
import { Button } from "~/components/ui/button"

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen)

  return (
    <header className="w-full h-70px bg-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Logo />

          <Navigation />

          <div className="flex items-center space-x-4">
            <Button className="hidden sm:inline-flex bg-gray-800 hover:bg-gray-700 text-white px-6 py-2 rounded-full">
              Become A Host
            </Button>
            <MobileMenuButton isOpen={isMobileMenuOpen} toggle={toggleMobileMenu} />
            <UserProfileButton />
          </div>
        </div>

        <MobileNavigation isOpen={isMobileMenuOpen} />
      </div>
    </header>
  )
}

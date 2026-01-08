"use client"

import { useState, useEffect } from "react"
import { Menu, X } from "lucide-react"
import { Button } from "./ui/button"

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })
    setIsMobileMenuOpen(false)
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-white/95 backdrop-blur-md shadow-md" : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-2">
        <div className="flex items-center justify-between h-20">
          {/* Logo et titre */}
          <div className="flex items-center ">
            <img src="/logo.png" alt="Achats Horizon Logo" className="h-20 w-30" />
            <div className="flex flex-col">
              <h1 className="text-2xl font-bold text-[#1E3A5F]">Achats Horizon</h1>
              <p className="text-sm text-gray-600 hidden sm:block">L'horizon à votre porte</p>
            </div>
          </div>

          {/* Navigation Desktop */}
          <nav className="hidden lg:flex items-center gap-8">
            <button
              onClick={() => scrollToSection("hero")}
              className="text-[#1E3A5F] hover:text-[#2E8B57] transition-colors font-medium"
            >
              Accueil
            </button>
            <button
              onClick={() => scrollToSection("about")}
              className="text-[#1E3A5F] hover:text-[#2E8B57] transition-colors font-medium"
            >
              À propos
            </button>
            <button
              onClick={() => scrollToSection("services")}
              className="text-[#1E3A5F] hover:text-[#2E8B57] transition-colors font-medium"
            >
              Services
            </button>
            <button
              onClick={() => scrollToSection("process")}
              className="text-[#1E3A5F] hover:text-[#2E8B57] transition-colors font-medium"
            >
              Comment ça marche
            </button>
            <button
              onClick={() => scrollToSection("contact")}
              className="text-[#1E3A5F] hover:text-[#2E8B57] transition-colors font-medium"
            >
              Contact
            </button>
            <Button
              onClick={() => window.open("https://wa.me/243YOUR_NUMBER", "_blank")}
              className="bg-[#2E8B57] hover:bg-[#2E8B57]/90 text-white"
            >
              WhatsApp
            </Button>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 text-[#1E3A5F] hover:text-[#2E8B57] transition-colors"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Navigation Mobile */}
        {isMobileMenuOpen && (
          <nav className="lg:hidden pb-4 space-y-2 animate-fade-in">
            <button
              onClick={() => scrollToSection("hero")}
              className="block w-full text-left px-4 py-2 text-[#1E3A5F] hover:bg-gray-100 rounded-md transition-colors"
            >
              Accueil
            </button>
            <button
              onClick={() => scrollToSection("about")}
              className="block w-full text-left px-4 py-2 text-[#1E3A5F] hover:bg-gray-100 rounded-md transition-colors"
            >
              À propos
            </button>
            <button
              onClick={() => scrollToSection("services")}
              className="block w-full text-left px-4 py-2 text-[#1E3A5F] hover:bg-gray-100 rounded-md transition-colors"
            >
              Services
            </button>
            <button
              onClick={() => scrollToSection("process")}
              className="block w-full text-left px-4 py-2 text-[#1E3A5F] hover:bg-gray-100 rounded-md transition-colors"
            >
              Comment ça marche
            </button>
            <button
              onClick={() => scrollToSection("contact")}
              className="block w-full text-left px-4 py-2 text-[#1E3A5F] hover:bg-gray-100 rounded-md transition-colors"
            >
              Contact
            </button>
            <Button
              onClick={() => window.open("https://wa.me/243998630122", "_blank")}
              className="w-full bg-[#2E8B57] hover:bg-[#2E8B57]/90 text-white mt-4"
            >
              Contacter via WhatsApp
            </Button>
          </nav>
        )}
      </div>
    </header>
  )
}

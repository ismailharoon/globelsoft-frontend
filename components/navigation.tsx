"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Menu, X } from "lucide-react"

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const pathname = usePathname()

  const navItems = [
    { href: "/", label: "Home" },
    { href: "/services", label: "Services" },
    { href: "/portfolio", label: "Portfolio" },
    { href: "/about", label: "About Us" },
    { href: "/contact", label: "Contact" },
  ]

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10)
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
 <nav
      className={`sticky top-0 z-50 transition-all duration-500 border-b ${
        isScrolled ? "glass shadow-lg border-border/50" : "bg-background/60 backdrop-blur-sm border-transparent"
      }`}
    >
      <div className="container mx-auto px-0 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

<Link href="/" className="flex items-center space-x-2 group">
  <div
    className="w-12 h-12 bg-green-600 rounded-xl flex items-center justify-center 
               group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 
               shadow-lg group-hover:shadow-xl animate-pulse"
  >
    <span className="text-white font-extrabold text-xl">G</span>
  </div>

  <span className="text-3xl md:text-4xl font-extrabold tracking-wide inline-block group cursor-pointer">
    <span className="text-black transition-all duration-500 ease-in-out">Globel</span>
    <span className="text-green-600 ml-1 transition-all duration-500 ease-in-out">Soft</span>
  </span>
</Link>


          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`text-foreground hover:text-primary transition-all duration-300 font-medium relative group py-2 px-3 rounded-lg hover:bg-primary/5 flex items-center gap-1 ${
                  pathname === item.href ? "text-primary bg-primary/10" : ""
                }`}
              >
                {item.label}
                <span
                  className={`absolute bottom-0 left-3 h-0.5 bg-gradient-to-r from-primary to-secondary transition-all duration-300 ${
                    pathname === item.href ? "w-[calc(100%-24px)]" : "w-0 group-hover:w-[calc(100%-24px)]"
                  }`}
                ></span>
              </Link>
            ))}
            <Link href="/contact#inquiry-form" scroll={false}>
            <Button className="btn-hover bg-gradient-to-r from-primary to-secondary hover:from-secondary hover:to-primary text-primary-foreground shadow-lg hover:shadow-xl">
              Get Quote
            </Button>
            </Link>
          
          </div>

          <div className="md:hidden">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle menu"
              className="hover:scale-110 hover:bg-primary/10 transition-all duration-300 icon-animate"
            >
              <div className={`transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}>
                {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </div>
            </Button>
          </div>
        </div>

        {isOpen && (
          <div className="md:hidden animate-slide-in-up">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 glass border-t border-border/50 rounded-b-xl shadow-xl mx-2 mb-2">
              {navItems.map((item, index) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`block px-4 py-3 text-foreground hover:text-primary hover:bg-primary/10 transition-all duration-300 font-medium rounded-lg smooth-transition stagger-${index + 1} ${
                    pathname === item.href ? "text-primary bg-primary/10" : ""
                  }`}
                  onClick={() => setIsOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
              <div className="px-4 py-3 stagger-5">
                <Button className="w-full btn-hover bg-gradient-to-r from-primary to-secondary hover:from-secondary hover:to-primary text-primary-foreground shadow-lg hover:shadow-xl">
                  Get Quote
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>

  )
}

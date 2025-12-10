"use client"

import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Menu, X } from "lucide-react"
import { useState } from "react"
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu"

export function SiteHeader() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const services = [
    { name: "Stratégie & Conseil", href: "/services/strategie" },
    { name: "Développement Web & Mobile", href: "/services/developpement" },
    { name: "E-commerce & Paiements", href: "/services/ecommerce" },
    { name: "Digitalisation", href: "/services/digitalisation" },
    { name: "Cybersécurité", href: "/services/cybersecurite" },
    { name: "Hébergement & Maintenance", href: "/services/hebergement" },
    { name: "Intelligence Artificielle", href: "/services/ia" },
  ]

  return (
    <header className="sticky top-0 z-50 w-full animate-in slide-in-from-top border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 duration-300">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 lg:px-8">
        <Link href="/" className="flex items-center transition-transform duration-300 hover:scale-105">
          <Image
            src="/devimpactplus-logo.jpeg"
            alt="DEVIMPACTPLUS"
            width={180}
            height={50}
            className="h-10 w-auto"
            priority
          />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-6 lg:flex">
          <Link
            href="/"
            className="relative text-sm font-medium transition-colors after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-primary after:transition-all after:duration-300 hover:text-primary hover:after:w-full"
          >
            Accueil
          </Link>
          <Link
            href="/about"
            className="relative text-sm font-medium transition-colors after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-primary after:transition-all after:duration-300 hover:text-primary hover:after:w-full"
          >
            À propos
          </Link>

          <NavigationMenu>
            <NavigationMenuList>
              <NavigationMenuItem>
                <NavigationMenuTrigger className="text-sm font-medium">Services</NavigationMenuTrigger>
                <NavigationMenuContent>
                  <ul className="grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2 lg:w-[600px]">
                    {services.map((service) => (
                      <li key={service.name}>
                        <NavigationMenuLink asChild>
                          <Link
                            href={service.href}
                            className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-all duration-300 hover:scale-105 hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
                          >
                            <div className="text-sm font-medium leading-none">{service.name}</div>
                          </Link>
                        </NavigationMenuLink>
                      </li>
                    ))}
                  </ul>
                </NavigationMenuContent>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>

          <Link
            href="/realisations"
            className="relative text-sm font-medium transition-colors after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-primary after:transition-all after:duration-300 hover:text-primary hover:after:w-full"
          >
            Réalisations
          </Link>
          <Link
            href="/blog"
            className="relative text-sm font-medium transition-colors after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-primary after:transition-all after:duration-300 hover:text-primary hover:after:w-full"
          >
            Blog
          </Link>
        </nav>

        {/* CTA Buttons */}
        <div className="hidden items-center gap-2 lg:flex">
          <Button variant="outline" asChild className="transition-all duration-300 hover:scale-105 bg-transparent">
            <Link href="/contact">Contact</Link>
          </Button>
          <Button asChild className="transition-all duration-300 hover:scale-105 hover:shadow-lg">
            <Link href="/contact?action=devis">Demander un devis</Link>
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="transition-transform duration-300 hover:scale-110 lg:hidden"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <div className="animate-in slide-in-from-top border-t border-border bg-background duration-300 lg:hidden">
          <nav className="container mx-auto flex flex-col gap-4 px-4 py-6">
            <Link
              href="/"
              className="text-sm font-medium transition-colors hover:text-primary"
              onClick={() => setMobileMenuOpen(false)}
            >
              Accueil
            </Link>
            <Link
              href="/about"
              className="text-sm font-medium transition-colors hover:text-primary"
              onClick={() => setMobileMenuOpen(false)}
            >
              À propos
            </Link>
            <div className="flex flex-col gap-2 pl-4">
              <div className="text-sm font-semibold text-muted-foreground">Services</div>
              {services.map((service) => (
                <Link
                  key={service.name}
                  href={service.href}
                  className="text-sm transition-colors hover:text-primary"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {service.name}
                </Link>
              ))}
            </div>
            <Link
              href="/realisations"
              className="text-sm font-medium transition-colors hover:text-primary"
              onClick={() => setMobileMenuOpen(false)}
            >
              Réalisations
            </Link>
            <Link
              href="/blog"
              className="text-sm font-medium transition-colors hover:text-primary"
              onClick={() => setMobileMenuOpen(false)}
            >
              Blog
            </Link>
            <div className="flex flex-col gap-2 pt-4">
              <Button variant="outline" asChild>
                <Link href="/contact" onClick={() => setMobileMenuOpen(false)}>
                  Contact
                </Link>
              </Button>
              <Button asChild>
                <Link href="/contact?action=devis" onClick={() => setMobileMenuOpen(false)}>
                  Demander un devis
                </Link>
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}

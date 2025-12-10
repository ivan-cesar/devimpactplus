import Link from "next/link"
import { Facebook, Linkedin, Twitter, Youtube } from "lucide-react"

export function SiteFooter() {
  const services = [
    { name: "Stratégie & Conseil", href: "/services/strategie" },
    { name: "Développement Web", href: "/services/developpement" },
    { name: "E-commerce", href: "/services/ecommerce" },
    { name: "Digitalisation", href: "/services/digitalisation" },
    { name: "Cybersécurité", href: "/services/cybersecurite" },
    { name: "Hébergement", href: "/services/hebergement" },
    { name: "Intelligence Artificielle", href: "/services/ia" },
  ]

  const quickLinks = [
    { name: "Accueil", href: "/" },
    { name: "À propos", href: "/about" },
    { name: "Réalisations", href: "/realisations" },
    { name: "Blog", href: "/blog" },
    { name: "Contact", href: "/contact" },
    { name: "Demander un devis", href: "/contact?action=devis" },
  ]

  const legal = [
    { name: "Mentions légales", href: "/legal/mentions-legales" },
    { name: "Politique de confidentialité", href: "/legal/confidentialite" },
    { name: "Conditions générales", href: "/legal/cgv" },
  ]

  return (
    <footer className="border-t border-border bg-muted/30">
      {/* Main Footer */}
      <div className="container mx-auto px-4 py-12 lg:px-8 lg:py-16">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* About */}
          <div>
            <h3 className="mb-4 text-lg font-bold text-accent">DEVIMPACTPLUS</h3>
            <p className="mb-4 text-sm leading-relaxed text-muted-foreground">
              Votre partenaire de confiance pour la transformation digitale. Solutions innovantes en développement web,
              mobile et conseil digital.
            </p>
            <div className="flex gap-3">
              <Link
                href="https://facebook.com"
                className="flex h-9 w-9 items-center justify-center rounded-md bg-primary/10 text-primary transition-colors hover:bg-accent hover:text-accent-foreground"
                aria-label="Facebook"
              >
                <Facebook className="h-4 w-4" />
              </Link>
              <Link
                href="https://twitter.com"
                className="flex h-9 w-9 items-center justify-center rounded-md bg-primary/10 text-primary transition-colors hover:bg-accent hover:text-accent-foreground"
                aria-label="Twitter"
              >
                <Twitter className="h-4 w-4" />
              </Link>
              <Link
                href="https://linkedin.com"
                className="flex h-9 w-9 items-center justify-center rounded-md bg-primary/10 text-primary transition-colors hover:bg-accent hover:text-accent-foreground"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-4 w-4" />
              </Link>
              <Link
                href="https://youtube.com"
                className="flex h-9 w-9 items-center justify-center rounded-md bg-primary/10 text-primary transition-colors hover:bg-accent hover:text-accent-foreground"
                aria-label="YouTube"
              >
                <Youtube className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="mb-4 font-semibold">Nos Services</h3>
            <ul className="space-y-2">
              {services.map((service) => (
                <li key={service.name}>
                  <Link
                    href={service.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-accent"
                  >
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-4 font-semibold">Liens rapides</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-sm text-muted-foreground transition-colors hover:text-accent">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-4 font-semibold">Contact</h3>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li>
                <strong className="text-foreground">Téléphone:</strong>
                <br />
                <a href="tel:+2250701987821" className="hover:text-accent transition-colors">
                  +225 07 01 98 78 21
                </a>
              </li>
              <li>
                <strong className="text-foreground">Email:</strong>
                <br />
                <a href="mailto:contact@devimpactplus.com" className="hover:text-accent transition-colors">
                  contact@devimpactplus.com
                </a>
              </li>
              <li>
                <strong className="text-foreground">Adresse:</strong>
                <br />
                Cocody
                <br />
                Abidjan, Côte d'Ivoire
              </li>
              <li>
                <strong className="text-foreground">Horaires:</strong>
                <br />
                Lun-Ven: 9h - 18h
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-border bg-muted/50">
        <div className="container mx-auto px-4 py-6 lg:px-8">
          <div className="flex flex-col items-center justify-between gap-4 text-sm text-muted-foreground md:flex-row">
            <p>&copy; 2025 DEVIMPACTPLUS. Tous droits réservés.</p>
            <div className="flex flex-wrap justify-center gap-4">
              {legal.map((item) => (
                <Link key={item.name} href={item.href} className="transition-colors hover:text-accent">
                  {item.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

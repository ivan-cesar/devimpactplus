import { SiteHeader } from "@/components/site-header"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowRight, Code, Cpu, Lock, Zap } from "lucide-react"
import Link from "next/link"
import { SiteFooter } from "@/components/site-footer"
import { FadeIn } from "@/components/fade-in"

export default function HomePage() {
  const pillars = [
    {
      icon: Zap,
      title: "Stratégie Digitale",
      description: "Audit complet et feuille de route pour votre transformation numérique",
      accent: "accent",
    },
    {
      icon: Code,
      title: "Développement",
      description: "Applications web et mobile sur mesure avec les dernières technologies",
    },
    {
      icon: Lock,
      title: "Sécurité & Automatisation",
      description: "Protection de vos données et optimisation de vos processus métiers",
    },
    {
      icon: Cpu,
      title: "Innovation & IA",
      description: "Solutions intelligentes et chatbots pour automatiser votre activité",
      accent: "accent",
    },
  ]

  const stats = [
    { value: "100+", label: "Projets réalisés" },
    { value: "50+", label: "Clients satisfaits" },
    { value: "5+", label: "Années d'expérience" },
    { value: "24/7", label: "Support disponible" },
  ]

  const recentProjects = [
    {
      title: "Plateforme E-commerce",
      category: "E-commerce",
      image: "/modern-ecommerce-platform.jpg",
    },
    {
      title: "Application Mobile Banking",
      category: "Mobile",
      image: "/banking-mobile-app-interface.jpg",
    },
    {
      title: "Dashboard Analytics",
      category: "Web App",
      image: "/analytics-dashboard.png",
    },
  ]

  const testimonials = [
    {
      quote:
        "DEVIMPACTPLUS a transformé notre présence en ligne. Leur expertise technique et leur accompagnement sont exceptionnels.",
      author: "Marie Dubois",
      role: "CEO, TechStart",
    },
    {
      quote: "Une équipe professionnelle qui comprend nos besoins et livre des solutions de qualité dans les délais.",
      author: "Jean Martin",
      role: "Directeur Digital, InnovCorp",
    },
  ]

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />

      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-border bg-primary py-20 text-primary-foreground lg:py-32">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <FadeIn>
              <h1 className="mb-6 text-balance text-4xl font-bold tracking-tight lg:text-6xl">
                Transformez votre entreprise avec l'expertise digitale
              </h1>
            </FadeIn>
            <FadeIn delay={200}>
              <p className="mb-8 text-pretty text-lg text-primary-foreground/90 lg:text-xl">
                Solutions sur mesure en développement web, mobile, e-commerce et transformation digitale pour propulser
                votre activité
              </p>
            </FadeIn>
            <FadeIn delay={400}>
              <div className="flex flex-col justify-center gap-4 sm:flex-row">
                <Button
                  size="lg"
                  className="bg-accent text-accent-foreground transition-all duration-300 hover:scale-105 hover:bg-accent/90 hover:shadow-lg hover:shadow-accent/30"
                  asChild
                >
                  <Link href="/contact?action=devis">
                    Demander un devis
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  asChild
                  className="bg-primary-foreground/10 text-primary-foreground transition-all duration-300 hover:scale-105 hover:bg-primary-foreground/20 hover:text-primary-foreground"
                >
                  <Link href="/about">En savoir plus</Link>
                </Button>
              </div>
            </FadeIn>
          </div>
        </div>

        {/* Decorative Element */}
        <div className="absolute inset-0 -z-10 opacity-20">
          <div className="absolute left-1/2 top-0 h-[500px] w-[500px] -translate-x-1/2 animate-pulse rounded-full bg-primary-foreground/20 blur-3xl" />
        </div>
      </section>

      {/* Stats Section */}
      <section className="border-b border-border bg-muted/30 py-12">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {stats.map((stat, index) => (
              <FadeIn key={index} delay={index * 100} direction="up">
                <div className="text-center transition-transform duration-300 hover:scale-110">
                  <div
                    className={`mb-2 text-3xl font-bold lg:text-4xl ${index % 2 === 0 ? "text-primary" : "text-accent"}`}
                  >
                    {stat.value}
                  </div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Pillars Section */}
      <section className="py-20 lg:py-32">
        <div className="container mx-auto px-4 lg:px-8">
          <FadeIn>
            <div className="mb-16 text-center">
              <h2 className="mb-4 text-balance text-3xl font-bold lg:text-5xl">Nos 4 piliers d'excellence</h2>
              <p className="mx-auto max-w-2xl text-pretty text-muted-foreground lg:text-lg">
                Une approche complète pour accompagner votre transformation digitale de bout en bout
              </p>
            </div>
          </FadeIn>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {pillars.map((pillar, index) => (
              <FadeIn key={index} delay={index * 150} direction="up">
                <Card
                  className={`group border-2 transition-all duration-300 ${pillar.accent ? "hover:border-accent hover:-translate-y-2 hover:shadow-xl hover:shadow-accent/20" : "hover:border-primary hover:-translate-y-2 hover:shadow-xl"}`}
                >
                  <CardContent className="p-6">
                    <pillar.icon
                      className={`mb-4 h-12 w-12 transition-all duration-300 group-hover:scale-110 ${pillar.accent ? "text-accent" : "text-primary"}`}
                    />
                    <h3 className="mb-2 text-xl font-semibold">{pillar.title}</h3>
                    <p className="text-sm text-muted-foreground">{pillar.description}</p>
                  </CardContent>
                </Card>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Recent Projects */}
      <section className="border-y border-border bg-muted/30 py-20 lg:py-32">
        <div className="container mx-auto px-4 lg:px-8">
          <FadeIn>
            <div className="mb-16 flex items-end justify-between">
              <div>
                <h2 className="mb-4 text-balance text-3xl font-bold lg:text-5xl">Réalisations récentes</h2>
                <p className="max-w-2xl text-pretty text-muted-foreground lg:text-lg">
                  Découvrez quelques-uns de nos projets qui ont transformé nos clients
                </p>
              </div>
              <Button
                variant="outline"
                asChild
                className="hidden bg-transparent transition-all duration-300 hover:scale-105 md:flex"
              >
                <Link href="/realisations">
                  Voir tout
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </FadeIn>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {recentProjects.map((project, index) => (
              <FadeIn key={index} delay={index * 100} direction="up">
                <Card className="group h-full overflow-hidden transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
                  <div className="relative overflow-hidden">
                    <img
                      src={project.image || "/placeholder.svg"}
                      alt={project.title}
                      className="aspect-video w-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                  </div>
                  <CardContent className="p-6">
                    <div className="mb-2 text-sm font-medium text-accent">{project.category}</div>
                    <h3 className="text-xl font-semibold transition-colors duration-300 group-hover:text-primary">
                      {project.title}
                    </h3>
                  </CardContent>
                </Card>
              </FadeIn>
            ))}
          </div>
          <div className="mt-8 text-center md:hidden">
            <Button variant="outline" asChild>
              <Link href="/realisations">
                Voir toutes nos réalisations
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 lg:py-32">
        <div className="container mx-auto px-4 lg:px-8">
          <FadeIn>
            <div className="mb-16 text-center">
              <h2 className="mb-4 text-balance text-3xl font-bold lg:text-5xl">Ce que disent nos clients</h2>
            </div>
          </FadeIn>
          <div className="grid gap-8 md:grid-cols-2">
            {testimonials.map((testimonial, index) => (
              <FadeIn key={index} delay={index * 200} direction={index % 2 === 0 ? "left" : "right"}>
                <Card className="transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
                  <CardContent className="p-8">
                    <div className="mb-4 text-4xl text-accent">"</div>
                    <p className="mb-6 text-pretty leading-relaxed">{testimonial.quote}</p>
                    <div>
                      <div className="font-semibold">{testimonial.author}</div>
                      <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                    </div>
                  </CardContent>
                </Card>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="border-t border-border bg-primary py-20 text-primary-foreground">
        <div className="container mx-auto px-4 lg:px-8">
          {/* Add fade-in animation to CTA content */}
          <FadeIn>
            <div className="mx-auto max-w-3xl text-center">
              <h2 className="mb-6 text-balance text-3xl font-bold lg:text-5xl">Prêt à démarrer votre projet ?</h2>
              <p className="mb-8 text-pretty text-lg text-primary-foreground/90">
                Discutons de vos besoins et créons ensemble la solution parfaite pour votre entreprise
              </p>
              <div className="flex flex-col justify-center gap-4 sm:flex-row">
                <Button
                  size="lg"
                  className="bg-accent text-accent-foreground transition-all duration-300 hover:scale-105 hover:bg-accent/90 hover:shadow-lg hover:shadow-accent/30"
                  asChild
                >
                  <Link href="/contact?action=devis">
                    Obtenir un devis gratuit
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  asChild
                  className="bg-primary-foreground/10 text-primary-foreground transition-all duration-300 hover:scale-105 hover:bg-primary-foreground/20 hover:text-primary-foreground"
                >
                  <Link href="/contact">Nous contacter</Link>
                </Button>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      <SiteFooter />
    </div>
  )
}

import { SiteHeader } from "@/components/site-header"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowRight, Check } from "lucide-react"
import Link from "next/link"
import { SiteFooter } from "@/components/site-footer"
import type { ReactNode } from "react"

interface ServiceLayoutProps {
  title: string
  description: string
  features: string[]
  process: Array<{ step: string; description: string }>
  technologies: string[]
  useCases: Array<{ title: string; description: string }>
  children?: ReactNode
}

export function ServiceLayout({
  title,
  description,
  features,
  process,
  technologies,
  useCases,
  children,
}: ServiceLayoutProps) {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />

      {/* Hero */}
      <section className="border-b border-border bg-primary py-16 text-primary-foreground lg:py-24">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="mb-6 text-balance text-4xl font-bold lg:text-5xl">{title}</h1>
            <p className="text-pretty text-lg text-primary-foreground/90 lg:text-xl">{description}</p>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4 lg:px-8">
          <h2 className="mb-12 text-center text-3xl font-bold lg:text-4xl">Ce que nous offrons</h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {features.map((feature, index) => (
              <Card key={index} className="border-2">
                <CardContent className="flex items-start gap-4 p-6">
                  <Check className="mt-1 h-5 w-5 flex-shrink-0 text-accent" />
                  <p className="leading-relaxed">{feature}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <section className="border-y border-border bg-muted/30 py-16 lg:py-24">
        <div className="container mx-auto px-4 lg:px-8">
          <h2 className="mb-12 text-center text-3xl font-bold lg:text-4xl">Cas d'usage</h2>
          <div className="grid gap-8 md:grid-cols-2">
            {useCases.map((useCase, index) => (
              <Card key={index}>
                <CardContent className="p-8">
                  <h3 className="mb-4 text-xl font-semibold text-accent">{useCase.title}</h3>
                  <p className="leading-relaxed text-muted-foreground">{useCase.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4 lg:px-8">
          <h2 className="mb-12 text-center text-3xl font-bold lg:text-4xl">Notre processus</h2>
          <div className="mx-auto max-w-3xl">
            <div className="space-y-8">
              {process.map((item, index) => (
                <div key={index} className="flex gap-6">
                  <div
                    className={`flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full text-lg font-bold ${index % 2 === 0 ? "bg-primary text-primary-foreground" : "bg-accent text-accent-foreground"}`}
                  >
                    {index + 1}
                  </div>
                  <div className="flex-1 pt-2">
                    <h3 className="mb-2 text-xl font-semibold">{item.step}</h3>
                    <p className="leading-relaxed text-muted-foreground">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Technologies */}
      <section className="border-t border-border bg-muted/30 py-16 lg:py-24">
        <div className="container mx-auto px-4 lg:px-8">
          <h2 className="mb-12 text-center text-3xl font-bold lg:text-4xl">Technologies utilisées</h2>
          <div className="mx-auto flex max-w-4xl flex-wrap justify-center gap-4">
            {technologies.map((tech, index) => (
              <div
                key={index}
                className="rounded-lg border-2 border-border bg-background px-6 py-3 text-sm font-medium transition-colors hover:border-accent hover:text-accent"
              >
                {tech}
              </div>
            ))}
          </div>
        </div>
      </section>

      {children}

      {/* CTA */}
      <section className="border-t border-border bg-primary py-16 text-primary-foreground">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="mb-6 text-balance text-3xl font-bold lg:text-4xl">Intéressé par ce service ?</h2>
            <p className="mb-8 text-pretty text-lg text-primary-foreground/90">
              Contactez-nous pour discuter de votre projet et obtenir un devis personnalisé
            </p>
            <div className="flex flex-col justify-center gap-4 sm:flex-row">
              <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90" asChild>
                <Link href="/contact?action=devis">
                  Demander un devis
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                asChild
                className="bg-primary-foreground/10 text-primary-foreground hover:bg-primary-foreground/20 hover:text-primary-foreground"
              >
                <Link href="/contact">Nous contacter</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  )
}

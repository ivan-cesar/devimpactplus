import { SiteHeader } from "@/components/site-header"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react"
import Link from "next/link"
import { notFound } from "next/navigation"
import { SiteFooter } from "@/components/site-footer"

const projects = [
  {
    id: 1,
    title: "Plateforme E-commerce BioNature",
    category: "E-commerce",
    image: "/project-ecommerce-bionature.jpg",
    tags: ["Next.js", "Stripe", "Tailwind CSS", "Vercel"],
    problem:
      "BioNature, entreprise spécialisée dans les produits biologiques, avait une présence en ligne limitée et perdait des opportunités de vente. Leur site existant était lent et ne permettait pas de gérer efficacement leur catalogue croissant de 500+ produits.",
    solution:
      "Nous avons développé une plateforme e-commerce complète avec Next.js pour des performances optimales. Intégration de Stripe pour les paiements sécurisés, système de gestion de stocks en temps réel, filtres avancés et recommandations personnalisées. Le tout avec une interface intuitive et un processus de commande simplifié.",
    technologies: ["Next.js 14", "React", "TypeScript", "Stripe", "Tailwind CSS", "Vercel", "PostgreSQL"],
    results: [
      "Augmentation des ventes de 250% en 6 mois",
      "4000+ commandes traitées avec succès",
      "Temps de chargement moyen < 2 secondes",
      "Taux de conversion augmenté de 8% à 18%",
      "Score Google PageSpeed: 96/100",
    ],
    testimonial: {
      quote:
        "DEVIMPACTPLUS a transformé notre business. La nouvelle plateforme est rapide, intuitive et nos ventes ont explosé !",
      author: "Sophie Laurent",
      role: "Directrice, BioNature",
    },
  },
  // Add more projects with similar detailed structure...
]

export default function ProjectDetailPage({ params }: { params: { id: string } }) {
  const project = projects.find((p) => p.id === Number.parseInt(params.id))

  if (!project) {
    notFound()
  }

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />

      {/* Back Button */}
      <div className="border-b border-border bg-muted/30 py-4">
        <div className="container mx-auto px-4 lg:px-8">
          <Button variant="ghost" asChild>
            <Link href="/realisations">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Retour aux réalisations
            </Link>
          </Button>
        </div>
      </div>

      {/* Hero */}
      <section className="border-b border-border py-12 lg:py-16">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="mb-6">
            <Badge className="mb-4 bg-primary text-primary-foreground">{project.category}</Badge>
            <h1 className="mb-4 text-balance text-4xl font-bold lg:text-5xl">{project.title}</h1>
            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <Badge key={tag} variant="secondary">
                  {tag}
                </Badge>
              ))}
            </div>
          </div>
          <div className="overflow-hidden rounded-lg">
            <img src={project.image || "/placeholder.svg"} alt={project.title} className="w-full object-cover" />
          </div>
        </div>
      </section>

      {/* Problem */}
      <section className="py-12 lg:py-16">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="mx-auto max-w-4xl">
            <h2 className="mb-6 text-3xl font-bold lg:text-4xl">Problématique</h2>
            <p className="text-lg leading-relaxed text-muted-foreground">{project.problem}</p>
          </div>
        </div>
      </section>

      {/* Solution */}
      <section className="border-y border-border bg-muted/30 py-12 lg:py-16">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="mx-auto max-w-4xl">
            <h2 className="mb-6 text-3xl font-bold lg:text-4xl">Solution</h2>
            <p className="text-lg leading-relaxed text-muted-foreground">{project.solution}</p>
          </div>
        </div>
      </section>

      {/* Technologies */}
      <section className="py-12 lg:py-16">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="mx-auto max-w-4xl">
            <h2 className="mb-8 text-3xl font-bold lg:text-4xl">Technologies utilisées</h2>
            <div className="flex flex-wrap gap-3">
              {project.technologies.map((tech) => (
                <div key={tech} className="rounded-lg border-2 border-border bg-background px-6 py-3 font-medium">
                  {tech}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Results */}
      <section className="border-t border-border bg-muted/30 py-12 lg:py-16">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="mx-auto max-w-4xl">
            <h2 className="mb-8 text-3xl font-bold lg:text-4xl">Résultats</h2>
            <div className="grid gap-4 md:grid-cols-2">
              {project.results.map((result, index) => (
                <Card key={index}>
                  <CardContent className="flex items-start gap-4 p-6">
                    <CheckCircle2 className="mt-1 h-6 w-6 flex-shrink-0 text-primary" />
                    <p className="text-lg leading-relaxed">{result}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonial */}
      {project.testimonial && (
        <section className="py-12 lg:py-16">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="mx-auto max-w-4xl">
              <Card className="border-2">
                <CardContent className="p-8 lg:p-12">
                  <div className="mb-6 text-5xl text-primary">"</div>
                  <p className="mb-6 text-xl leading-relaxed">{project.testimonial.quote}</p>
                  <div>
                    <div className="font-semibold">{project.testimonial.author}</div>
                    <div className="text-sm text-muted-foreground">{project.testimonial.role}</div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="border-t border-border bg-primary py-16 text-primary-foreground">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="mb-6 text-balance text-3xl font-bold lg:text-4xl">Vous voulez un projet similaire ?</h2>
            <p className="mb-8 text-pretty text-lg text-primary-foreground/90">
              Contactez-nous pour discuter de votre projet et obtenir un devis personnalisé
            </p>
            <div className="flex flex-col justify-center gap-4 sm:flex-row">
              <Button size="lg" variant="secondary" asChild>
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

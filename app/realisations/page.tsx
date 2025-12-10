import { SiteHeader } from "@/components/site-header"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, ExternalLink } from "lucide-react"
import Link from "next/link"
import { SiteFooter } from "@/components/site-footer"
import { FadeIn } from "@/components/fade-in"

export default function RealisationsPage() {
  const projects = [
    {
      id: 1,
      title: "Plateforme E-commerce BioNature",
      category: "E-commerce",
      image: "/project-ecommerce-bionature.jpg",
      tags: ["Next.js", "Stripe", "Tailwind CSS"],
      problem: "BioNature avait besoin d'une boutique en ligne moderne pour vendre ses produits biologiques.",
      solution:
        "Développement d'une plateforme e-commerce complète avec gestion de stocks, paiements sécurisés et système de livraison.",
      results: ["Augmentation des ventes de 250%", "4000+ commandes traitées", "Temps de chargement < 2s"],
    },
    {
      id: 2,
      title: "Application Mobile FinanceTracker",
      category: "Mobile",
      image: "/project-mobile-finance.jpg",
      tags: ["React Native", "Node.js", "PostgreSQL"],
      problem: "Les utilisateurs avaient besoin d'un moyen simple de suivre leurs dépenses en temps réel.",
      solution:
        "Application mobile iOS et Android avec synchronisation cloud, catégorisation automatique et budgets personnalisés.",
      results: ["10,000+ téléchargements", "Note 4.8/5", "Temps d'utilisation moyen: 15 min/jour"],
    },
    {
      id: 3,
      title: "CRM SaaS CloudManage",
      category: "Web App",
      image: "/project-crm-saas.jpg",
      tags: ["React", "Python", "AWS"],
      problem: "Besoin d'un CRM personnalisé pour gérer les relations clients avec automatisation des workflows.",
      solution:
        "Plateforme SaaS complète avec gestion des contacts, pipeline de ventes, automatisation et analytics avancés.",
      results: ["50+ entreprises clientes", "Productivité +40%", "ROI positif en 6 mois"],
    },
    {
      id: 4,
      title: "Marketplace MultiVendeurs ArtConnect",
      category: "Marketplace",
      image: "/project-marketplace-art.jpg",
      tags: ["Next.js", "Stripe Connect", "MongoDB"],
      problem: "Artistes locaux cherchaient une plateforme pour vendre leurs œuvres en ligne.",
      solution:
        "Marketplace multi-vendeurs avec gestion des commissions, paiements automatiques et système de notation.",
      results: ["200+ artistes inscrits", "€500k de transactions", "Commission de 15%"],
    },
    {
      id: 5,
      title: "Dashboard Analytics DataViz Pro",
      category: "Business Intelligence",
      image: "/project-dashboard-analytics.jpg",
      tags: ["Vue.js", "D3.js", "FastAPI"],
      problem: "Entreprise avait besoin de visualiser ses données business en temps réel.",
      solution: "Tableaux de bord interactifs avec graphiques personnalisables, alertes automatiques et exports PDF.",
      results: ["Décisions 3x plus rapides", "20+ sources de données", "Mise à jour en temps réel"],
    },
    {
      id: 6,
      title: "Chatbot IA CustomerSupport",
      category: "Intelligence Artificielle",
      image: "/project-chatbot-ai.jpg",
      tags: ["Python", "OpenAI", "LangChain"],
      problem: "Service client surchargé avec des questions répétitives 24/7.",
      solution:
        "Chatbot intelligent capable de répondre aux questions courantes et d'escalader vers un humain si nécessaire.",
      results: ["70% de requêtes automatisées", "Satisfaction client: 92%", "Économies: €100k/an"],
    },
    {
      id: 7,
      title: "Site Vitrine TechInnovate",
      category: "Site Vitrine",
      image: "/project-website-tech.jpg",
      tags: ["Next.js", "Framer Motion", "Vercel"],
      problem: "Start-up tech avait besoin d'un site moderne pour attirer investisseurs et clients.",
      solution: "Site vitrine premium avec animations fluides, sections interactives et optimisation SEO poussée.",
      results: ["Trafic +300%", "Score PageSpeed: 98/100", "Taux de conversion: 12%"],
    },
    {
      id: 8,
      title: "Système de Réservation BookEasy",
      category: "Booking",
      image: "/project-booking-system.jpg",
      tags: ["React", "Node.js", "Stripe"],
      problem: "Entreprise de services avait besoin d'automatiser la prise de rendez-vous.",
      solution: "Système de réservation en ligne avec calendrier synchronisé, paiements et rappels automatiques.",
      results: ["500+ réservations/mois", "Taux no-show réduit de 60%", "Gain de temps: 20h/semaine"],
    },
    {
      id: 9,
      title: "Plateforme Formation E-Learning",
      category: "Education",
      image: "/project-elearning-platform.jpg",
      tags: ["Next.js", "Supabase", "Mux"],
      problem: "Organisme de formation cherchait à digitaliser ses cours en présentiel.",
      solution: "Plateforme e-learning complète avec vidéos, quiz, suivi de progression et certifications.",
      results: ["1000+ étudiants actifs", "Taux de complétion: 78%", "Satisfaction: 4.7/5"],
    },
  ]

  const categories = ["Tous", "E-commerce", "Mobile", "Web App", "Marketplace", "IA", "Site Vitrine"]

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />

      {/* Hero */}
      <section className="border-b border-border bg-primary py-16 text-primary-foreground lg:py-24">
        <div className="container mx-auto px-4 lg:px-8">
          <FadeIn>
            <div className="mx-auto max-w-3xl text-center">
              <h1 className="mb-6 text-balance text-4xl font-bold lg:text-5xl">Nos Réalisations</h1>
              <p className="text-pretty text-lg text-primary-foreground/90 lg:text-xl">
                Découvrez comment nous avons aidé nos clients à réussir leur transformation digitale
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Stats */}
      <section className="border-b border-border bg-muted/30 py-12">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            <FadeIn delay={0} direction="up">
              <div className="text-center transition-transform duration-300 hover:scale-110">
                <div className="mb-2 text-3xl font-bold text-primary lg:text-4xl">100+</div>
                <div className="text-sm text-muted-foreground">Projets livrés</div>
              </div>
            </FadeIn>
            <FadeIn delay={100} direction="up">
              <div className="text-center transition-transform duration-300 hover:scale-110">
                <div className="mb-2 text-3xl font-bold text-primary lg:text-4xl">50+</div>
                <div className="text-sm text-muted-foreground">Clients satisfaits</div>
              </div>
            </FadeIn>
            <FadeIn delay={200} direction="up">
              <div className="text-center transition-transform duration-300 hover:scale-110">
                <div className="mb-2 text-3xl font-bold text-primary lg:text-4xl">98%</div>
                <div className="text-sm text-muted-foreground">Taux de satisfaction</div>
              </div>
            </FadeIn>
            <FadeIn delay={300} direction="up">
              <div className="text-center transition-transform duration-300 hover:scale-110">
                <div className="mb-2 text-3xl font-bold text-primary lg:text-4xl">24/7</div>
                <div className="text-sm text-muted-foreground">Support disponible</div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4 lg:px-8">
          {/* Category Filter */}
          <FadeIn>
            <div className="mb-12 flex flex-wrap justify-center gap-2">
              {categories.map((category) => (
                <Button
                  key={category}
                  variant={category === "Tous" ? "default" : "outline"}
                  size="sm"
                  className="transition-all duration-300 hover:scale-105"
                >
                  {category}
                </Button>
              ))}
            </div>
          </FadeIn>

          {/* Projects */}
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project, index) => (
              <FadeIn key={project.id} delay={index * 50} direction="up">
                <Link href={`/realisations/${project.id}`}>
                  <Card className="group h-full overflow-hidden transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-primary/10">
                    <div className="relative overflow-hidden">
                      <img
                        src={project.image || "/placeholder.svg"}
                        alt={project.title}
                        className="aspect-video w-full object-cover transition-transform duration-500 group-hover:scale-110 group-hover:rotate-1"
                      />
                      <div className="absolute right-4 top-4 transition-all duration-300 group-hover:scale-110">
                        <Badge className="bg-primary text-primary-foreground">{project.category}</Badge>
                      </div>
                    </div>
                    <CardContent className="p-6">
                      <h3 className="mb-3 text-xl font-semibold transition-colors duration-300 group-hover:text-primary">
                        {project.title}
                      </h3>
                      <p className="mb-4 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
                        {project.solution}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {project.tags.map((tag) => (
                          <Badge key={tag} variant="secondary" className="text-xs transition-all hover:scale-105">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                      <div className="mt-4 flex items-center text-sm font-medium text-primary transition-all group-hover:translate-x-2">
                        Voir le projet
                        <ExternalLink className="ml-2 h-4 w-4" />
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-border bg-primary py-16 text-primary-foreground lg:py-20">
        <div className="container mx-auto px-4 lg:px-8">
          <FadeIn>
            <div className="mx-auto max-w-3xl text-center">
              <h2 className="mb-6 text-balance text-3xl font-bold lg:text-4xl">Vous voulez un projet similaire ?</h2>
              <p className="mb-8 text-pretty text-lg text-primary-foreground/90">
                Parlons de votre projet et créons ensemble une solution qui dépasse vos attentes
              </p>
              <div className="flex flex-col justify-center gap-4 sm:flex-row">
                <Button
                  size="lg"
                  variant="secondary"
                  asChild
                  className="transition-all duration-300 hover:scale-105 hover:shadow-lg"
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

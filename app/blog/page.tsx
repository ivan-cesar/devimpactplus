import { SiteHeader } from "@/components/site-header"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, Clock } from "lucide-react"
import Link from "next/link"
import { SiteFooter } from "@/components/site-footer"

export default function BlogPage() {
  const categories = [
    "Tous",
    "Transformation digitale",
    "Développement web",
    "Développement mobile",
    "Cybersécurité",
    "IA / Chatbots",
    "E-commerce",
  ]

  const articles = [
    {
      id: 1,
      title: "10 étapes pour réussir votre transformation digitale en 2025",
      excerpt:
        "La transformation digitale n'est plus une option mais une nécessité. Découvrez notre guide complet pour moderniser votre entreprise.",
      category: "Transformation digitale",
      image: "/blog-transformation-digitale.jpg",
      date: "15 janvier 2025",
      readTime: "8 min",
      author: "Sophie Martin",
    },
    {
      id: 2,
      title: "Next.js 15 : Les nouvelles fonctionnalités qui changent tout",
      excerpt:
        "Explorez les dernières innovations de Next.js 15 et comment elles peuvent améliorer les performances de vos applications web.",
      category: "Développement web",
      image: "/blog-nextjs-15.jpg",
      date: "12 janvier 2025",
      readTime: "6 min",
      author: "Marc Dubois",
    },
    {
      id: 3,
      title: "React Native vs Flutter : Quel framework choisir en 2025 ?",
      excerpt: "Comparaison détaillée des deux frameworks leaders pour le développement mobile cross-platform.",
      category: "Développement mobile",
      image: "/blog-mobile-frameworks.jpg",
      date: "10 janvier 2025",
      readTime: "10 min",
      author: "Julie Bernard",
    },
    {
      id: 4,
      title: "Cybersécurité : Les 7 erreurs fatales à éviter",
      excerpt: "Protégez votre entreprise contre les cyberattaques en évitant ces erreurs courantes mais dangereuses.",
      category: "Cybersécurité",
      image: "/blog-cybersecurity-mistakes.jpg",
      date: "8 janvier 2025",
      readTime: "7 min",
      author: "Thomas Leroy",
    },
    {
      id: 5,
      title: "Comment intégrer un chatbot IA dans votre service client",
      excerpt: "Guide pratique pour automatiser votre support client avec un chatbot intelligent basé sur GPT-4.",
      category: "IA / Chatbots",
      image: "/blog-chatbot-integration.jpg",
      date: "5 janvier 2025",
      readTime: "9 min",
      author: "Sophie Martin",
    },
    {
      id: 6,
      title: "E-commerce : 15 stratégies pour augmenter votre taux de conversion",
      excerpt: "Techniques éprouvées pour transformer plus de visiteurs en clients sur votre boutique en ligne.",
      category: "E-commerce",
      image: "/blog-ecommerce-conversion.jpg",
      date: "3 janvier 2025",
      readTime: "12 min",
      author: "Marc Dubois",
    },
    {
      id: 7,
      title: "RGPD et développement web : Ce que vous devez savoir",
      excerpt: "Guide complet pour être en conformité avec le RGPD lors du développement de vos applications web.",
      category: "Cybersécurité",
      image: "/blog-rgpd-compliance.jpg",
      date: "28 décembre 2024",
      readTime: "8 min",
      author: "Thomas Leroy",
    },
    {
      id: 8,
      title: "Progressive Web Apps : L'avenir du web mobile",
      excerpt: "Pourquoi les PWA sont l'alternative idéale aux applications natives pour de nombreux cas d'usage.",
      category: "Développement web",
      image: "/blog-pwa-future.jpg",
      date: "22 décembre 2024",
      readTime: "7 min",
      author: "Julie Bernard",
    },
    {
      id: 9,
      title: "Intelligence Artificielle : 5 cas d'usage pour votre entreprise",
      excerpt: "Découvrez comment l'IA peut transformer vos opérations avec des exemples concrets et réalisables.",
      category: "IA / Chatbots",
      image: "/blog-ai-use-cases.jpg",
      date: "18 décembre 2024",
      readTime: "11 min",
      author: "Sophie Martin",
    },
  ]

  const featuredArticle = articles[0]
  const recentArticles = articles.slice(1)

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />

      {/* Hero */}
      <section className="border-b border-border bg-primary py-16 text-primary-foreground lg:py-24">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="mb-6 text-balance text-4xl font-bold lg:text-5xl">Blog & Ressources</h1>
            <p className="text-pretty text-lg text-primary-foreground/90 lg:text-xl">
              Conseils, tutoriels et actualités sur le développement web, la transformation digitale et l'innovation
            </p>
          </div>
        </div>
      </section>

      {/* Featured Article */}
      <section className="border-b border-border py-12 lg:py-16">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="mb-6">
            <h2 className="text-2xl font-bold">Article à la une</h2>
          </div>
          <Link href={`/blog/${featuredArticle.id}`}>
            <Card className="group overflow-hidden transition-all hover:shadow-xl">
              <div className="grid gap-6 md:grid-cols-2">
                <div className="relative overflow-hidden">
                  <img
                    src={featuredArticle.image || "/placeholder.svg"}
                    alt={featuredArticle.title}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <CardContent className="flex flex-col justify-center p-8">
                  <Badge className="mb-4 w-fit bg-primary text-primary-foreground">{featuredArticle.category}</Badge>
                  <h3 className="mb-4 text-balance text-2xl font-bold group-hover:text-primary lg:text-3xl">
                    {featuredArticle.title}
                  </h3>
                  <p className="mb-6 leading-relaxed text-muted-foreground">{featuredArticle.excerpt}</p>
                  <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4" />
                      {featuredArticle.date}
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4" />
                      {featuredArticle.readTime} de lecture
                    </div>
                    <div>Par {featuredArticle.author}</div>
                  </div>
                </CardContent>
              </div>
            </Card>
          </Link>
        </div>
      </section>

      {/* Category Filter */}
      <section className="border-b border-border bg-muted/30 py-6">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <Button key={category} variant={category === "Tous" ? "default" : "outline"} size="sm">
                {category}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Articles Grid */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {recentArticles.map((article) => (
              <Link key={article.id} href={`/blog/${article.id}`}>
                <Card className="group h-full overflow-hidden transition-all hover:shadow-lg">
                  <div className="relative overflow-hidden">
                    <img
                      src={article.image || "/placeholder.svg"}
                      alt={article.title}
                      className="aspect-video w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <div className="absolute right-4 top-4">
                      <Badge className="bg-primary text-primary-foreground">{article.category}</Badge>
                    </div>
                  </div>
                  <CardContent className="p-6">
                    <h3 className="mb-3 text-balance text-xl font-semibold group-hover:text-primary">
                      {article.title}
                    </h3>
                    <p className="mb-4 line-clamp-3 text-sm leading-relaxed text-muted-foreground">{article.excerpt}</p>
                    <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        {article.date}
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {article.readTime}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>

          {/* Load More */}
          <div className="mt-12 text-center">
            <Button variant="outline" size="lg">
              Charger plus d'articles
            </Button>
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="border-t border-border bg-primary py-16 text-primary-foreground">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="mb-4 text-balance text-3xl font-bold lg:text-4xl">Restez informé</h2>
            <p className="mb-8 text-pretty text-lg text-primary-foreground/90">
              Recevez nos derniers articles et conseils directement dans votre boîte mail
            </p>
            <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
              <input
                type="email"
                placeholder="Votre adresse email"
                className="h-12 flex-1 rounded-md border-2 border-primary-foreground/20 bg-primary-foreground/10 px-4 text-primary-foreground placeholder:text-primary-foreground/60 focus:border-primary-foreground/40 focus:outline-none sm:max-w-md"
              />
              <Button size="lg" variant="secondary">
                S'abonner
              </Button>
            </div>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  )
}

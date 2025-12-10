import { SiteHeader } from "@/components/site-header"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, Calendar, Clock, Share2 } from "lucide-react"
import Link from "next/link"
import { notFound } from "next/navigation"
import { SiteFooter } from "@/components/site-footer"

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
    authorRole: "Consultante Digital",
    content: `
La transformation digitale est devenue un impératif stratégique pour toutes les entreprises, quelle que soit leur taille. Dans cet article, nous allons explorer les 10 étapes essentielles pour réussir cette transformation.

## 1. Établir une vision claire

Avant de commencer, il est crucial de définir où vous voulez aller. Quelle est votre vision de l'entreprise digitalisée ? Quels sont vos objectifs à court et long terme ?

## 2. Obtenir le soutien de la direction

La transformation digitale doit venir du sommet. Sans le soutien actif de la direction, les initiatives risquent de stagner.

## 3. Auditer votre situation actuelle

Faites un état des lieux complet de vos processus, technologies et compétences actuelles. Identifiez les forces et les faiblesses.

## 4. Définir une feuille de route

Créez un plan d'action détaillé avec des priorités claires, des jalons mesurables et un calendrier réaliste.

## 5. Former vos équipes

La transformation digitale est avant tout une transformation humaine. Investissez dans la formation de vos collaborateurs.

## 6. Choisir les bonnes technologies

Ne vous laissez pas séduire par les effets de mode. Sélectionnez les outils qui répondent vraiment à vos besoins.

## 7. Digitaliser progressivement

Commencez par des quick wins pour créer de la dynamique, puis attaquez les transformations plus profondes.

## 8. Mesurer et ajuster

Définissez des KPIs clairs et suivez-les régulièrement. Soyez prêt à ajuster votre stratégie.

## 9. Favoriser l'agilité

La transformation digitale n'est jamais terminée. Cultivez une culture d'amélioration continue.

## 10. Communiquer constamment

Partagez les succès, apprenez des échecs et maintenez l'engagement de tous les acteurs.

## Conclusion

La transformation digitale est un marathon, pas un sprint. Avec une approche structurée et l'accompagnement approprié, votre entreprise peut non seulement s'adapter au monde digital, mais y prospérer.

Besoin d'aide pour votre transformation digitale ? Contactez nos experts pour un audit gratuit.
    `,
    relatedArticles: [2, 5, 9],
  },
  // Add more articles...
]

export default function BlogArticlePage({ params }: { params: { id: string } }) {
  const article = articles.find((a) => a.id === Number.parseInt(params.id))

  if (!article) {
    notFound()
  }

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />

      {/* Back Button */}
      <div className="border-b border-border bg-muted/30 py-4">
        <div className="container mx-auto px-4 lg:px-8">
          <Button variant="ghost" asChild>
            <Link href="/blog">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Retour au blog
            </Link>
          </Button>
        </div>
      </div>

      {/* Article Header */}
      <article className="py-12 lg:py-16">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="mx-auto max-w-4xl">
            <Badge className="mb-4 bg-primary text-primary-foreground">{article.category}</Badge>
            <h1 className="mb-6 text-balance text-4xl font-bold lg:text-5xl">{article.title}</h1>

            {/* Meta Info */}
            <div className="mb-8 flex flex-wrap items-center gap-4 text-muted-foreground">
              <div className="flex items-center gap-2">
                <div className="h-10 w-10 rounded-full bg-primary/10" />
                <div>
                  <div className="font-medium text-foreground">{article.author}</div>
                  <div className="text-sm">{article.authorRole}</div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                {article.date}
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4" />
                {article.readTime} de lecture
              </div>
              <Button variant="ghost" size="sm" className="ml-auto">
                <Share2 className="mr-2 h-4 w-4" />
                Partager
              </Button>
            </div>

            {/* Featured Image */}
            <div className="mb-12 overflow-hidden rounded-lg">
              <img src={article.image || "/placeholder.svg"} alt={article.title} className="w-full object-cover" />
            </div>

            {/* Article Content */}
            <div className="prose prose-lg max-w-none">
              <div className="whitespace-pre-line leading-relaxed">{article.content}</div>
            </div>

            {/* Author Bio */}
            <div className="mt-12 border-t border-border pt-8">
              <Card>
                <CardContent className="flex gap-6 p-6">
                  <div className="h-16 w-16 flex-shrink-0 rounded-full bg-primary/10" />
                  <div>
                    <h3 className="mb-2 text-lg font-semibold">{article.author}</h3>
                    <p className="mb-2 text-sm text-muted-foreground">{article.authorRole}</p>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      Expert en transformation digitale avec plus de 10 ans d'expérience dans l'accompagnement
                      d'entreprises de toutes tailles.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Related Articles */}
            {article.relatedArticles && article.relatedArticles.length > 0 && (
              <div className="mt-16">
                <h2 className="mb-8 text-3xl font-bold">Articles similaires</h2>
                <div className="grid gap-6 md:grid-cols-3">
                  {article.relatedArticles.map((relatedId) => {
                    const related = articles.find((a) => a.id === relatedId)
                    if (!related) return null
                    return (
                      <Link key={related.id} href={`/blog/${related.id}`}>
                        <Card className="group h-full overflow-hidden transition-all hover:shadow-lg">
                          <div className="relative overflow-hidden">
                            <img
                              src={related.image || "/placeholder.svg"}
                              alt={related.title}
                              className="aspect-video w-full object-cover transition-transform duration-300 group-hover:scale-105"
                            />
                          </div>
                          <CardContent className="p-4">
                            <Badge className="mb-2 bg-primary text-primary-foreground">{related.category}</Badge>
                            <h3 className="line-clamp-2 text-balance font-semibold group-hover:text-primary">
                              {related.title}
                            </h3>
                          </CardContent>
                        </Card>
                      </Link>
                    )
                  })}
                </div>
              </div>
            )}
          </div>
        </div>
      </article>

      {/* CTA */}
      <section className="border-t border-border bg-primary py-16 text-primary-foreground">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="mb-6 text-balance text-3xl font-bold lg:text-4xl">Prêt à passer à l'action ?</h2>
            <p className="mb-8 text-pretty text-lg text-primary-foreground/90">
              Discutons de votre projet et découvrez comment nous pouvons vous aider
            </p>
            <div className="flex flex-col justify-center gap-4 sm:flex-row">
              <Button size="lg" variant="secondary" asChild>
                <Link href="/contact?action=devis">Demander un devis</Link>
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

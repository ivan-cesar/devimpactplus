import { SiteHeader } from "@/components/site-header"
import { Card, CardContent } from "@/components/ui/card"
import { Award, Eye, Heart, Target } from "lucide-react"
import { SiteFooter } from "@/components/site-footer"

export default function AboutPage() {
  const values = [
    {
      icon: Target,
      title: "Excellence",
      description: "Nous visons l'excellence dans chaque projet en appliquant les meilleures pratiques du secteur.",
    },
    {
      icon: Heart,
      title: "Engagement",
      description: "Nous nous engageons pleinement dans la réussite de vos projets avec passion et dévouement.",
    },
    {
      icon: Eye,
      title: "Transparence",
      description: "Communication claire et honnête à chaque étape de notre collaboration.",
    },
    {
      icon: Award,
      title: "Innovation",
      description: "Nous restons à la pointe des technologies pour vous offrir les solutions les plus modernes.",
    },
  ]

  const methodology = [
    {
      phase: "Audit",
      description: "Analyse approfondie de vos besoins et de votre situation actuelle",
    },
    {
      phase: "Conception",
      description: "Design de la solution optimale avec prototypes et validation",
    },
    {
      phase: "Développement",
      description: "Implémentation avec méthodologie agile et tests continus",
    },
    {
      phase: "Déploiement",
      description: "Mise en production sécurisée et formation des utilisateurs",
    },
    {
      phase: "Maintenance",
      description: "Support continu et évolution de la solution selon vos besoins",
    },
  ]

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />

      {/* Hero */}
      <section className="border-b border-border bg-primary py-16 text-primary-foreground lg:py-24">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="mb-6 text-balance text-4xl font-bold lg:text-5xl">À propos de DEVIMPACTPLUS</h1>
            <p className="text-pretty text-lg text-primary-foreground/90 lg:text-xl">
              Votre partenaire de confiance pour la transformation digitale et l'innovation technologique
            </p>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="mx-auto max-w-4xl">
            <h2 className="mb-12 text-center text-3xl font-bold lg:text-4xl">Notre Mission</h2>
            <p className="mb-6 text-center text-lg leading-relaxed text-muted-foreground">
              Chez DEVIMPACTPLUS, notre mission est d'accompagner les entreprises dans leur transformation digitale en
              créant des solutions technologiques innovantes, performantes et adaptées à leurs besoins spécifiques.
            </p>
            <p className="text-center text-lg leading-relaxed text-muted-foreground">
              Nous croyons que la technologie doit être un levier de croissance accessible à toutes les entreprises,
              quelle que soit leur taille.
            </p>
          </div>
        </div>
      </section>

      {/* Vision */}
      <section className="border-y border-border bg-muted/30 py-16 lg:py-24">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="mx-auto max-w-4xl">
            <h2 className="mb-12 text-center text-3xl font-bold lg:text-4xl">Notre Vision</h2>
            <p className="text-center text-lg leading-relaxed text-muted-foreground">
              Devenir le partenaire de référence pour les entreprises qui souhaitent exploiter le plein potentiel du
              numérique. Nous aspirons à créer un écosystème où innovation, performance et simplicité se rencontrent
              pour générer un impact positif durable.
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4 lg:px-8">
          <h2 className="mb-12 text-center text-3xl font-bold lg:text-4xl">Nos Valeurs</h2>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {values.map((value, index) => (
              <Card key={index} className="border-2">
                <CardContent className="p-6 text-center">
                  <value.icon className="mx-auto mb-4 h-12 w-12 text-primary" />
                  <h3 className="mb-3 text-xl font-semibold">{value.title}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Us */}
      <section className="border-y border-border bg-muted/30 py-16 lg:py-24">
        <div className="container mx-auto px-4 lg:px-8">
          <h2 className="mb-12 text-center text-3xl font-bold lg:text-4xl">Pourquoi DEVIMPACTPLUS ?</h2>
          <div className="mx-auto grid max-w-5xl gap-8 md:grid-cols-2">
            <Card>
              <CardContent className="p-8">
                <h3 className="mb-4 text-xl font-semibold">Expertise Technique</h3>
                <p className="leading-relaxed text-muted-foreground">
                  Notre équipe maîtrise les technologies les plus récentes et les meilleures pratiques du développement
                  web et mobile.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-8">
                <h3 className="mb-4 text-xl font-semibold">Approche Personnalisée</h3>
                <p className="leading-relaxed text-muted-foreground">
                  Chaque projet est unique. Nous prenons le temps de comprendre vos besoins pour créer des solutions sur
                  mesure.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-8">
                <h3 className="mb-4 text-xl font-semibold">Support Continu</h3>
                <p className="leading-relaxed text-muted-foreground">
                  Nous ne vous laissons pas seul après le lancement. Notre support technique est là pour vous
                  accompagner.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-8">
                <h3 className="mb-4 text-xl font-semibold">Résultats Mesurables</h3>
                <p className="leading-relaxed text-muted-foreground">
                  Nous nous concentrons sur l'impact réel de nos solutions avec des KPIs clairs et un suivi régulier.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Methodology */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4 lg:px-8">
          <h2 className="mb-12 text-center text-3xl font-bold lg:text-4xl">Notre Méthodologie</h2>
          <div className="mx-auto max-w-3xl">
            <div className="space-y-6">
              {methodology.map((item, index) => (
                <Card key={index} className="border-l-4 border-l-primary">
                  <CardContent className="flex items-start gap-6 p-6">
                    <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-primary text-lg font-bold text-primary-foreground">
                      {index + 1}
                    </div>
                    <div className="flex-1 pt-1">
                      <h3 className="mb-2 text-xl font-semibold">{item.phase}</h3>
                      <p className="leading-relaxed text-muted-foreground">{item.description}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  )
}

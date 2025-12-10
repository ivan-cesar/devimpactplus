import { ServiceLayout } from "@/components/service-layout"

export default function DeveloppementPage() {
  return (
    <ServiceLayout
      title="Développement Web & Mobile"
      description="Création d'applications web et mobile sur mesure avec les technologies les plus récentes"
      features={[
        "Sites vitrines professionnels et modernes",
        "Applications web complexes (CRM, ERP, plateformes)",
        "Applications mobiles natives iOS et Android",
        "Applications web progressives (PWA)",
        "Intégration d'API tierces et développement d'API",
        "Architecture scalable et performante",
      ]}
      useCases={[
        {
          title: "Site vitrine professionnel",
          description: "Créez une présence en ligne impactante avec un site moderne qui reflète votre image de marque.",
        },
        {
          title: "Application métier sur mesure",
          description:
            "Développement de solutions personnalisées (CRM, ERP, gestion interne) adaptées à vos processus.",
        },
        {
          title: "Application mobile",
          description:
            "Touchez vos clients où qu'ils soient avec une application mobile native ou cross-platform performante.",
        },
        {
          title: "Plateforme web complexe",
          description:
            "Création de plateformes web sophistiquées avec gestion utilisateurs, paiements et fonctionnalités avancées.",
        },
      ]}
      process={[
        {
          step: "Analyse des besoins",
          description: "Compréhension approfondie de vos objectifs, utilisateurs cibles et contraintes techniques.",
        },
        {
          step: "Conception & Maquettes",
          description: "Création de wireframes et prototypes interactifs pour valider l'expérience utilisateur.",
        },
        {
          step: "Développement",
          description: "Implémentation avec les meilleures pratiques, tests continus et revues de code régulières.",
        },
        {
          step: "Déploiement & Formation",
          description: "Mise en production sécurisée et formation de vos équipes à l'utilisation de la solution.",
        },
      ]}
      technologies={[
        "React",
        "Next.js",
        "Vue.js",
        "Node.js",
        "TypeScript",
        "React Native",
        "Flutter",
        "Python",
        "Django",
        "PostgreSQL",
        "MongoDB",
        "AWS",
        "Vercel",
        "Docker",
      ]}
    />
  )
}

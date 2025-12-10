import { ServiceLayout } from "@/components/service-layout"

export default function DigitalisationPage() {
  return (
    <ServiceLayout
      title="Digitalisation & Automatisation"
      description="Optimisez vos processus métiers avec des solutions d'automatisation intelligentes"
      features={[
        "Automatisation des processus répétitifs",
        "Digitalisation de documents et workflows",
        "Solutions métier complètes et personnalisées",
        "Tableaux de bord et Business Intelligence",
        "Intégration de systèmes existants",
        "Formation des équipes aux nouveaux outils",
      ]}
      useCases={[
        {
          title: "Automatisation simple",
          description: "Éliminez les tâches répétitives en automatisant vos processus administratifs et opérationnels.",
        },
        {
          title: "Solution métier complète",
          description:
            "Développement d'outils sur mesure pour gérer l'ensemble de vos activités et processus internes.",
        },
        {
          title: "Business Intelligence",
          description:
            "Créez des tableaux de bord interactifs pour visualiser vos données et prendre de meilleures décisions.",
        },
        {
          title: "Intégration de systèmes",
          description: "Connectez vos différents outils (CRM, comptabilité, stocks) pour un flux de données fluide.",
        },
      ]}
      process={[
        {
          step: "Cartographie des processus",
          description: "Analyse détaillée de vos workflows actuels et identification des points d'amélioration.",
        },
        {
          step: "Conception de la solution",
          description: "Design d'une solution adaptée avec choix des technologies et architecture optimale.",
        },
        {
          step: "Développement & Tests",
          description: "Implémentation itérative avec validation régulière et tests utilisateurs.",
        },
        {
          step: "Déploiement & Support",
          description: "Mise en production progressive avec formation des équipes et support continu.",
        },
      ]}
      technologies={[
        "Zapier",
        "Make (Integromat)",
        "Power Automate",
        "n8n",
        "Airtable",
        "Notion",
        "Google Workspace",
        "Microsoft 365",
        "Tableau",
        "Power BI",
        "Retool",
      ]}
    />
  )
}

import { ServiceLayout } from "@/components/service-layout"

export default function StrategiePage() {
  return (
    <ServiceLayout
      title="Stratégie & Conseil Digital"
      description="Accompagnement stratégique pour votre transformation digitale avec audit complet et feuille de route personnalisée"
      features={[
        "Audit digital complet de votre présence en ligne",
        "Analyse concurrentielle approfondie",
        "Feuille de route stratégique personnalisée",
        "Recommandations technologiques adaptées",
        "Formation et accompagnement de vos équipes",
        "Pack Premium Transformation Digitale",
      ]}
      useCases={[
        {
          title: "Entreprise en phase de digitalisation",
          description:
            "Vous souhaitez moderniser vos processus et améliorer votre présence digitale mais ne savez pas par où commencer.",
        },
        {
          title: "Refonte stratégique",
          description:
            "Votre infrastructure digitale est obsolète et vous avez besoin d'une vision claire pour la transformer.",
        },
        {
          title: "Optimisation de l'existant",
          description:
            "Vous avez déjà une présence digitale mais souhaitez identifier les axes d'amélioration prioritaires.",
        },
        {
          title: "Lancement de nouveau projet",
          description:
            "Vous préparez le lancement d'un nouveau produit ou service et avez besoin d'une stratégie digitale solide.",
        },
      ]}
      process={[
        {
          step: "Audit & Diagnostic",
          description:
            "Analyse complète de votre situation actuelle, identification des forces et faiblesses, étude de la concurrence.",
        },
        {
          step: "Définition des objectifs",
          description: "Établissement de vos objectifs business et digitaux avec des KPIs mesurables et réalistes.",
        },
        {
          step: "Élaboration de la stratégie",
          description:
            "Création d'une feuille de route détaillée avec priorisation des actions et recommandations technologiques.",
        },
        {
          step: "Accompagnement",
          description:
            "Formation de vos équipes et suivi de la mise en œuvre des recommandations pour garantir le succès.",
        },
      ]}
      technologies={[
        "Google Analytics",
        "SEMrush",
        "Hotjar",
        "Tableau",
        "Microsoft Power BI",
        "Jira",
        "Notion",
        "Miro",
      ]}
    />
  )
}

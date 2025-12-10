import { ServiceLayout } from "@/components/service-layout"

export default function IAPage() {
  return (
    <ServiceLayout
      title="Intelligence Artificielle & Innovation"
      description="Solutions IA sur mesure : chatbots intelligents, automatisation et projets d'innovation"
      features={[
        "Chatbots intelligents et assistants virtuels",
        "Automatisation intelligente des processus",
        "Analyse de données et machine learning",
        "Intégration d'IA dans vos applications",
        "Projets d'innovation sur mesure",
        "Conseil en stratégie IA",
      ]}
      useCases={[
        {
          title: "Chatbot intelligent",
          description: "Créez un assistant virtuel qui comprend et répond aux questions de vos clients 24/7.",
        },
        {
          title: "Automatisation intelligente",
          description: "Utilisez l'IA pour automatiser des tâches complexes nécessitant prise de décision et analyse.",
        },
        {
          title: "Analyse de données",
          description: "Exploitez vos données avec des modèles de machine learning pour des insights actionnables.",
        },
        {
          title: "Innovation sur mesure",
          description: "Développez des solutions innovantes utilisant l'IA adaptées à vos défis spécifiques.",
        },
      ]}
      process={[
        {
          step: "Identification du cas d'usage",
          description: "Définition précise de l'objectif et évaluation de la pertinence de l'IA pour votre besoin.",
        },
        {
          step: "Conception de la solution",
          description: "Choix des modèles et technologies IA adaptés avec prototypage rapide.",
        },
        {
          step: "Développement & Entraînement",
          description: "Implémentation de la solution IA, entraînement des modèles et tests de performance.",
        },
        {
          step: "Déploiement & Amélioration",
          description: "Mise en production avec monitoring des performances et amélioration continue du modèle.",
        },
      ]}
      technologies={[
        "OpenAI GPT",
        "Anthropic Claude",
        "Google Gemini",
        "LangChain",
        "TensorFlow",
        "PyTorch",
        "Hugging Face",
        "Pinecone",
        "Weaviate",
        "Python",
        "FastAPI",
        "Dialogflow",
      ]}
    />
  )
}

import { ServiceLayout } from "@/components/service-layout"

export default function EcommercePage() {
  return (
    <ServiceLayout
      title="Solutions E-commerce & Paiements"
      description="Boutiques en ligne complètes avec gestion des paiements, stocks et livraisons"
      features={[
        "Boutique en ligne clé en main",
        "Intégration de passerelles de paiement sécurisées",
        "Gestion complète des stocks et produits",
        "Système de commande et suivi de livraison",
        "E-commerce avancé avec logistique intégrée",
        "Marketplace multi-vendeurs",
      ]}
      useCases={[
        {
          title: "Boutique en ligne simple",
          description:
            "Lancez votre commerce en ligne rapidement avec une boutique complète et des paiements sécurisés.",
        },
        {
          title: "E-commerce avec logistique",
          description:
            "Solution complète incluant la gestion des stocks, expéditions et intégrations avec transporteurs.",
        },
        {
          title: "Marketplace multi-vendeurs",
          description:
            "Créez une plateforme où plusieurs vendeurs peuvent proposer leurs produits avec gestion des commissions.",
        },
        {
          title: "Abonnements et récurrence",
          description:
            "Mettez en place un système d'abonnements avec paiements récurrents et gestion des souscriptions.",
        },
      ]}
      process={[
        {
          step: "Définition du catalogue",
          description: "Structuration de votre offre produits, catégories, variantes et stratégie de pricing.",
        },
        {
          step: "Configuration de la boutique",
          description:
            "Mise en place de la plateforme e-commerce avec design personnalisé et parcours d'achat optimisé.",
        },
        {
          step: "Intégrations",
          description: "Connexion des paiements, livraisons, comptabilité et autres outils nécessaires.",
        },
        {
          step: "Lancement & Optimisation",
          description: "Mise en ligne, tests de charge et optimisation continue basée sur les analytics.",
        },
      ]}
      technologies={[
        "Shopify",
        "WooCommerce",
        "Stripe",
        "PayPal",
        "Square",
        "Shippo",
        "SendGrid",
        "Google Analytics",
        "Facebook Pixel",
        "Klaviyo",
      ]}
    />
  )
}

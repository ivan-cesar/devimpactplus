import { ServiceLayout } from "@/components/service-layout"

export default function HebergementPage() {
  return (
    <ServiceLayout
      title="Hébergement & Maintenance"
      description="Solutions d'hébergement professionnel avec maintenance, monitoring et support technique"
      features={[
        "Hébergement haute performance et sécurisé",
        "Maintenance préventive et corrective",
        "Monitoring et alertes 24/7",
        "Sauvegardes automatiques quotidiennes",
        "Support technique réactif",
        "Optimisation des performances",
      ]}
      useCases={[
        {
          title: "Hébergement professionnel",
          description: "Hébergez votre site ou application sur une infrastructure performante, sécurisée et évolutive.",
        },
        {
          title: "Maintenance & Support",
          description:
            "Bénéficiez d'un support technique réactif et d'une maintenance régulière pour garantir la disponibilité.",
        },
        {
          title: "Monitoring & Supervision",
          description: "Surveillez vos applications en temps réel avec alertes automatiques en cas de problème.",
        },
        {
          title: "Migration d'infrastructure",
          description: "Migrez vos systèmes existants vers une infrastructure moderne sans interruption de service.",
        },
      ]}
      process={[
        {
          step: "Analyse des besoins",
          description: "Évaluation de vos besoins en termes de performance, stockage, trafic et disponibilité.",
        },
        {
          step: "Configuration",
          description: "Mise en place de l'infrastructure optimale avec sécurité, sauvegardes et monitoring.",
        },
        {
          step: "Migration",
          description: "Transfert de vos données et applications avec tests complets et validation.",
        },
        {
          step: "Maintenance continue",
          description: "Surveillance 24/7, mises à jour régulières et support technique permanent.",
        },
      ]}
      technologies={[
        "AWS",
        "Google Cloud",
        "Azure",
        "Vercel",
        "Netlify",
        "DigitalOcean",
        "Cloudflare",
        "Kubernetes",
        "Docker",
        "Nginx",
        "Apache",
        "Datadog",
        "New Relic",
        "Sentry",
      ]}
    />
  )
}

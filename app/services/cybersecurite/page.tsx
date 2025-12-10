import { ServiceLayout } from "@/components/service-layout"

export default function CybersecuritePage() {
  return (
    <ServiceLayout
      title="Cybersécurité"
      description="Protection complète de vos systèmes et données avec audit, mise en conformité et formation"
      features={[
        "Audit de sécurité complet",
        "Tests d'intrusion et analyse de vulnérabilités",
        "Mise en conformité RGPD",
        "Sécurisation des infrastructures",
        "Plan de reprise d'activité (PRA)",
        "Formation et sensibilisation des équipes",
      ]}
      useCases={[
        {
          title: "Audit de sécurité",
          description:
            "Identifiez les failles de sécurité de vos systèmes et recevez un plan d'action détaillé pour les corriger.",
        },
        {
          title: "Mise en conformité RGPD",
          description:
            "Assurez-vous d'être en conformité avec les réglementations sur la protection des données personnelles.",
        },
        {
          title: "Sécurisation d'infrastructure",
          description: "Renforcez la sécurité de vos serveurs, applications et réseaux contre les cyberattaques.",
        },
        {
          title: "Formation sécurité",
          description:
            "Sensibilisez vos équipes aux bonnes pratiques de cybersécurité pour réduire les risques humains.",
        },
      ]}
      process={[
        {
          step: "Audit initial",
          description:
            "Évaluation complète de votre posture de sécurité actuelle avec tests et analyse de vulnérabilités.",
        },
        {
          step: "Rapport & Recommandations",
          description:
            "Document détaillé des failles identifiées avec plan d'action priorisé et estimation des risques.",
        },
        {
          step: "Mise en œuvre",
          description: "Implémentation des correctifs et mesures de sécurité selon les priorités établies.",
        },
        {
          step: "Monitoring & Formation",
          description: "Mise en place de surveillance continue et formation des équipes aux bonnes pratiques.",
        },
      ]}
      technologies={[
        "OWASP",
        "Nmap",
        "Metasploit",
        "Burp Suite",
        "Cloudflare",
        "Let's Encrypt",
        "Fail2ban",
        "AWS Security",
        "Azure Security",
        "Snyk",
        "SonarQube",
      ]}
    />
  )
}

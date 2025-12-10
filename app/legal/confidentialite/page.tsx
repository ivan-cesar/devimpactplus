import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { Card, CardContent } from "@/components/ui/card"

export default function ConfidentialitePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />

      <section className="border-b border-border bg-primary py-16 text-primary-foreground">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="text-balance text-4xl font-bold">Politique de Confidentialité</h1>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="mx-auto max-w-4xl">
            <Card>
              <CardContent className="prose prose-sm max-w-none p-8 lg:p-12">
                <h2>Introduction</h2>
                <p>
                  DEVIMPACTPLUS s'engage à protéger la confidentialité de vos données personnelles. Cette politique
                  explique comment nous collectons, utilisons et protégeons vos informations.
                </p>

                <h2>Données collectées</h2>
                <p>Nous collectons les données suivantes:</p>
                <ul>
                  <li>Nom, prénom, email, téléphone lors de vos demandes de contact ou devis</li>
                  <li>Données de navigation (pages visitées, durée, appareil utilisé) via Google Analytics</li>
                  <li>Cookies pour améliorer l'expérience utilisateur</li>
                </ul>

                <h2>Utilisation des données</h2>
                <p>Vos données sont utilisées pour:</p>
                <ul>
                  <li>Répondre à vos demandes de contact et devis</li>
                  <li>Améliorer nos services et l'expérience utilisateur</li>
                  <li>Vous envoyer notre newsletter (avec votre consentement)</li>
                  <li>Analyser le trafic du site web</li>
                </ul>

                <h2>Partage des données</h2>
                <p>
                  Nous ne vendons ni ne louons vos données personnelles à des tiers. Vos données peuvent être partagées
                  uniquement avec:
                </p>
                <ul>
                  <li>Nos prestataires techniques (hébergement, emailing) sous engagement de confidentialité</li>
                  <li>Les autorités légales si la loi l'exige</li>
                </ul>

                <h2>Conservation des données</h2>
                <p>
                  Vos données sont conservées pendant 3 ans à compter de notre dernier contact, sauf obligation légale
                  de conservation plus longue.
                </p>

                <h2>Vos droits</h2>
                <p>Conformément au RGPD, vous disposez des droits suivants:</p>
                <ul>
                  <li>Droit d'accès à vos données</li>
                  <li>Droit de rectification</li>
                  <li>Droit de suppression</li>
                  <li>Droit d'opposition au traitement</li>
                  <li>Droit à la portabilité</li>
                </ul>
                <p>Pour exercer ces droits, contactez-nous à: contact@devimpactplus.com</p>

                <h2>Sécurité</h2>
                <p>
                  Nous mettons en œuvre des mesures de sécurité techniques et organisationnelles appropriées pour
                  protéger vos données contre tout accès non autorisé, perte ou altération.
                </p>

                <h2>Cookies</h2>
                <p>
                  Notre site utilise des cookies pour améliorer votre expérience. Vous pouvez les désactiver dans les
                  paramètres de votre navigateur, mais cela peut affecter certaines fonctionnalités du site.
                </p>

                <h2>Contact</h2>
                <p>
                  Pour toute question concernant cette politique de confidentialité, contactez-nous:
                  <br />
                  Email: contact@devimpactplus.com
                  <br />
                  Téléphone: +33 1 23 45 67 89
                </p>

                <p>
                  <em>Dernière mise à jour: 15 janvier 2025</em>
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  )
}

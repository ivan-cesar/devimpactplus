import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { Card, CardContent } from "@/components/ui/card"

export default function MentionsLegalesPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />

      <section className="border-b border-border bg-primary py-16 text-primary-foreground">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="text-balance text-4xl font-bold">Mentions Légales</h1>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="mx-auto max-w-4xl">
            <Card>
              <CardContent className="prose prose-sm max-w-none p-8 lg:p-12">
                <h2>Éditeur du site</h2>
                <p>
                  <strong>DEVIMPACTPLUS</strong>
                  <br />
                  SARL au capital de 10 000€
                  <br />
                  RCS Paris 123 456 789
                  <br />
                  Siège social: 123 Avenue Innovation, 75001 Paris, France
                  <br />
                  Téléphone: +33 1 23 45 67 89
                  <br />
                  Email: contact@devimpactplus.com
                </p>

                <h2>Directeur de la publication</h2>
                <p>M. Jean Dupont, Président</p>

                <h2>Hébergement</h2>
                <p>
                  Ce site est hébergé par:
                  <br />
                  Vercel Inc.
                  <br />
                  340 S Lemon Ave #4133
                  <br />
                  Walnut, CA 91789, USA
                </p>

                <h2>Propriété intellectuelle</h2>
                <p>
                  L'ensemble du contenu de ce site (textes, images, vidéos, logos, etc.) est la propriété exclusive de
                  DEVIMPACTPLUS ou de ses partenaires. Toute reproduction, représentation, modification, publication,
                  adaptation de tout ou partie des éléments du site, quel que soit le moyen ou le procédé utilisé, est
                  interdite, sauf autorisation écrite préalable.
                </p>

                <h2>Données personnelles</h2>
                <p>
                  Conformément au RGPD et à la loi Informatique et Libertés, vous disposez d'un droit d'accès, de
                  rectification, de suppression et d'opposition aux données personnelles vous concernant. Pour exercer
                  ces droits, contactez-nous à: contact@devimpactplus.com
                </p>

                <h2>Cookies</h2>
                <p>
                  Ce site utilise des cookies pour améliorer l'expérience utilisateur et réaliser des statistiques de
                  visite. Vous pouvez désactiver les cookies dans les paramètres de votre navigateur.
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

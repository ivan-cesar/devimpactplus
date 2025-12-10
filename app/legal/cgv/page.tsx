import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { Card, CardContent } from "@/components/ui/card"

export default function CGVPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />

      <section className="border-b border-border bg-primary py-16 text-primary-foreground">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="text-balance text-4xl font-bold">Conditions Générales de Vente</h1>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="mx-auto max-w-4xl">
            <Card>
              <CardContent className="prose prose-sm max-w-none p-8 lg:p-12">
                <h2>Article 1 - Objet</h2>
                <p>
                  Les présentes conditions générales de vente (CGV) régissent les relations contractuelles entre
                  DEVIMPACTPLUS et ses clients dans le cadre de la fourniture de services de développement web, mobile
                  et conseil digital.
                </p>

                <h2>Article 2 - Devis et commande</h2>
                <p>
                  Tout projet débute par l'établissement d'un devis détaillé. Le devis est valable 30 jours à compter de
                  sa date d'émission. La commande est considérée comme ferme et définitive après signature du devis et
                  versement de l'acompte.
                </p>

                <h2>Article 3 - Prix et paiement</h2>
                <p>
                  Les prix sont indiqués en euros HT. Un acompte de 30% est requis à la commande. Le solde est payable
                  selon l'échéancier défini dans le devis. Les paiements s'effectuent par virement bancaire ou carte
                  bancaire.
                </p>

                <h2>Article 4 - Délais de réalisation</h2>
                <p>
                  Les délais indiqués dans le devis sont donnés à titre indicatif. Tout retard de livraison imputable à
                  DEVIMPACTPLUS donnera lieu à une pénalité de 1% du montant total par semaine de retard, dans la limite
                  de 10% du montant total.
                </p>

                <h2>Article 5 - Obligations du client</h2>
                <p>Le client s'engage à:</p>
                <ul>
                  <li>Fournir toutes les informations et contenus nécessaires dans les délais convenus</li>
                  <li>Désigner un interlocuteur unique pour le suivi du projet</li>
                  <li>Valider les livrables dans un délai de 7 jours ouvrés</li>
                  <li>Respecter les échéances de paiement</li>
                </ul>

                <h2>Article 6 - Propriété intellectuelle</h2>
                <p>
                  La propriété intellectuelle des développements réalisés est transférée au client après paiement
                  intégral du projet. DEVIMPACTPLUS conserve le droit d'utiliser le projet comme référence dans son
                  portfolio, sauf accord contraire.
                </p>

                <h2>Article 7 - Garanties</h2>
                <p>
                  DEVIMPACTPLUS garantit le bon fonctionnement des développements livrés pendant une période de 3 mois à
                  compter de la livraison. Cette garantie couvre uniquement les bugs et dysfonctionnements, pas les
                  évolutions ou modifications.
                </p>

                <h2>Article 8 - Résiliation</h2>
                <p>
                  En cas de manquement grave de l'une des parties à ses obligations, le contrat pourra être résilié de
                  plein droit après mise en demeure restée infructueuse pendant 15 jours. Les sommes déjà versées
                  resteront acquises à DEVIMPACTPLUS au titre des prestations déjà réalisées.
                </p>

                <h2>Article 9 - Responsabilité</h2>
                <p>
                  DEVIMPACTPLUS ne pourra être tenue responsable des dommages indirects (perte de chiffre d'affaires,
                  perte de données, etc.). Sa responsabilité est limitée au montant du contrat.
                </p>

                <h2>Article 10 - Litiges</h2>
                <p>
                  Tout litige relatif à l'interprétation ou l'exécution des présentes CGV sera soumis aux tribunaux
                  compétents de Paris, après tentative de règlement amiable.
                </p>

                <h2>Article 11 - Modification des CGV</h2>
                <p>
                  DEVIMPACTPLUS se réserve le droit de modifier les présentes CGV à tout moment. Les nouvelles
                  conditions seront applicables aux contrats conclus après leur mise en ligne.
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

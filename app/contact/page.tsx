"use client"

import type React from "react"
import { SiteFooter } from "@/components/site-footer"

import { SiteHeader } from "@/components/site-header"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Mail, MapPin, MessageSquare, Phone } from "lucide-react"
import { useSearchParams } from "next/navigation"
import { useState } from "react"

export default function ContactPage() {
  const searchParams = useSearchParams()
  const isDevisMode = searchParams.get("action") === "devis"
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    projectType: "",
    budget: "",
    deadline: "",
    message: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    console.log("Form submitted:", formData)
    alert("Merci pour votre message ! Nous vous répondrons dans les plus brefs délais.")
  }

  const contactMethods = [
    {
      icon: Phone,
      title: "Téléphone",
      value: "+225 07 01 98 78 21",
      description: "Lun-Ven, 9h-18h",
    },
    {
      icon: Mail,
      title: "Email",
      value: "contact@devimpactplus.com",
      description: "Réponse sous 24h",
    },
    {
      icon: MessageSquare,
      title: "WhatsApp",
      value: "+225 07 01 98 78 21",
      description: "Support instantané",
    },
    {
      icon: MapPin,
      title: "Adresse",
      value: "Angré Pétro Ivoire",
      description: "Cocody, Abidjan, Côte d'Ivoire",
    },
  ]

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />

      {/* Hero */}
      <section className="border-b border-border bg-primary py-16 text-primary-foreground lg:py-24">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="mb-6 text-balance text-4xl font-bold lg:text-5xl">
              {isDevisMode ? "Demander un devis" : "Contactez-nous"}
            </h1>
            <p className="text-pretty text-lg text-primary-foreground/90 lg:text-xl">
              {isDevisMode
                ? "Remplissez ce formulaire et recevez un devis personnalisé sous 48h"
                : "Une question ? Un projet ? Notre équipe est là pour vous accompagner"}
            </p>
          </div>
        </div>
      </section>

      {/* Contact Methods */}
      <section className="border-b border-border bg-muted/30 py-12">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {contactMethods.map((method, index) => (
              <Card key={index}>
                <CardContent className="p-6 text-center">
                  <method.icon className="mx-auto mb-4 h-8 w-8 text-primary" />
                  <h3 className="mb-2 font-semibold">{method.title}</h3>
                  <p className="mb-1 text-sm font-medium">{method.value}</p>
                  <p className="text-xs text-muted-foreground">{method.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Form Section */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="mx-auto max-w-3xl">
            <Card>
              <CardContent className="p-8 lg:p-12">
                <h2 className="mb-8 text-2xl font-bold lg:text-3xl">
                  {isDevisMode ? "Formulaire de demande de devis" : "Envoyez-nous un message"}
                </h2>
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Name & Email */}
                  <div className="grid gap-6 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="name">
                        Nom complet <span className="text-destructive">*</span>
                      </Label>
                      <Input
                        id="name"
                        required
                        placeholder="Jean Dupont"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">
                        Email <span className="text-destructive">*</span>
                      </Label>
                      <Input
                        id="email"
                        type="email"
                        required
                        placeholder="jean@entreprise.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      />
                    </div>
                  </div>

                  {/* Phone & Company */}
                  <div className="grid gap-6 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="phone">
                        Téléphone <span className="text-destructive">*</span>
                      </Label>
                      <Input
                        id="phone"
                        type="tel"
                        required
                        placeholder="+33 6 12 34 56 78"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="company">Entreprise</Label>
                      <Input
                        id="company"
                        placeholder="Nom de votre entreprise"
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      />
                    </div>
                  </div>

                  {isDevisMode && (
                    <>
                      {/* Project Type */}
                      <div className="space-y-2">
                        <Label htmlFor="projectType">
                          Type de projet <span className="text-destructive">*</span>
                        </Label>
                        <Select
                          value={formData.projectType}
                          onValueChange={(value) => setFormData({ ...formData, projectType: value })}
                        >
                          <SelectTrigger id="projectType">
                            <SelectValue placeholder="Sélectionnez un type de projet" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="site-vitrine">Site vitrine</SelectItem>
                            <SelectItem value="ecommerce">E-commerce</SelectItem>
                            <SelectItem value="web-app">Application web</SelectItem>
                            <SelectItem value="mobile-app">Application mobile</SelectItem>
                            <SelectItem value="crm-erp">CRM / ERP</SelectItem>
                            <SelectItem value="marketplace">Marketplace</SelectItem>
                            <SelectItem value="chatbot-ia">Chatbot / IA</SelectItem>
                            <SelectItem value="cybersecurite">Cybersécurité</SelectItem>
                            <SelectItem value="consulting">Conseil / Stratégie</SelectItem>
                            <SelectItem value="autre">Autre</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      {/* Budget & Deadline */}
                      <div className="grid gap-6 md:grid-cols-2">
                        <div className="space-y-2">
                          <Label htmlFor="budget">Budget estimé</Label>
                          <Select
                            value={formData.budget}
                            onValueChange={(value) => setFormData({ ...formData, budget: value })}
                          >
                            <SelectTrigger id="budget">
                              <SelectValue placeholder="Sélectionnez votre budget" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="moins-5k">Moins de 3.279.785FCFA</SelectItem>
                              <SelectItem value="5k-10k">3.279.785FCFA - 7.000.000FCFA</SelectItem>
                              <SelectItem value="10k-25k">7.000.000FCFA - 16.398.925FCFA</SelectItem>
                              <SelectItem value="25k-50k">16.398.925FCFA - 32.797.850FCFA</SelectItem>
                              <SelectItem value="50k-plus">Plus de 32.797.850FCFA</SelectItem>
                              <SelectItem value="a-definir">À définir</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="deadline">Deadline souhaitée</Label>
                          <Select
                            value={formData.deadline}
                            onValueChange={(value) => setFormData({ ...formData, deadline: value })}
                          >
                            <SelectTrigger id="deadline">
                              <SelectValue placeholder="Quand souhaitez-vous démarrer ?" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="urgent">Urgent (moins d'1 mois)</SelectItem>
                              <SelectItem value="1-3-mois">1-3 mois</SelectItem>
                              <SelectItem value="3-6-mois">3-6 mois</SelectItem>
                              <SelectItem value="6-mois-plus">Plus de 6 mois</SelectItem>
                              <SelectItem value="flexible">Flexible</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                    </>
                  )}

                  {/* Message */}
                  <div className="space-y-2">
                    <Label htmlFor="message">
                      {isDevisMode ? "Décrivez votre projet" : "Message"} <span className="text-destructive">*</span>
                    </Label>
                    <Textarea
                      id="message"
                      required
                      rows={6}
                      placeholder={
                        isDevisMode
                          ? "Décrivez votre projet en détail : objectifs, fonctionnalités souhaitées, public cible, etc."
                          : "Votre message..."
                      }
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    />
                  </div>

                  {/* Submit Button */}
                  <Button type="submit" size="lg" className="w-full">
                    {isDevisMode ? "Envoyer ma demande de devis" : "Envoyer le message"}
                  </Button>

                  <p className="text-center text-sm text-muted-foreground">
                    En soumettant ce formulaire, vous acceptez notre politique de confidentialité. Nous nous engageons à
                    protéger vos données personnelles.
                  </p>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="border-t border-border">
        <div className="h-96 w-full bg-muted">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3972.015996276284!2d-3.9982566254218352!3d5.414533394564682!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xfc19587adcca3e5%3A0x8982584af7575777!2sAngre%20PETRO%20ivoire!5e0!3m2!1sfr!2sci!4v1765346042057!5m2!1sfr!2sci"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            title="Map"
          />
        </div>
      </section>

      {/* FAQ Section */}
      <section className="border-t border-border py-16 lg:py-24">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="mx-auto max-w-3xl">
            <h2 className="mb-12 text-center text-3xl font-bold lg:text-4xl">Questions fréquentes</h2>
            <div className="space-y-6">
              <Card>
                <CardContent className="p-6">
                  <h3 className="mb-2 font-semibold">Quel est le délai de réponse pour un devis ?</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    Nous nous engageons à vous répondre sous 48h ouvrées avec un premier retour et un délai pour un
                    devis détaillé.
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <h3 className="mb-2 font-semibold">Proposez-vous des solutions de financement ?</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    Oui, nous proposons des facilités de paiement échelonné selon les projets. Contactez-nous pour en
                    discuter.
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <h3 className="mb-2 font-semibold">Intervenez-vous partout en France ?</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    Oui, nous travaillons avec des clients dans toute la France et à l'international en télétravail.
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <h3 className="mb-2 font-semibold">Proposez-vous un support après livraison ?</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    Absolument ! Nous proposons différentes formules de maintenance et support adaptées à vos besoins.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  )
}

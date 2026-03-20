"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { Check } from "lucide-react"

const plans = [
  {
    name: "Başlangıç Paketi",
    description: "Küçük klinikler ve yeni başlayanlar için.",
    monthlyPrice: 39,
    yearlyPrice: 390,
    features: ["7/24 Otomatik Cevaplama", "3 Dil Desteği (TR, EN, AR)", "Basit Raporlama"],
    popular: false,
    cta: "Paketi Seç",
  },
  {
    name: "Pro Paket",
    description: "Büyümek isteyen klinikler için tam çözüm.",
    monthlyPrice: 59,
    yearlyPrice: 590,
    features: [
      "Lead Yakalama (telefon numarası kaydeder)",
      "Randevu Talebi (saat seçmeli)",
      "Gelişmiş Dashboard Paneli",
      "Anlık Mail Bildirimi",
      "7 Dil Desteği",
    ],
    popular: true,
    cta: "Paketi Seç",
  },
  {
    name: "Elite Paket",
    description: "Hastaneler ve zincir klinikler için.",
    monthlyPrice: 99,
    yearlyPrice: 990,
    features: [
      "Pro paketteki tüm özellikler",
      "Özel CRM entegrasyonu",
      "Öncelikli destek hattı",
      "Size özel AI eğitimi",
      "Çoklu şube yönetimi",
    ],
    popular: false,
    cta: "İletişime Geç",
  },
]

export function PricingSection() {
  const [isYearly, setIsYearly] = useState(false)

  return (
    <section id="fiyatlar" className="bg-secondary/30 py-20 lg:py-28">
      <div className="container mx-auto px-4">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <h2 className="mb-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
            Şeffaf ve Net Fiyatlandırma
          </h2>
          <p className="text-lg text-muted-foreground">Kliniğinize uygun paketi seçin. Gizli ücret yok.</p>

          <div className="mt-8 flex items-center justify-center gap-3">
            <span className={`text-sm font-medium ${!isYearly ? "text-foreground" : "text-muted-foreground"}`}>
              Aylık
            </span>
            <Switch checked={isYearly} onCheckedChange={setIsYearly} />
            <span className={`text-sm font-medium ${isYearly ? "text-foreground" : "text-muted-foreground"}`}>
              Yıllık
              <Badge variant="secondary" className="ml-2 bg-emerald-100 text-emerald-700">
                %17 Tasarruf
              </Badge>
            </span>
          </div>
        </div>

        <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-3">
          {plans.map((plan, index) => (
            <Card
              key={index}
              className={`relative overflow-hidden ${
                plan.popular ? "border-primary shadow-xl shadow-primary/10" : "border-border/50"
              }`}
            >
              {plan.popular && (
                <div className="absolute right-4 top-4">
                  <Badge className="bg-primary text-primary-foreground">En Popüler</Badge>
                </div>
              )}
              <CardHeader className="pb-4">
                <h3 className="text-xl font-bold text-foreground">{plan.name}</h3>
                <p className="text-sm text-muted-foreground">{plan.description}</p>
              </CardHeader>
              <CardContent>
                <div className="mb-6">
                  <span className="text-4xl font-bold text-foreground">
                    ${isYearly ? plan.yearlyPrice : plan.monthlyPrice}
                  </span>
                  <span className="text-muted-foreground">/{isYearly ? "yıl" : "ay"}</span>
                </div>

                <ul className="mb-6 space-y-3">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start gap-2">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                      <span className="text-sm text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Button className="w-full" variant={plan.popular ? "default" : "outline"}>
                  {plan.cta}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

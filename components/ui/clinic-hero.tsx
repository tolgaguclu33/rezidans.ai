"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { CheckCircle2, Building, Star } from "lucide-react"

export function ClinicHero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-primary/5 via-background to-background py-20 md:py-32">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent" />
      
      <div className="container relative mx-auto px-4">
        <div className="mx-auto max-w-4xl text-center">
          <Badge variant="secondary" className="mb-6 gap-2 px-4 py-2">
            <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
            <span>Türkiye'nin En Güvenilir Emlak Ofisi</span>
          </Badge>

          <h1 className="mb-6 text-4xl font-bold leading-tight tracking-tight text-foreground md:text-5xl lg:text-6xl text-balance">
            Hayalinizdeki Eve{" "}
            <span className="text-primary">Güvenle Ulaşın</span>
          </h1>

          <p className="mx-auto mb-8 max-w-2xl text-lg text-muted-foreground md:text-xl text-pretty">
            Satış, kiralama ve gayrimenkul yatırım danışmanlığında profesyonel ekibimizle her adımda yanınızdayız. En iyi portföyler sadece bir tık uzağınızda.
          </p>

          <div className="mb-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button size="lg" className="w-full sm:w-auto text-base">
              Hemen İletişime Geç
            </Button>
            <Button size="lg" variant="outline" className="w-full gap-2 sm:w-auto text-base">
              <Building className="h-5 w-5" /> Güncel İlanları Gör
            </Button>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-green-500" />
              <span>Ücretsiz Ekspertiz</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-green-500" />
              <span>Hukuki Güvence</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-green-500" />
              <span>Geniş Portföy Ağı</span>
            </div>
          </div>
        </div>

        <div className="mx-auto mt-16 grid max-w-3xl grid-cols-2 gap-4 md:grid-cols-4">
          {[
            { value: "5000+", label: "Mutlu Müşteri" },
            { value: "15+", label: "Yıllık Deneyim" },
            { value: "250+", label: "Aktif İlan" },
            { value: "30+", label: "Uzman Broker" },
          ].map((stat) => (
            <div key={stat.label} className="rounded-xl border border-border bg-card p-4 text-center shadow-sm hover:border-primary/50 transition-colors">
              <div className="text-2xl font-bold text-foreground md:text-3xl">{stat.value}</div>
              <div className="text-xs font-medium text-muted-foreground md:text-sm">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
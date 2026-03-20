import { Card, CardContent } from "@/components/ui/card"
import { Sparkles, Stethoscope, Scissors, SmilePlus } from "lucide-react"

const useCases = [
  {
    icon: Sparkles,
    title: "Güzellik Merkezleri",
    description:
      "Cilt bakımı, vücut bakımı ve güzellik uygulamaları için gelen başvuruları otomatik yanıtlayın. Müşteri tercihlerini ve bütçelerini önceden öğrenin.",
    color: "bg-pink-100 text-pink-600",
  },
  {
    icon: Stethoscope,
    title: "Estetik Klinikleri",
    description:
      "Botoks, dolgu ve lazer tedavi sorularını profesyonelce yanıtlayın. Tıbbi geçmiş bilgilerini konsültasyon öncesi toplayın.",
    color: "bg-blue-100 text-blue-600",
  },
  {
    icon: Scissors,
    title: "Saç Ekim Merkezleri",
    description:
      "FUE, DHI ve PRP tedavileriyle ilgilenen potansiyel hastaları yakalayın. Fotoğraf ve detaylı bilgi toplayarak ön değerlendirme yapın.",
    color: "bg-amber-100 text-amber-600",
  },
  {
    icon: SmilePlus,
    title: "Diş Klinikleri",
    description:
      "Lamine, implant ve estetik diş hekimliği sorularını yönetin. Acil vakaları otomatik olarak öncelikli hale getirin.",
    color: "bg-emerald-100 text-emerald-600",
  },
]

export function UseCasesSection() {
  return (
    <section id="sektorler" className="bg-secondary/30 py-20 lg:py-28">
      <div className="container mx-auto px-4">
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <h2 className="mb-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
            Her Klinik Türü İçin Hazır Çözümler
          </h2>
          <p className="text-lg text-muted-foreground">
            Sektörünüze ve hizmetlerinize özel hazırlanmış otomasyon akışları.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {useCases.map((useCase, index) => (
            <Card key={index} className="overflow-hidden border-border/50 bg-card transition-all hover:shadow-lg">
              <CardContent className="flex gap-5 p-6">
                <div className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl ${useCase.color}`}>
                  <useCase.icon className="h-7 w-7" />
                </div>
                <div>
                  <h3 className="mb-2 text-xl font-semibold text-foreground">{useCase.title}</h3>
                  <p className="text-muted-foreground">{useCase.description}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

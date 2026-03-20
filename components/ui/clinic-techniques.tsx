import { Badge } from "@/components/ui/badge"
import { CheckCircle2 } from "lucide-react"

const techniques = [
  {
    name: "Ücretsiz Ekspertiz & Değerleme",
    description: "Mülkünüzün piyasa değerini, rakip analizleri ve bölgesel verilerle en doğru şekilde hesaplıyoruz.",
    features: ["Bölgesel Analiz", "Rakip Fiyat Karşılaştırması", "Maksimum Getiri Hedefi", "Şeffaf Raporlama"],
    popular: false,
  },
  {
    name: "Premium Pazarlama",
    description: "Profesyonel fotoğraf, drone çekimi ve 3D sanal tur ile ilanınızı en dikkat çekici hale getiriyoruz.",
    features: ["Profesyonel Fotoğraf", "Drone ile Havadan Çekim", "Sosyal Medya Sponsorlukları", "Öne Çıkan İlanlar"],
    popular: true,
  },
  {
    name: "Güvenli İşlem & Tapu",
    description: "Alıcı ve satıcıyı koruyan sözleşmeler, kredi takibi ve sorunsuz tapu devri sağlıyoruz.",
    features: ["Hukuki Sözleşmeler", "Banka ve Kredi Takibi", "Güvenli Para Transferi", "Satış Sonrası Destek"],
    popular: false,
  },
]

export function ClinicTechniques() {
  return (
    <section id="surec" className="bg-muted/30 py-20 md:py-28">
      <div className="container mx-auto px-4">
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <h2 className="mb-4 text-3xl font-bold text-foreground md:text-4xl text-balance">
            Çalışma Sürecimiz
          </h2>
          <p className="text-lg text-muted-foreground text-pretty">
            Mülkünüzü en iyi fiyata, en doğru alıcıyla buluşturmak için profesyonel adımlar izliyoruz.
          </p>
        </div>

        <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-3">
          {techniques.map((technique) => (
            <div
              key={technique.name}
              className={`relative rounded-2xl border bg-card p-6 shadow-sm transition-all hover:shadow-lg ${
                technique.popular ? "border-primary ring-2 ring-primary/20" : "border-border"
              }`}
            >
              {technique.popular && (
                <Badge className="absolute -top-3 left-1/2 -translate-x-1/2">
                  En Çok Tercih Edilen
                </Badge>
              )}
              <h3 className="mb-3 text-xl font-semibold text-foreground">{technique.name}</h3>
              <p className="mb-6 text-muted-foreground">{technique.description}</p>
              <ul className="space-y-3">
                {technique.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2 text-sm">
                    <CheckCircle2 className="h-4 w-4 text-green-500 flex-shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
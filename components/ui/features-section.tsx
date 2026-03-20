import { Card, CardContent } from "@/components/ui/card"
import { MessageSquare, UserCheck, Send, Clock, Building2, Shield } from "lucide-react"

const features = [
  {
    icon: MessageSquare,
    title: "Instagram DM Otomatik Cevaplama",
    description:
      "Her gelen mesaja anında, kişiselleştirilmiş ve profesyonel yanıtlar gönderin. İnsan gibi hissettiren otomasyon.",
  },
  {
    icon: UserCheck,
    title: "Gerçek Danışan Bilgisi Toplama",
    description:
      "Telefon numarası, ilgilenilen hizmet, bütçe ve tercih edilen zaman bilgilerini otomatik olarak kaydedin.",
  },
  {
    icon: Send,
    title: "Kliniklere Özel Senaryolar",
    description: "Güzellik, estetik, saç ekimi ve diş hizmetlerine özel hazırlanmış akıllı mesaj senaryoları.",
  },
  {
    icon: Clock,
    title: "Personel Olmadan 7/24 Yanıt",
    description: "Kliniğiniz kapalıyken bile hiçbir potansiyel müşteriyi kaçırmayın. Sistem her zaman aktif.",
  },
  {
    icon: Building2,
    title: "Türkiye Pazarına Uygun Yapı",
    description: "KVKK uyumlu veri işleme, Türkçe senaryolar ve yerel ihtiyaçlara göre optimize edilmiş sistem.",
  },
  {
    icon: Shield,
    title: "KVKK Uyumluluğu",
    description: "Kişisel verilerin korunması kanununa tam uyumlu altyapı ile güvenli veri yönetimi.",
  },
]

export function FeaturesSection() {
  return (
    <section id="ozellikler" className="py-20 lg:py-28">
      <div className="container mx-auto px-4">
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <h2 className="mb-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
            DM'leri Randevuya Dönüştürmek İçin İhtiyacınız Olan Her Şey
          </h2>
          <p className="text-lg text-muted-foreground">
            Yüksek değerli klinik hizmetleri için özel tasarlanmış güçlü otomasyon araçları.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => (
            <Card
              key={index}
              className="group relative overflow-hidden border-border/50 bg-card transition-all hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5"
            >
              <CardContent className="p-6">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <feature.icon className="h-6 w-6" />
                </div>
                <h3 className="mb-2 text-lg font-semibold text-foreground">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

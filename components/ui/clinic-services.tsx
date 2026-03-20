import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Home, Building, Map, Key, TrendingUp, ShieldCheck } from "lucide-react"

const services = [
  {
    icon: Home,
    title: "Konut Satışı",
    description: "Hayalinizdeki daire, villa veya müstakil evi bulmanız için uçtan uca danışmanlık sağlıyoruz.",
  },
  {
    icon: Building,
    title: "Ticari Gayrimenkul",
    description: "İşletmeniz için en uygun ofis, dükkan ve plaza katı arayışınızda profesyonel destek sunuyoruz.",
  },
  {
    icon: Map,
    title: "Arsa & Arazi Yatırımı",
    description: "Geleceğe güvenle yatırım yapmanız için değer kazanan bölgelerde arsa ve arazi seçenekleri.",
  },
  {
    icon: Key,
    title: "Kiralama Hizmetleri",
    description: "Mülkünüzün en doğru profildeki kiracılarla, güvenilir kontratlarla kiralanmasını sağlıyoruz.",
  },
  {
    icon: TrendingUp,
    title: "Gayrimenkul Değerleme",
    description: "Mülkünüzün güncel piyasa değerini veri analizi ve uzman kadromuzla ücretsiz hesaplıyoruz.",
  },
  {
    icon: ShieldCheck,
    title: "Hukuki Danışmanlık",
    description: "Tapu işlemleri, kontrat hazırlığı ve vatandaşlık süreçlerinde tam hukuki koruma sağlıyoruz.",
  },
]

export function ClinicServices() {
  return (
    <section id="hizmetler" className="py-20 md:py-28">
      <div className="container mx-auto px-4">
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <h2 className="mb-4 text-3xl font-bold text-foreground md:text-4xl text-balance">
            Sunduğumuz Hizmetler
          </h2>
          <p className="text-lg text-muted-foreground text-pretty">
            Bireysel ve kurumsal tüm gayrimenkul ihtiyaçlarınız için sektördeki en güvenilir çözüm ortağınızız.
          </p>
        </div>

        <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <Card key={service.title} className="group transition-all hover:shadow-lg hover:border-primary/50">
              <CardHeader>
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  <service.icon className="h-6 w-6" />
                </div>
                <CardTitle className="text-xl">{service.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">{service.description}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
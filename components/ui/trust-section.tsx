import { Shield, Lock, Award, Zap } from "lucide-react"

const trustItems = [
  {
    icon: Shield,
    title: "KVKK Uyumlu",
    description: "Kişisel verileriniz yasalara uygun şekilde korunur",
  },
  {
    icon: Lock,
    title: "Uçtan Uca Şifreleme",
    description: "Tüm mesajlar güvenli şekilde iletilir ve saklanır",
  },
  {
    icon: Award,
    title: "Meta İş Ortağı",
    description: "Resmi Instagram API entegrasyon ortağı",
  },
  {
    icon: Zap,
    title: "Ajans Değil, Ürün",
    description: "Sizin için çalışan gerçek bir SaaS platformu",
  },
]

export function TrustSection() {
  return (
    <section className="border-t border-border/50 bg-secondary/30 py-16">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-4xl text-center">
          <p className="mb-8 text-sm font-medium uppercase tracking-wider text-muted-foreground">
            Güvenlik ve Uyumluluk
          </p>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {trustItems.map((item, index) => (
              <div key={index} className="flex flex-col items-center text-center">
                <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                  <item.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="mb-1 font-semibold text-foreground">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

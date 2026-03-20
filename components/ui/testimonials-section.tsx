import { Card, CardContent } from "@/components/ui/card"
import { Star } from "lucide-react"

const testimonials = [
  {
    quote:
      "ClinicDM sayesinde Instagram'dan gelen mesajların %60'ını kaçırmaktan, %40'ını randevuya çevirmeye geçtik. Yatırımın geri dönüşü çok hızlı oldu.",
    author: "Dr. Ayşe Yılmaz",
    role: "Güzellik Merkezi Sahibi, İstanbul",
    avatar: "AY",
  },
  {
    quote:
      "Personelimiz aynı soruları cevaplamak için saatler harcıyordu. Artık otomasyon her şeyi hallediyor, biz sadece nitelikli danışanlarla ilgileniyoruz.",
    author: "Mehmet Kaya",
    role: "Diş Kliniği Müdürü, Ankara",
    avatar: "MK",
  },
  {
    quote:
      "Saç ekim merkezi olarak haftada yüzlerce başvuru alıyoruz. ClinicDM ön eleme yapıyor, randevularımız iki katına çıktı.",
    author: "Dr. Can Demir",
    role: "Saç Ekim Merkezi Direktörü, İzmir",
    avatar: "CD",
  },
]

export function TestimonialsSection() {
  return (
    <section id="referanslar" className="py-20 lg:py-28">
      <div className="container mx-auto px-4">
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <h2 className="mb-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
            Klinik Sahipleri Ne Diyor?
          </h2>
          <p className="text-lg text-muted-foreground">
            Sizin gibi kliniklerin Instagram lead'lerini nasıl müşteriye dönüştürdüğünü görün.
          </p>
        </div>

        <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="border-border/50 bg-card">
              <CardContent className="p-6">
                <div className="mb-4 flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <blockquote className="mb-6 text-muted-foreground">&ldquo;{testimonial.quote}&rdquo;</blockquote>
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">{testimonial.author}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

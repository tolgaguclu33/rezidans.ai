import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MessageCircle, Users, TrendingUp, CheckCircle2, Clock, ArrowRight } from "lucide-react"

export function DashboardPreview() {
  return (
    <section className="py-20 lg:py-28">
      <div className="container mx-auto px-4">
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <h2 className="mb-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
            Lead Yönetimi İçin Kontrol Merkeziniz
          </h2>
          <p className="text-lg text-muted-foreground">
            Otomasyonları izlemek, lead'leri takip etmek ve dönüşümleri ölçmek için basit ve sezgisel bir panel.
          </p>
        </div>

        <div className="mx-auto max-w-6xl">
          <div className="rounded-2xl border border-border/50 bg-card p-4 shadow-xl lg:p-6">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
              <div>
                <h3 className="text-lg font-semibold text-foreground">Dashboard Genel Bakış</h3>
                <p className="text-sm text-muted-foreground">Son 7 günlük performans</p>
              </div>
              <div className="flex items-center gap-2">
                <Badge variant="secondary" className="bg-emerald-100 text-emerald-700">
                  <span className="mr-1 h-2 w-2 rounded-full bg-emerald-500"></span>
                  Tüm sistemler aktif
                </Badge>
              </div>
            </div>

            <div className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <Card className="border-border/50">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                      <MessageCircle className="h-5 w-5 text-primary" />
                    </div>
                    <span className="text-xs text-emerald-600">+24%</span>
                  </div>
                  <p className="mt-3 text-2xl font-bold text-foreground">1.284</p>
                  <p className="text-sm text-muted-foreground">İşlenen DM</p>
                </CardContent>
              </Card>
              <Card className="border-border/50">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-100">
                      <Users className="h-5 w-5 text-emerald-600" />
                    </div>
                    <span className="text-xs text-emerald-600">+18%</span>
                  </div>
                  <p className="mt-3 text-2xl font-bold text-foreground">342</p>
                  <p className="text-sm text-muted-foreground">Nitelikli Potansiyel Müşteri</p>
                </CardContent>
              </Card>
              <Card className="border-border/50">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-100">
                      <TrendingUp className="h-5 w-5 text-amber-600" />
                    </div>
                    <span className="text-xs text-emerald-600">+32%</span>
                  </div>
                  <p className="mt-3 text-2xl font-bold text-foreground">%26.6</p>
                  <p className="text-sm text-muted-foreground">Dönüşüm Oranı</p>
                </CardContent>
              </Card>
              <Card className="border-border/50">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-100">
                      <Clock className="h-5 w-5 text-blue-600" />
                    </div>
                    <span className="text-xs text-emerald-600">-45%</span>
                  </div>
                  <p className="mt-3 text-2xl font-bold text-foreground">{"<"}30sn</p>
                  <p className="text-sm text-muted-foreground">Ort. Yanıt Süresi</p>
                </CardContent>
              </Card>
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
              <Card className="border-border/50">
                <CardHeader className="pb-3">
                  <h4 className="font-semibold text-foreground">Aktif DM Akışı</h4>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center gap-3 rounded-lg bg-secondary/50 p-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground text-sm font-medium">
                      1
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-foreground">Hoş Geldiniz Mesajı</p>
                      <p className="text-xs text-muted-foreground">Karşılama + hizmet sorgusu</p>
                    </div>
                    <CheckCircle2 className="h-5 w-5 text-emerald-500" />
                  </div>
                  <div className="flex justify-center">
                    <ArrowRight className="h-4 w-4 text-muted-foreground rotate-90" />
                  </div>
                  <div className="flex items-center gap-3 rounded-lg bg-secondary/50 p-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground text-sm font-medium">
                      2
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-foreground">Bilgi Toplama</p>
                      <p className="text-xs text-muted-foreground">Telefon, tarih, hizmet tercihi</p>
                    </div>
                    <CheckCircle2 className="h-5 w-5 text-emerald-500" />
                  </div>
                  <div className="flex justify-center">
                    <ArrowRight className="h-4 w-4 text-muted-foreground rotate-90" />
                  </div>
                  <div className="flex items-center gap-3 rounded-lg bg-secondary/50 p-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground text-sm font-medium">
                      3
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-foreground">Randevu Talebi</p>
                      <p className="text-xs text-muted-foreground">Saat seçimi + onay</p>
                    </div>
                    <CheckCircle2 className="h-5 w-5 text-emerald-500" />
                  </div>
                </CardContent>
              </Card>

              <Card className="border-border/50">
                <CardHeader className="pb-3">
                  <h4 className="font-semibold text-foreground">Son Gelen Lead'ler</h4>
                </CardHeader>
                <CardContent className="space-y-3">
                  {[
                    { name: "Ayşe Y.", service: "Botoks Sorgusu", status: "Nitelikli", time: "2dk önce" },
                    { name: "Mehmet K.", service: "Saç Ekimi", status: "Devam Ediyor", time: "8dk önce" },
                    { name: "Elif S.", service: "Diş Laminesi", status: "Nitelikli", time: "15dk önce" },
                    { name: "Can R.", service: "Yüz Bakımı", status: "Yeni", time: "22dk önce" },
                  ].map((lead, index) => (
                    <div key={index} className="flex items-center justify-between rounded-lg bg-secondary/50 p-3">
                      <div className="flex items-center gap-3">
                        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 text-sm font-medium text-primary">
                          {lead.name.charAt(0)}
                        </div>
                        <div>
                          <p className="text-sm font-medium text-foreground">{lead.name}</p>
                          <p className="text-xs text-muted-foreground">{lead.service}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <Badge
                          variant="secondary"
                          className={
                            lead.status === "Nitelikli"
                              ? "bg-emerald-100 text-emerald-700"
                              : lead.status === "Devam Ediyor"
                                ? "bg-amber-100 text-amber-700"
                                : "bg-blue-100 text-blue-700"
                          }
                        >
                          {lead.status}
                        </Badge>
                        <p className="mt-1 text-xs text-muted-foreground">{lead.time}</p>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

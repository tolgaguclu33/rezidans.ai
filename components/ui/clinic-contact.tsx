"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Phone, Mail, MapPin, Clock } from "lucide-react"

export function ClinicContact() {
  return (
    <section id="iletisim" className="py-20 md:py-28">
      <div className="container mx-auto px-4">
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <h2 className="mb-4 text-3xl font-bold text-foreground md:text-4xl text-balance">
            Bizimle İletişime Geçin
          </h2>
          <p className="text-lg text-muted-foreground text-pretty">
            Ev almak, satmak veya mülkünüze ücretsiz ekspertiz yaptırmak için formu doldurabilirsiniz.
          </p>
        </div>

        <div className="mx-auto grid max-w-5xl gap-8 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Talep Formu</CardTitle>
              <CardDescription>Formu doldurun, gayrimenkul uzmanlarımız size hemen ulaşsın.</CardDescription>
            </CardHeader>
            <CardContent>
              <form className="space-y-4">
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="first-name">Ad</Label>
                    <Input id="first-name" placeholder="Ahmet" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="last-name">Soyad</Label>
                    <Input id="last-name" placeholder="Yılmaz" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Telefon Numarası</Label>
                  <Input id="phone" type="tel" placeholder="+90 (555) 000 00 00" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="message">Ne Arıyorsunuz? (Satılık/Kiralık)</Label>
                  <Textarea
                    id="message"
                    placeholder="Kadıköy bölgesinde satılık 3+1 daire arıyorum..."
                    className="min-h-[120px]"
                  />
                </div>
                <Button type="button" className="w-full">
                  Talebi Gönder
                </Button>
              </form>
            </CardContent>
          </Card>

          <div className="space-y-6">
            <Card>
              <CardContent className="flex items-start gap-4 p-6">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary flex-shrink-0">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">Telefon</h3>
                  <p className="text-muted-foreground">+90 216 XXX XX XX</p>
                  <p className="text-sm text-muted-foreground">Hızlı destek için bizi arayın</p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="flex items-start gap-4 p-6">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary flex-shrink-0">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">E-posta</h3>
                  <p className="text-muted-foreground">bilgi@xgayrimenkul.com</p>
                  <p className="text-sm text-muted-foreground">7/24 e-posta desteği</p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="flex items-start gap-4 p-6">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary flex-shrink-0">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">Ofis Adresi</h3>
                  <p className="text-muted-foreground">Kadıköy / İstanbul</p>
                  <p className="text-sm text-muted-foreground">Bağdat Caddesi No:123</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
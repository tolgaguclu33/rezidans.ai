import Link from "next/link"
import { MessageCircle } from "lucide-react"

export function Footer() {
  return (
    <footer className="border-t border-border/50 bg-background py-12">
      <div className="container mx-auto px-4">
        <div className="grid gap-8 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <Link href="/" className="mb-4 flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
                <MessageCircle className="h-5 w-5 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold text-foreground">ClinicDM</span>
            </Link>
            <p className="text-sm text-muted-foreground">
              Güzellik merkezleri, estetik klinikleri, saç ekim merkezleri ve diş klinikleri için özel geliştirilmiş
              Instagram DM otomasyon sistemi.
            </p>
          </div>

          <div>
            <h4 className="mb-4 font-semibold text-foreground">Ürün</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="#ozellikler" className="hover:text-foreground">
                  Özellikler
                </Link>
              </li>
              <li>
                <Link href="#fiyatlar" className="hover:text-foreground">
                  Fiyatlar
                </Link>
              </li>
              <li>
                <Link href="#sektorler" className="hover:text-foreground">
                  Sektörler
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-foreground">
                  Entegrasyonlar
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 font-semibold text-foreground">Şirket</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="#" className="hover:text-foreground">
                  Hakkımızda
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-foreground">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-foreground">
                  Kariyer
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-foreground">
                  İletişim
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 font-semibold text-foreground">Yasal</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="#" className="hover:text-foreground">
                  Gizlilik Politikası
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-foreground">
                  Kullanım Koşulları
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-foreground">
                  KVKK Aydınlatma Metni
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-foreground">
                  Çerez Politikası
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border/50 pt-8 sm:flex-row">
          <p className="text-sm text-muted-foreground">© 2026 ClinicDM. Tüm hakları saklıdır.</p>
          <p className="text-sm text-muted-foreground">Ajans değil, gerçek bir SaaS ürünü.</p>
        </div>
      </div>
    </footer>
  )
}

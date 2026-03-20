import Link from "next/link"
import { Building2 } from "lucide-react"

export function ClinicFooter() {
  return (
    <footer className="border-t border-border bg-muted/30">
      <div className="container mx-auto px-4 py-12">
        <div className="grid gap-8 md:grid-cols-4">
          <div className="md:col-span-2">
            <Link href="/" className="mb-4 flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded bg-primary text-primary-foreground">
                <Building2 className="h-5 w-5" />
              </div>
              <span className="text-xl font-bold text-foreground">X Gayrimenkul</span>
            </Link>
            <p className="max-w-sm text-muted-foreground">
              Gayrimenkulde güvenin ve profesyonelliğin adresi. Yılların tecrübesiyle hayalinizdeki eve veya en karlı yatırıma ulaşmanızı sağlıyoruz.
            </p>
          </div>

          <div>
            <h3 className="mb-4 font-semibold text-foreground">Hizmetlerimiz</h3>
            <ul className="space-y-2 text-muted-foreground">
              <li><Link href="#hizmetler" className="hover:text-foreground transition-colors">Satılık Daireler</Link></li>
              <li><Link href="#hizmetler" className="hover:text-foreground transition-colors">Kiralık Konutlar</Link></li>
              <li><Link href="#hizmetler" className="hover:text-foreground transition-colors">Arsa & Arazi</Link></li>
              <li><Link href="#hizmetler" className="hover:text-foreground transition-colors">Ücretsiz Ekspertiz</Link></li>
              <li><Link href="#hizmetler" className="hover:text-foreground transition-colors">Ticari Gayrimenkul</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 font-semibold text-foreground">İletişim</h3>
            <ul className="space-y-2 text-muted-foreground">
              <li>+90 216 XXX XX XX</li>
              <li>bilgi@xgayrimenkul.com</li>
              <li>Kadıköy / İstanbul</li>
              <li>Bağdat Caddesi No:123</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 md:flex-row">
          <p className="text-sm text-muted-foreground">
            © 2026 X Gayrimenkul. Tüm hakları saklıdır.
          </p>
          <div className="flex gap-6 text-sm text-muted-foreground">
            <Link href="#" className="hover:text-foreground transition-colors">Gizlilik Politikası</Link>
            <Link href="#" className="hover:text-foreground transition-colors">KVKK</Link>
            <Link href="#" className="hover:text-foreground transition-colors">Kullanım Koşulları</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Menu, X, Building2 } from "lucide-react"

interface ClinicHeaderProps {
  onLoginClick: () => void
}

export function ClinicHeader({ onLoginClick }: ClinicHeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <Building2 className="h-6 w-6" />
          </div>
          <span className="text-xl font-bold tracking-tight text-foreground">
            X Gayrimenkul
          </span>
        </Link>

        <nav className="hidden gap-8 md:flex">
          <Link href="#hizmetler" className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary">
            Hizmetlerimiz
          </Link>
          <Link href="#surec" className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary">
            Çalışma Sürecimiz
          </Link>
          <Link href="#iletisim" className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary">
            İletişim & Ekspertiz
          </Link>
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <Button variant="ghost" size="sm" onClick={onLoginClick}>
            CRM Girişi
          </Button>
          <Button size="sm">Ücretsiz Ekspertiz</Button>
        </div>

        <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)} aria-label="Menüyü aç/kapat">
          {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {isMenuOpen && (
        <div className="border-t border-border md:hidden">
          <nav className="container mx-auto flex flex-col gap-4 p-4">
            <Link href="#hizmetler" className="text-sm font-medium text-muted-foreground">
              Hizmetlerimiz
            </Link>
            <Link href="#surec" className="text-sm font-medium text-muted-foreground">
              Çalışma Sürecimiz
            </Link>
            <Link href="#iletisim" className="text-sm font-medium text-muted-foreground">
              İletişim & Ekspertiz
            </Link>
            <div className="flex flex-col gap-2 pt-4">
              <Button variant="ghost" size="sm" className="justify-start" onClick={onLoginClick}>
                CRM Girişi
              </Button>
              <Button size="sm" className="justify-start">Ücretsiz Ekspertiz</Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}
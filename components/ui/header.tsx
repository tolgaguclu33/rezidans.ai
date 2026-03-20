"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Menu, X, MessageCircle } from "lucide-react"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
            <MessageCircle className="h-5 w-5 text-primary-foreground" />
          </div>
          <span className="text-xl font-bold text-foreground">ClinicDM</span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          <Link
            href="#ozellikler"
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            Özellikler
          </Link>
          <Link
            href="#sektorler"
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            Sektörler
          </Link>
          <Link
            href="#fiyatlar"
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            Fiyatlar
          </Link>
          <Link
            href="#referanslar"
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            Referanslar
          </Link>
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <Button variant="ghost" size="sm">
            Giriş Yap
          </Button>
          <Button size="sm">Demo Talep Et</Button>
        </div>

        <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)} aria-label="Menüyü aç/kapat">
          {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {isMenuOpen && (
        <div className="border-t border-border md:hidden">
          <nav className="container mx-auto flex flex-col gap-4 p-4">
            <Link href="#ozellikler" className="text-sm font-medium text-muted-foreground">
              Özellikler
            </Link>
            <Link href="#sektorler" className="text-sm font-medium text-muted-foreground">
              Sektörler
            </Link>
            <Link href="#fiyatlar" className="text-sm font-medium text-muted-foreground">
              Fiyatlar
            </Link>
            <Link href="#referanslar" className="text-sm font-medium text-muted-foreground">
              Referanslar
            </Link>
            <div className="flex flex-col gap-2 pt-4">
              <Button variant="ghost" size="sm" className="justify-start">
                Giriş Yap
              </Button>
              <Button size="sm">Demo Talep Et</Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}

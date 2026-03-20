import type React from "react"
import type { Metadata } from "next"
import { Inter, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"
// 1. ThemeProvider'ı içe aktarıyoruz
import { ThemeProvider } from "@/components/ui/theme-provider"

const _inter = Inter({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "X Gayrimenkul - Profesyonel Gayrimenkul Şirketi",
  description:
    "X Klinik olarak FUE, DHI ve Safir FUE teknikleriyle doğal görünümlü saç ekimi hizmeti sunuyoruz. Uzman kadromuz ve son teknoloji ekipmanlarımızla hayalinizdeki saçlara kavuşun.",
  generator: "v0.app",
  icons: {
    icon: [
      {
        url: "/icon-light-32x32.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/icon-dark-32x32.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/icon.svg",
        type: "image/svg+xml",
      },
    ],
    apple: "/apple-icon.png",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    // 2. suppressHydrationWarning ekliyoruz (Next-themes için gerekli)
    <html lang="tr" suppressHydrationWarning>
      <body className={`font-sans antialiased`}>
        {/* 3. Tüm içeriği ThemeProvider ile sarmalıyoruz */}
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
          <Analytics />
        </ThemeProvider>
      </body>
    </html>
  )
}
import type { Metadata } from 'next'
import { Archivo, Inter, Chakra_Petch } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'
import { LanguageProvider } from '@/components/gear-sec/language-provider'
import { AnimatedBackground } from '@/components/gear-sec/animated-background'

const archivo = Archivo({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: '--font-archivo'
});

const chakra = Chakra_Petch({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: '--font-chakra'
});

const inter = Inter({ 
  subsets: ["latin"],
  variable: '--font-inter'
});

export const metadata: Metadata = {
  title: "Gear Sec | Pentest, Gestão de Vulnerabilidades e Treinamentos em Cibersegurança",
  description: "Pentest, gestão de vulnerabilidades, LGPD e treinamentos com ataques reais em ambiente controlado para equipes de empresas.",
  icons: { 
    icon: "/favicon.ico",
    apple: "/apple-icon.png",
  },
  openGraph: {
    title: "Gear Sec - Segurança | Proteção Cibernética",
    description: "Segurança cibernética profissional. Entre em contato e proteja sua empresa agora.",
    type: "website",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR" className="dark">
      <body className={`${archivo.variable} ${inter.variable} ${chakra.variable} font-sans antialiased bg-[#0a0a0a] text-white`}>
        <AnimatedBackground />
        <LanguageProvider>{children}</LanguageProvider>
        <Analytics />
      </body>
    </html>
  )
}

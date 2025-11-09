import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

// Sistema de fuentes Apple con fallbacks perfectos
const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  weights: [400, 500, 600, 700, 800],
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Automatización con IA | Consultor Expert',
  description: 'Transforma tu negocio con automatización inteligente. Chatbots 24/7, integraciones mágicas, procesos automáticos. Resultados en 7 días.',
  keywords: ['automatización IA', 'chatbots negocio', 'consultor IA', 'optimización procesos'],
  authors: [{ name: 'Consultor IA' }],
  openGraph: {
    title: 'Automatización con IA | Consultor Expert',
    description: 'Transforma tu negocio con automatización inteligente',
    type: 'website',
    locale: 'es_ES',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es" className="scroll-smooth">
      <body className={`${inter.variable} antialiased`} style={{fontFamily: 'var(--font-text)', backgroundColor: 'var(--bg-primary)', color: 'var(--gray-900)'}}>
        {children}
      </body>
    </html>
  )
}
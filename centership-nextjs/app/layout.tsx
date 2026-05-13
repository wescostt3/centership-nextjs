import type { Metadata } from 'next'
import '@/styles/globals.css'

export const metadata: Metadata = {
  title: 'CenterShip Elevadores — Desmontagem & Remoção Industrial',
  description:
    'Especialistas em desmontagem de elevadores e remoção industrial no Rio de Janeiro. Equipe técnica, NR-35, NR-18, seguro e documentação completa.',
  keywords: [
    'desmontagem elevador',
    'remoção industrial',
    'Rio de Janeiro',
    'estrutura metálica',
    'CenterShip',
  ],
  openGraph: {
    title: 'CenterShip Elevadores',
    description: 'Desmontagem & Remoção Industrial — Rio de Janeiro',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  )
}

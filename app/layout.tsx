import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Ankush Singh · AI/ML Engineer',
  description: 'AI/ML Engineer · Generative AI · Machine Learning',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
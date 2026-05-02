import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Agri Live Marketing Platform',
  description: 'Agriculture GIS intelligence and marketplace platform',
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

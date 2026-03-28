import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'AI Audit Services | Is Your Business AI-Ready?',
  description: 'Get a comprehensive AI readiness audit. Discover your opportunities and risks.',
  keywords: 'AI audit, AI readiness, business assessment, digital transformation',
  openGraph: {
    title: 'AI Audit Services',
    description: 'Is your business AI-ready?',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="bg-white text-gray-900">{children}</body>
    </html>
  )
}

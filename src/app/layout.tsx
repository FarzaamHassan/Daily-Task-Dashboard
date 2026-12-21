import type { Metadata } from 'next'
import './globals.css'
import './globals.css'

export const metadata: Metadata = {
  title: 'Daily Task Dashboard - Manage Tasks, Hobbies & Ideas',
  description: 'Organize your daily tasks, track hobbies, and capture ideas with secure Supabase authentication.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="antialiased bg-gray-50 min-h-screen">{children}</body>
    </html>
  )
}
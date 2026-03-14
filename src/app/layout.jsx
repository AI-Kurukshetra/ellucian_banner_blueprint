import './globals.css'
import { Toaster } from '@/components/ui/sonner'

export const metadata = {
  title: 'NextGen Campus Hub',
  description: 'Modern Student Information & Campus Management Platform',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen bg-slate-100 font-[family-name:var(--font-body)] text-slate-900 antialiased">
        <div className="relative min-h-screen overflow-x-hidden">
          <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-80 bg-[radial-gradient(circle_at_20%_10%,rgba(14,165,233,0.16),transparent_45%),radial-gradient(circle_at_80%_0%,rgba(15,23,42,0.08),transparent_38%)]" />
          {children}
        </div>
        <Toaster closeButton position="top-right" />
      </body>
    </html>
  )
}

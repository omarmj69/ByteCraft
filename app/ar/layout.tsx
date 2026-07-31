import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { ThemeProvider } from '@/components/theme-provider'
import '../globals.css'

const geistSans = Geist({
  subsets: ['latin'],
  variable: '--font-geist-sans',
})

const geistMono = Geist_Mono({
  subsets: ['latin'],
  variable: '--font-geist-mono',
})

export const metadata: Metadata = {
  title: 'ByteCraft — حلول ويب وجوال وذكاء اصطناعي حديثة',
  description:
    'ByteCraft هي وكالة تطوير برمجيات متميزة تبني مواقع ويب وتطبيقات ويب وتطبيقات جوال وواجهات برمجة تطبيقات وحلول مدعومة بالذكاء الاصطناعي للشركات الناشئة والمؤسسات.',
  generator: 'v0.app',
  keywords: [
    'وكالة برمجيات',
    'تطوير الويب',
    'تطوير تطبيقات الجوال',
    'حلول الذكاء الاصطناعي',
    'تصميم واجهة المستخدم',
    'تطوير واجهات برمجة التطبيقات',
  ],
}

export const viewport: Viewport = {
  colorScheme: 'dark light',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#0b0b12' },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ar" className={`${geistSans.variable} ${geistMono.variable}`} suppressHydrationWarning dir="rtl">
      <body className="font-sans antialiased">
        <ThemeProvider>
          {children}
        </ThemeProvider>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

const PUBLIC_FILE = /\.(.*)$/

export default function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl

  // Check if pathname is missing locale
  const pathnameIsMissingLocale = ['en', 'ar'].every(
    (locale) => !pathname.startsWith(`/${locale}/`) && pathname !== `/${locale}`
  )

  if (pathnameIsMissingLocale && pathname === '/') {
    // Redirect root to default locale (English)
    const locale = 'en'
    return NextResponse.redirect(
      new URL(`/${locale}`, request.url)
    )
  }

  return NextResponse.next()
}

export const config = {
  matcher: [
    '/',
  ],
}
import { NextRequest, NextResponse } from 'next/server'
import { getToken } from 'next-auth/jwt'
import { detectLocale } from '@/lib/i18n'

export async function middleware(req: NextRequest) {
  const path = req.nextUrl.pathname

  // Detect locale on first visit (no lang cookie) and propagate via header
  const langCookie = req.cookies.get('lang')?.value
  let locale = langCookie ?? detectLocale(req.headers.get('accept-language') ?? '')

  const requestHeaders = new Headers(req.headers)
  requestHeaders.set('x-locale', locale)

  const response = NextResponse.next({ request: { headers: requestHeaders } })

  // Persist to cookie if not already set
  if (!langCookie) {
    response.cookies.set('lang', locale, {
      path: '/',
      maxAge: 60 * 60 * 24 * 365,
      sameSite: 'lax',
    })
  }

  // Protect admin routes (except /admin/login)
  if (path.startsWith('/admin') && !path.startsWith('/admin/login')) {
    const token = await getToken({ req, secret: process.env.NEXTAUTH_SECRET })
    if (!token) {
      return NextResponse.redirect(new URL('/admin/login', req.url))
    }
  }

  return response
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|api/).*)'],
}

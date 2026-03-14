import { createServerClient } from '@supabase/ssr'
import { NextResponse } from 'next/server'
import { normalizeRole, roleHomePath } from './src/lib/roles'

function getPathRole(pathname) {
  if (pathname.startsWith('/student')) return 'student'
  if (pathname.startsWith('/faculty')) return 'faculty'
  if (pathname.startsWith('/admin')) return 'admin'
  return null
}

export async function middleware(request) {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

  if (!supabaseUrl || !supabaseAnonKey) {
    return NextResponse.next({ request })
  }

  let supabaseResponse = NextResponse.next({
    request,
  })

  const supabase = createServerClient(
    supabaseUrl,
    supabaseAnonKey,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll()
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value))
          supabaseResponse = NextResponse.next({ request })
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options),
          )
        },
      },
    },
  )

  const {
    data: { user },
  } = await supabase.auth.getUser()

  const pathname = request.nextUrl.pathname
  const isAuthPage = pathname === '/login' || pathname === '/signup'
  const requiredRole = getPathRole(pathname)

  if (!user && requiredRole) {
    return NextResponse.redirect(new URL('/login', request.url))
  }

  if (user) {
    let role = normalizeRole(user.user_metadata?.role)

    const { data: profile } = await supabase
      .from('profiles')
      .select('role')
      .eq('id', user.id)
      .maybeSingle()

    if (profile?.role) role = normalizeRole(profile.role)

    if (isAuthPage) {
      return NextResponse.redirect(new URL(roleHomePath(role), request.url))
    }

    if (requiredRole && requiredRole !== role) {
      return NextResponse.redirect(new URL(roleHomePath(role), request.url))
    }
  }

  return supabaseResponse
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)'],
}

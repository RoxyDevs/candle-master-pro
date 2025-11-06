import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function middleware(request: NextRequest) {
  const token = request.cookies.get('firebaseAuthToken'); // Suponiendo que guardas el token en una cookie
  const { pathname } = request.nextUrl;

  // Rutas que no requieren autenticación
  const publicPaths = ['/login'];

  // Si el usuario no está autenticado y пытается acceder a una ruta protegida
  if (!token && !publicPaths.includes(pathname)) {
    return NextResponse.redirect(new URL('/login', request.url));
  }
  
  // Si el usuario está autenticado y пытается acceder a la página de login, redirige al dashboard
  if (token && publicPaths.includes(pathname)) {
    return NextResponse.redirect(new URL('/', request.url));
  }

  return NextResponse.next();
}

// Configuración del middleware para que se ejecute en las rutas deseadas
export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
}

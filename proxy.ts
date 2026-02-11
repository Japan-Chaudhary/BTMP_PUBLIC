import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { verifyToken } from '@/lib/auth/jwt';

// IMPORTANT: Function must be named "middleware" not "proxy"
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  
  // Get auth token from cookies - MUST match the cookie name in session.ts
  const token = request.cookies.get('token')?.value; // Changed from 'auth_token' to 'token'
  const session = token ? verifyToken(token) : null;

  // Define route access
  const isAuthPage = pathname.startsWith('/login') || 
                     pathname.startsWith('/register') ||
                     pathname.startsWith('/forgot-password') ||
                     pathname.startsWith('/reset-password');
  
  const isStudentRoute = pathname.startsWith('/student');
  const isAdminRoute = pathname.startsWith('/admin');
  const isStaffRoute = pathname.startsWith('/transport-staff');
  
  const isProtectedRoute = isStudentRoute || isAdminRoute ;

  // ============================================
  // REDIRECT LOGIC
  // ============================================

  // 1. If user is logged in and tries to access auth pages
  if (isAuthPage && session) {
    // Redirect to their dashboard based on role
    if (session.role === 'student') {
      return NextResponse.redirect(new URL('/student', request.url));
    } else if (session.role === 'admin') {
      return NextResponse.redirect(new URL('/admin', request.url));
    }
  }

  // 2. If user is not logged in and tries to access protected routes
  if (isProtectedRoute && !session) {
    const redirectUrl = new URL('/login', request.url);
    redirectUrl.searchParams.set('redirect', pathname);
    return NextResponse.redirect(redirectUrl);
  }

  // 3. Role-based access control
  if (session && isProtectedRoute) {
    // Student trying to access admin/staff routes
    if (session.role === 'student' && (isAdminRoute || isStaffRoute)) {
      return NextResponse.redirect(new URL('/student', request.url));
    }
    
    // Admin trying to access student/staff routes
    if (session.role === 'admin' && (isStudentRoute || isStaffRoute)) {
      return NextResponse.redirect(new URL('/admin', request.url));
    }
    
    // Staff trying to access student/admin routes
   
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public folder
     * - api routes (let them handle their own auth)
     */
    '/((?!api|_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
};
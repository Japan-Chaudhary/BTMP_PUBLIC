
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { verifyToken } from '@/lib/auth/jwt';

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  
  // Get auth token from cookies
  const token = request.cookies.get('auth_token')?.value;
  const session = token ? verifyToken(token) : null;

  // Define route access
  const isAuthPage = pathname.startsWith('/login') || 
                     pathname.startsWith('/register') ||
                     pathname.startsWith('/forgot-password') ||
                     pathname.startsWith('/reset-password');
  
  const isStudentRoute = pathname.startsWith('/student');
  const isAdminRoute = pathname.startsWith('/admin');
  const isStaffRoute = pathname.startsWith('/transport-staff');
  
  const isProtectedRoute = isStudentRoute || isAdminRoute || isStaffRoute;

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
    } else if (session.role === 'transport_staff') {
      return NextResponse.redirect(new URL('/transport-staff', request.url));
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
    if (session.role === 'transport_staff' && (isStudentRoute || isAdminRoute)) {
      return NextResponse.redirect(new URL('/transport-staff', request.url));
    }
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
     */
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
};
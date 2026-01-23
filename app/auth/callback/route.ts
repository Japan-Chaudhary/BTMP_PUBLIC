// ============================================
// FILE: app/auth/callback/route.ts
// PURPOSE: Handle email verification callback
// ============================================

import { createServerSupabaseClient } from '@/lib/supabase/server';
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export async function GET(request: NextRequest) {
  const requestUrl = new URL(request.url);
  const code = requestUrl.searchParams.get('code');
  const next = requestUrl.searchParams.get('next') ?? '/student';

  if (code) {
    const supabase = await createServerSupabaseClient();
    
    // Exchange the code for a session
    const { data, error } = await supabase.auth.exchangeCodeForSession(code);

    if (!error && data.user) {
      // Update email_verified status in profiles table
      await supabase
        .from('profiles')
        .update({ email_verified: true })
        .eq('id', data.user.id);

      // Redirect to the specified route or default dashboard
      return NextResponse.redirect(new URL(next, request.url));
    }
  }

  // If there was an error or no code, redirect to login with error
  return NextResponse.redirect(
    new URL('/login?error=verification_failed', request.url)
  );
}

import { NextResponse } from 'next/server';
import { deleteAuthCookie } from '@/lib/auth/session';

export async function POST() {
  try {
    await deleteAuthCookie();
    
    return NextResponse.json({
      success: true,
      message: 'Logged out successfully',
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Logout failed' },
      { status: 500 }
    );
  }
}

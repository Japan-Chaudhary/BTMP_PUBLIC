// lib/auth/session.ts
import { cookies } from 'next/headers';
import { verifyToken, JWTPayload } from './jwt';

export async function getAuthSession(): Promise<JWTPayload | null> {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get('token')?.value;

    if (!token) {
      return null;
    }

    const payload = verifyToken(token);
    return payload;
  } catch (error) {
    console.error('Get auth session error:', error);
    return null;
  }
}

export async function setAuthCookie(payload: JWTPayload): Promise<void> {
  const { generateToken } = await import('./jwt');
  const token = generateToken(payload);
  
  const cookieStore = await cookies();
  cookieStore.set('token', token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    maxAge: 60 * 60 * 24 * 7, // 7 days
    path: '/',
  });
}

export async function clearAuthCookie(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.delete('token');
}
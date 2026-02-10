
import { cookies } from 'next/headers';
import { JWTPayload, verifyToken, generateToken } from './jwt';

const COOKIE_NAME = 'auth_token';
const COOKIE_OPTIONS = {
  httpOnly: true,
  secure: process.env.NODE_ENV === 'production',
  sameSite: 'lax' as const,
  maxAge: 60 * 60 * 24 * 7, // 7 days
  path: '/',
};

export async function setAuthCookie(payload: JWTPayload) {
  const token = generateToken(payload);
  const cookieStore = await cookies();
  
  cookieStore.set(COOKIE_NAME, token, COOKIE_OPTIONS);
  
  return token;
}

export async function getAuthCookie(): Promise<JWTPayload | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(COOKIE_NAME);
  
  if (!token) return null;
  
  return verifyToken(token.value);
}

export async function deleteAuthCookie() {
  const cookieStore = await cookies();
  cookieStore.delete(COOKIE_NAME);
}

export async function refreshAuthCookie() {
  const session = await getAuthCookie();
  
  if (!session) return null;
  
  return setAuthCookie(session);
}
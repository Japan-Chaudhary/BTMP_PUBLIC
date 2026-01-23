import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Sign In | Bus Transportation Management',
  description: 'Sign in to access your campus transportation account',
};

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
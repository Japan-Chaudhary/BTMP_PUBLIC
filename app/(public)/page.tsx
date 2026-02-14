// ============================================
// FILE: app/(public)/page.tsx
// PURPOSE: Landing page with server-side rendering + client interactions
// ============================================

import LandingPage from "@/components/landing/LandingPageTailwind";

interface LandingPageProps {
  searchParams: {
    section?: string;
  };
}

export default function PublicLandingPage({ searchParams }: LandingPageProps) {
  // Server-side processing of URL parameters
  const initialSection = searchParams.section || undefined;

  return (
    <LandingPage 
      initialSection={initialSection}
    />
  );
}

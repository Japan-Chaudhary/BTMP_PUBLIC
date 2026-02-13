import PublicLandingPage from "./(public)/page";

interface PageProps {
  searchParams: {
    section?: string;
  };
}

export default function Page({ searchParams }: PageProps) {
  return <PublicLandingPage searchParams={searchParams} />;
}

'use client';

import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function OnboardingPage() {
  const router = useRouter();

  useEffect(() => {
    router.replace('/onboarding/profile');
  }, [router]);

  return (
    <div className="text-center">
      <p>Redirecting to onboarding...</p>
    </div>
  );
}

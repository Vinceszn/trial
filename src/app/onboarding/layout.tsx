import Logo from '@/components/logo';

export default function OnboardingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <header className="container mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center">
        <Logo />
      </header>
      <main className="flex-grow flex items-center justify-center">
        <div className="w-full max-w-xl px-4">
            {children}
        </div>
      </main>
    </div>
  );
}

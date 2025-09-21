import Logo from '@/components/logo';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function OnboardingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <header className="container mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        <Logo />
        <Button variant="ghost" asChild>
            <Link href="/dashboard">Skip</Link>
        </Button>
      </header>
      <main className="flex-grow flex items-center justify-center py-12">
        <div className="w-full max-w-4xl px-4">{children}</div>
      </main>
      <footer className="py-6">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} TandemAI. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

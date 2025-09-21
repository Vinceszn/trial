import Link from 'next/link';
import { BrainCircuit } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      className={cn(
        'flex items-center gap-2 text-lg font-bold text-foreground',
        className
      )}
    >
      <BrainCircuit className="h-6 w-6 text-primary" />
      <span className="font-headline">TandemAI</span>
    </Link>
  );
}

import Link from 'next/link';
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
      <div className="w-6 h-6 bg-primary rounded-sm flex items-center justify-center text-primary-foreground font-bold text-sm">
        T
      </div>
      <span className="font-headline">Tandem</span>
    </Link>
  );
}

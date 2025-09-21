import Link from 'next/link';
import { cn } from '@/lib/utils';
import { ChartIcon } from './icons';

export default function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      className={cn(
        'flex items-center gap-2 text-xl font-bold text-foreground',
        className
      )}
    >
      <ChartIcon className="h-7 w-7 text-primary" />
      <span className="font-headline">Tandem</span>
    </Link>
  );
}

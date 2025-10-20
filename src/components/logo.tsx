import { BookHeart } from 'lucide-react';
import { cn } from '@/lib/utils';

export function Logo({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-2 text-xl font-bold text-gray-800 font-headline", className)}>
      <BookHeart className="h-7 w-7 text-primary-dark" style={{color: 'hsl(216 91% 54%)'}} />
      <span>BukuKita</span>
    </div>
  );
}

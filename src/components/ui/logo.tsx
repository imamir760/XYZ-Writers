import Link from 'next/link';
import { PenTool } from 'lucide-react';

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2" aria-label="XYZ Writers Home">
      <div className="h-9 w-9 bg-primary text-primary-foreground rounded-lg flex items-center justify-center transform-gpu transition-transform hover:rotate-[-12deg] hover:scale-110">
        <PenTool className="h-5 w-5" />
      </div>
      <span className="text-2xl font-bold font-headline text-foreground tracking-tight">
        XYZ Writers
      </span>
    </Link>
  );
}

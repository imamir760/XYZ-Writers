import Link from 'next/link';

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2" aria-label="XYZ Writers Home">
      <div className="h-8 w-8 bg-primary rounded-full flex items-center justify-center">
        <div className="h-4 w-1 bg-primary-foreground rounded-full -rotate-45 -translate-x-0.5" />
        <div className="h-6 w-1 bg-primary-foreground rounded-full rotate-45 translate-x-0.5" />
      </div>
      <span className="text-xl font-semibold font-headline text-foreground">
        XYZ Writers
      </span>
    </Link>
  );
}

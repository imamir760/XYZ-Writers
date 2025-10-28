import { Button } from '@/components/ui/button';

export function HeroSection() {
  return (
    <section className="relative overflow-hidden h-[calc(100vh-4rem)] min-h-[600px] w-full flex items-center justify-center text-center">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-background" />
        <div className="absolute inset-0 animate-grid-pulse [background-image:linear-gradient(to_right,hsl(var(--border))_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--border))_1px,transparent_1px)] [background-size:80px_80px]" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent" />
      </div>
      <div className="relative z-10 max-w-4xl mx-auto px-4">
        <h1 className="text-4xl md:text-6xl font-bold font-headline leading-tight animate-fade-in-up bg-gradient-to-br from-foreground to-foreground/70 text-transparent bg-clip-text">
          Empowering Indian Students Abroad with Academic Excellence
        </h1>
        <p className="mt-4 text-lg md:text-xl max-w-2xl mx-auto text-muted-foreground animate-fade-in-up animation-delay-300">
          From assignment help to academic consulting, we provide tailored support for your success, in your language.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4 animate-fade-in-up animation-delay-600">
          <Button size="lg" className="text-lg">Get Started</Button>
          <Button size="lg" variant="outline" className="text-lg">Learn More</Button>
        </div>
      </div>
    </section>
  );
}

import { Button } from '@/components/ui/button';

export function HeroSection() {
  return (
    <section className="relative overflow-hidden min-h-[calc(100vh-4rem)] w-full flex items-center justify-center text-center py-20">
      <div className="absolute inset-0 z-0 opacity-50 bg-grid"></div>
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background/80 to-background"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-secondary/10 via-accent/5 to-transparent animate-pulse"></div>

      <div className="relative z-10 max-w-4xl mx-auto px-4">
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold font-headline leading-tight animate-fade-in-up bg-gradient-to-br from-foreground via-foreground/80 to-primary text-transparent bg-clip-text">
          Empowering Indian Students Abroad with Academic Excellence
        </h1>
        <p className="mt-6 text-lg md:text-xl max-w-3xl mx-auto text-muted-foreground animate-fade-in-up animation-delay-200">
          From assignment help to academic consulting, we provide tailored support for your success, in your language.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-4 animate-fade-in-up animation-delay-400">
          <Button size="lg" className="text-lg px-8 py-6">Get Started</Button>
          <Button size="lg" variant="ghost" className="text-lg">Learn More &rarr;</Button>
        </div>
      </div>
    </section>
  );
}

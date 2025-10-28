import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function HeroSection() {
  const heroImage = PlaceHolderImages.find(p => p.id === 'hero-image');

  return (
    <section className="relative h-[calc(100vh-4rem)] min-h-[500px] w-full flex items-center justify-center text-center text-white">
      {heroImage && (
        <Image
          src={heroImage.imageUrl}
          alt={heroImage.description}
          fill
          className="object-cover"
          priority
          data-ai-hint={heroImage.imageHint}
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/40 to-black/10" />
      <div className="relative z-10 max-w-4xl mx-auto px-4">
        <h1 className="text-4xl md:text-6xl font-bold font-headline leading-tight drop-shadow-lg animate-fade-in-up">
          Empowering Indian Students Abroad with Academic Excellence
        </h1>
        <p className="mt-4 text-lg md:text-xl max-w-2xl mx-auto drop-shadow-md animate-fade-in-up animation-delay-300">
          From assignment help to academic consulting, we provide tailored support for your success, in your language.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4 animate-fade-in-up animation-delay-600">
          <Button size="lg" className="text-lg">Get Started</Button>
          <Button size="lg" variant="outline" className="text-lg bg-white/10 backdrop-blur-sm border-white text-white hover:bg-white hover:text-primary">Learn More</Button>
        </div>
      </div>
    </section>
  );
}

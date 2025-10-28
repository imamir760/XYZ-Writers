import Image from 'next/image';
import { CheckCircle2 } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const features = [
  { text: 'Guidance from experts with international academic experience.' },
  { text: 'Support that understands Indian cultural and linguistic contexts.' },
  { text: 'Flexible scheduling to fit your busy student life.' },
  { text: 'Confidential and plagiarism-free assistance.' },
];

export function FeaturesSection() {
  const featureImage = PlaceHolderImages.find(p => p.id === 'feature-image');

  return (
    <section id="features" className="py-16 md:py-24 bg-secondary/30">
      <div className="container">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="order-2 md:order-1">
            <h2 className="text-3xl md:text-4xl font-bold font-headline">Why Choose XYZ Writers?</h2>
            <p className="mt-4 text-lg text-muted-foreground">
              We are more than just a consulting firm. We are your academic partners, dedicated to helping you thrive.
            </p>
            <ul className="mt-8 space-y-4">
              {features.map((feature, index) => (
                <li key={index} className="flex items-start gap-3">
                  <CheckCircle2 className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                  <span className="text-base">{feature.text}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="order-1 md:order-2">
            {featureImage && (
              <div className="aspect-w-3 aspect-h-2">
                <Image
                  src={featureImage.imageUrl}
                  alt={featureImage.description}
                  width={600}
                  height={400}
                  className="rounded-lg shadow-xl object-cover"
                  data-ai-hint={featureImage.imageHint}
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

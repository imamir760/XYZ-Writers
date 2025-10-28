import { CheckCircle2 } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BarChart, BookCopy, Users } from 'lucide-react';

const features = [
  { 
    icon: <Users className="h-8 w-8 text-primary" />,
    title: 'Expert Guidance',
    text: 'Guidance from experts with international academic experience.' 
  },
  { 
    icon: <BookCopy className="h-8 w-8 text-primary" />,
    title: 'Cultural Context',
    text: 'Support that understands Indian cultural and linguistic contexts.' 
  },
  { 
    icon: <BarChart className="h-8 w-8 text-primary" />,
    title: 'Plagiarism-Free',
    text: 'Confidential and plagiarism-free assistance.'
  },
];

export function FeaturesSection() {
  return (
    <section id="features" className="py-16 md:py-24 bg-secondary/30">
      <div className="container">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold font-headline">Why Choose XYZ Writers?</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            We are more than just a consulting firm. We are your academic partners, dedicated to helping you thrive.
          </p>
        </div>
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
                <Card key={index} className="bg-background/50 backdrop-blur-sm transform hover:-translate-y-2 transition-transform duration-300">
                    <CardHeader>
                        <div className="flex items-center gap-4">
                            {feature.icon}
                            <CardTitle className="font-headline text-xl">{feature.title}</CardTitle>
                        </div>
                    </CardHeader>
                    <CardContent>
                        <p className="text-muted-foreground">{feature.text}</p>
                    </CardContent>
                </Card>
            ))}
        </div>
      </div>
    </section>
  );
}
